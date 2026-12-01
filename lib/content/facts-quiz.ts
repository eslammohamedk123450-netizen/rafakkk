import { factsIn, type Fact, type FactCategoryId } from "./facts-data";

export type QuizQuestion = { fact: Fact; options: string[]; correctIndex: number };

// مولد عشوائي ثابت بالبذرة، حتى تكون الاختبارات قابلة للإعادة.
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

// الاختيارات الخاطئة من إجابات حقائق أخرى في الفئة نفسها، بلا تكرار، وبعضها قد يتشابه شكلاً فقط.
export function buildQuiz(category: FactCategoryId | "all", count: number, seed: number): QuizQuestion[] {
  const pool = factsIn(category);
  const next = rng(seed);
  const picked = shuffle(pool, next).slice(0, Math.max(0, Math.min(count, pool.length)));
  return picked.map((fact) => {
    const sameKind = pool.filter((f) => f.category === fact.category && f.answer !== fact.answer);
    const distractors: string[] = [];
    for (const f of shuffle(sameKind, next)) {
      if (!distractors.includes(f.answer)) distractors.push(f.answer);
      if (distractors.length === 3) break;
    }
    const options = shuffle([fact.answer, ...distractors], next);
    return { fact, options, correctIndex: options.indexOf(fact.answer) };
  });
}
