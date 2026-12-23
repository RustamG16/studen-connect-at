/** The bonus checker's answers. Private by construction: they stay in this browser. */
import { useEffect, useState } from "react";
import { bonuses, type CheckerAnswers, type Result, type Bonus } from "@/data/bonuses";
import { publicText } from "@/i18n/en/public";

const t = publicText.bonuses.questions;

export interface Question<K extends keyof CheckerAnswers = keyof CheckerAnswers> {
  id: K;
  label: string;
  help?: string;
  options: { value: CheckerAnswers[K]; label: string }[];
}

function question<K extends keyof CheckerAnswers>(id: K, text: { label: string; help?: string; options: Record<CheckerAnswers[K], string> }): Question {
  const options = (Object.keys(text.options) as CheckerAnswers[K][]).map((value) => ({ value, label: text.options[value] }));
  return { id, label: text.label, help: text.help, options };
}

export const QUESTIONS: Question[] = [
  question("status", t.status),
  question("years", t.years),
  question("age", t.age),
  question("city", t.city),
  question("university", t.university),
];

const KEY = "c4s.v2.checker";

export function readAnswers(): Partial<CheckerAnswers> {
  try {
    const value = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    const out: Record<string, string> = {};
    for (const q of QUESTIONS) {
      if (q.options.some((o) => o.value === value?.[q.id])) out[q.id] = value[q.id];
    }
    return out as Partial<CheckerAnswers>;
  } catch {
    return {};
  }
}

function writeAnswers(answers: Partial<CheckerAnswers>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(answers));
  } catch {
    // Holds for this page view.
  }
}

export function evaluate(answers: CheckerAnswers): { bonus: Bonus; result: Result }[] {
  const order = { open: 0, maybe: 1, closed: 2 };
  return bonuses
    .flatMap((bonus) => {
      const result = bonus.check(answers);
      return result ? [{ bonus, result }] : [];
    })
    .sort((a, b) => order[a.result.status] - order[b.result.status]);
}

export function useLedger() {
  const [answers, setAnswers] = useState<Partial<CheckerAnswers>>(readAnswers);
  useEffect(() => writeAnswers(answers), [answers]);
  const complete = QUESTIONS.every((q) => answers[q.id]);
  return {
    answers,
    complete,
    answer: <K extends keyof CheckerAnswers>(id: K, value: CheckerAnswers[K]) => setAnswers((a) => ({ ...a, [id]: value })),
    clear: () => setAnswers({}),
    results: complete ? evaluate(answers as CheckerAnswers) : [],
  };
}
