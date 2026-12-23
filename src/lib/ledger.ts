/** The bonus checker's answers. Private by construction: they stay in this browser. */
import { useEffect, useState } from "react";
import { bonuses, type CheckerAnswers, type Result, type Bonus } from "@/data/bonuses";

export interface Question<K extends keyof CheckerAnswers = keyof CheckerAnswers> {
  id: K;
  label: string;
  options: { value: CheckerAnswers[K]; label: string }[];
}

export const QUESTIONS: Question[] = [
  {
    id: "status",
    label: "Your citizenship or permit",
    options: [
      { value: "austrian", label: "Austrian citizen" },
      { value: "eu", label: "EU or EEA citizen" },
      { value: "longterm", label: "Third country, Daueraufenthalt-EU" },
      { value: "student-permit", label: "Third country, student permit" },
      { value: "other", label: "Something else" },
    ],
  },
  {
    id: "years",
    label: "Years living in Austria",
    options: [
      { value: "under1", label: "Under 1" },
      { value: "1to5", label: "1 to 5" },
      { value: "over5", label: "More than 5" },
    ],
  },
  {
    id: "age",
    label: "Your age",
    options: [
      { value: "under24", label: "Under 24" },
      { value: "24to25", label: "24 or 25" },
      { value: "26plus", label: "26 or older" },
    ],
  },
  {
    id: "city",
    label: "Where you live",
    options: [
      { value: "klagenfurt", label: "Klagenfurt" },
      { value: "graz", label: "Graz" },
      { value: "vienna", label: "Vienna" },
      { value: "linz", label: "Linz" },
      { value: "other", label: "Elsewhere" },
    ],
  },
  {
    id: "university",
    label: "Your university",
    options: [
      { value: "aau", label: "University of Klagenfurt" },
      { value: "uniwien", label: "University of Vienna" },
      { value: "other", label: "Another one" },
    ],
  },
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
    .map((bonus) => ({ bonus, result: bonus.check(answers) }))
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
