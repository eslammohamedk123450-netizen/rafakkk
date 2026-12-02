// منطق اختبار العائلة: جلسة بأسئلة مرتبة بالبذرة، ونقاط ومستويات، ولاعبون يتناوبون على الجهاز.
import { packDataSync } from "../content-packs/registry";
import { QUIZ_QUESTIONS, type QuizCategory, type QuizQuestion } from "../content/quiz-data";

export type QuizFilter = QuizCategory | "all";
export type PreparedQuestion = { question: QuizQuestion; options: string[]; correctIndex: number };

export const POINTS_PER_CORRECT = 10;
export const MAX_PLAYERS = 4;

// المستويات بحسب مجموع النقاط المحفوظ على الجهاز.
export const LEVELS: { min: number; title: string }[] = [
  { min: 0, title: "مبتدئ" },
  { min: 100, title: "متعلم" },
  { min: 300, title: "حريص" },
  { min: 600, title: "مجتهد" },
  { min: 1000, title: "متقن" },
  { min: 1600, title: "عالم صغير" },
];

export function levelFor(points: number): { index: number; title: string; next: number | null } {
  let index = 0;
  LEVELS.forEach((level, i) => { if (points >= level.min) index = i; });
  return { index, title: LEVELS[index].title, next: LEVELS[index + 1]?.min ?? null };
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffle<T>(items: T[], next: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildSession(filter: QuizFilter, count: number, seed: number): PreparedQuestion[] {
  const next = rng(seed);
  const pool = packDataSync<QuizQuestion[]>("quiz", QUIZ_QUESTIONS).filter((q) => filter === "all" || q.category === filter);
  return shuffle(pool, next).slice(0, Math.min(count, pool.length)).map((question) => {
    const options = shuffle([question.answer, ...question.wrong], next);
    return { question, options, correctIndex: options.indexOf(question.answer) };
  });
}

export type Scores = number[];
export function playerForQuestion(index: number, players: number): number {
  return index % Math.max(1, players);
}

export function scoreAnswer(scores: Scores, player: number, correct: boolean): Scores {
  return scores.map((s, i) => (i === player && correct ? s + POINTS_PER_CORRECT : s));
}

export function winners(scores: Scores): number[] {
  const best = Math.max(...scores);
  return scores.map((s, i) => (s === best ? i : -1)).filter((i) => i >= 0);
}
