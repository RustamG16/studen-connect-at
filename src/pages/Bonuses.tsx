import LibiLine from "@/components/family/LibiLine";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Mascot } from "@/components/family/Mascot";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionShell from "@/components/layout/SectionShell";
import StatusBadge from "@/components/cards/StatusBadge";
import { ExternalButton, jumpTo } from "@/components/public/parts";
import { Button } from "@/components/ui/button";
import { housingAidUnchecked, bonuses, type Bonus, type Openness, type Result } from "@/data/bonuses";
import { legalContacts } from "@/data/legalHelp";
import { isDemo } from "@/data/store";
import { useStoreQuery } from "@/data/store/hooks";
import { useAuthIntent } from "@/hooks/useAuthIntent";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";
import { formatDate } from "@/lib/format";
import { QUESTIONS, useLedger } from "@/lib/ledger";
import { useFlipList, useHeroEntrance } from "@/lib/motion";
import { cn } from "@/lib/utils";

const t = publicText.bonuses;
type Filter = "all" | Openness;
const union = legalContacts.find((c) => c.id === "oeh")!;

const chip = (active: boolean) =>
  cn("min-h-11 rounded-full border-2 px-4 text-sm font-bold transition-colors", active ? "border-ink bg-ink text-white" : "border-ink/15 bg-card text-ink hover:border-ink/45");

function BonusCard({ bonus, result, added }: { bonus: Bonus; result?: Result; added: boolean }) {
  const authIntent = useAuthIntent();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const add = async () => {
    setBusy(true);
    try {
      const outcome = await authIntent({ type: "add-bonus", id: bonus.id }, "/dashboard/bonuses");
      if (outcome === "done") {
        toast.success(isDemo ? common.demo.saved : common.auth.intentDone);
        navigate("/dashboard/bonuses");
      }
    } catch {
      toast.error(t.addFailed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article data-flip-id={bonus.id} aria-labelledby={`bonus-${bonus.id}`} className="surface-card flex flex-col gap-4 rounded-3xl p-6">
      <div>
        {result && <StatusBadge status={result.status} className="mb-3" />}
        <h3 id={`bonus-${bonus.id}`} className="type-subtitle">{bonus.name}</h3>
        <p className="mt-1 text-sm">{bonus.what}</p>
        <p className="mt-1 text-sm text-ink-2">{bonus.authority}</p>
        {result?.note && <p className="mt-2 text-sm font-semibold">{result.note}</p>}
      </div>
      <dl className="space-y-3 text-sm">
        <div>
          <dt className="font-extrabold">{t.amount}</dt>
          <dd>{bonus.amount}</dd>
        </div>
        <div>
          <dt className="font-extrabold">{t.conditions}</dt>
          <dd>
            <ul className="list-disc pl-5">
              {bonus.conditions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt className="font-extrabold">{t.nextWindow}</dt>
          <dd>{bonus.nextWindow}</dd>
          {bonus.urlNote && <dd className="mt-1 text-ink-2">{bonus.urlNote}</dd>}
        </div>
      </dl>
      <p className="mt-auto text-xs text-ink-2">
        {publicText.shared.checkedOn} {formatDate(bonus.checkedOn)}. {common.noGuarantee}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {added ? (
          <Button asChild variant="pill-dark" size="sm">
            <Link to="/dashboard/bonuses">{t.added}</Link>
          </Button>
        ) : (
          <Button size="sm" onClick={add} disabled={busy}>{t.add}</Button>
        )}
        <ExternalButton href={bonus.officialUrl} variant="outline" size="sm">{t.official}</ExternalButton>
        <Button asChild variant="link" size="sm">
          <Link to="/legal-help#bonuses">{t.ask}</Link>
        </Button>
      </div>
    </article>
  );
}

export default function Bonuses() {
  const hero = useHeroEntrance();
  const ledger = useLedger();
  const [shown, setShown] = useState(ledger.complete);
  const [missing, setMissing] = useState(0);
  const [filter, setFilter] = useState<Filter>("all");
  const { data: trackers } = useStoreQuery((s) => s.trackers.list());
  const added = new Set((trackers ?? []).filter((x) => x.kind === "bonus").map((x) => x.refId));

  const withResults = shown && ledger.complete;
  const rows: { bonus: Bonus; result?: Result }[] = withResults ? ledger.results : bonuses.map((bonus) => ({ bonus }));
  const visible = rows.filter((r) => !withResults || filter === "all" || r.result?.status === filter);
  /* What to look at first, or where to ask when nothing is open. */
  const hint = !withResults
    ? null
    : ledger.answers.status === "student-permit"
      ? t.studentPermit
      : rows.some((r) => r.result?.status === "open")
        ? null
        : t.noneOpen;
  const { ref, capture } = useFlipList<HTMLDivElement>([visible.map((r) => r.bonus.id).join()]);

  const show = () => {
    const open = QUESTIONS.filter((q) => !ledger.answers[q.id]);
    setMissing(open.length);
    if (open.length) {
      document.querySelector<HTMLButtonElement>(`#q-${open[0].id} button`)?.focus();
      return;
    }
    capture();
    setShown(true);
    window.setTimeout(() => jumpTo("results"), 50);
  };

  const change = () => {
    capture();
    setShown(false);
    setFilter("all");
    jumpTo("checker");
  };

  return (
    <PageShell title={common.pageTitles.bonuses}>
      <div ref={hero} className="page-shell">
        <PageHeader title={t.title} lead={t.lead} libi={t.libi} aside={<Mascot pose="think" size={200} priority className="hidden w-40 md:block" />} />

        <section id="checker" tabIndex={-1} aria-labelledby="checker-title" className="surface-card mb-16 rounded-3xl p-6 md:p-8">
          <h2 id="checker-title" className="type-subtitle">{t.checkerTitle}</h2>
          <p className="mt-2 max-w-3xl text-ink-2">{t.honest} {t.private}</p>
          <div className="mt-6 space-y-5">
            {QUESTIONS.map((q) => (
              <fieldset key={q.id} id={`q-${q.id}`} className="grid gap-2 md:grid-cols-[16rem_1fr] md:items-center">
                <legend className="float-left mb-2 w-full text-sm font-extrabold md:mb-0 md:w-auto">
                  {q.label}
                  {q.help && <span className="mt-0.5 block font-normal text-ink-2">{q.help}</span>}
                </legend>
                <div className="clear-both flex flex-wrap gap-2 md:clear-none">
                  {q.options.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      aria-pressed={ledger.answers[q.id] === o.value}
                      className={chip(ledger.answers[q.id] === o.value)}
                      onClick={() => {
                        capture();
                        ledger.answer(q.id, o.value);
                        setMissing(0);
                      }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="warm" size="lg" onClick={show}>{t.show}</Button>
            {withResults && <Button variant="outline" size="lg" onClick={change}>{t.change}</Button>}
            <p role="status" className="text-sm font-semibold">{missing > 0 ? t.missing(missing) : ""}</p>
          </div>
        </section>
      </div>

      <SectionShell id="results" tabIndex={-1} tone="accent" stacked>
        <h2 className="type-title">{withResults ? t.resultsTitle : t.listTitle}</h2>
        <p className="mt-2 text-ink-2">{withResults ? t.resultsLead : t.listLead}</p>
        {hint && <p className="mt-3 max-w-3xl font-semibold">{hint}</p>}
        {withResults && <LibiLine className="mt-3">{t.resultsLibi}</LibiLine>}
        {withResults && (
          <div role="group" aria-label={t.filterLabel} className="mt-5 flex flex-wrap gap-2">
            {(["all", "open", "maybe", "closed"] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                className={chip(filter === f)}
                onClick={() => {
                  capture();
                  setFilter(f);
                }}
              >
                {f === "all" ? t.filterAll : common.status[f]} ({f === "all" ? rows.length : rows.filter((r) => r.result?.status === f).length})
              </button>
            ))}
          </div>
        )}
        {withResults && filter !== "all" && <p className="mt-4 text-sm">{t.explain[filter]}</p>}
        <div ref={ref} className="mt-8 grid gap-5 md:grid-cols-2">
          {visible.map((r) => (
            <BonusCard key={r.bonus.id} bonus={r.bonus} result={r.result} added={added.has(r.bonus.id)} />
          ))}
        </div>
        {!visible.length && <p className="mt-6">{t.empty}</p>}
        {(!withResults || (filter === "all" && housingAidUnchecked(ledger.answers.city))) && (
          <aside className="mt-5 flex flex-col items-start gap-3 rounded-3xl border-2 border-dashed border-depth/40 p-6">
            <h3 className="type-subtitle">{t.otherProvinces.title}</h3>
            <p className="text-sm">{t.otherProvinces.text}</p>
            <ExternalButton href={union.url!} variant="outline" size="sm">{t.otherProvinces.button}</ExternalButton>
          </aside>
        )}
      </SectionShell>
    </PageShell>
  );
}
