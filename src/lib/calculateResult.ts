import { results } from "@/data/results";
import type { AnswerOption, CalculatedResult, ResultId } from "@/types/test";

const allResultIds = Object.keys(results) as ResultId[];

export function calculateResult(answers: AnswerOption[]): CalculatedResult {
  const scores = new Map<ResultId, number>();
  const firstEarnedAt = new Map<ResultId, number>();

  allResultIds.forEach((id) => scores.set(id, 0));

  answers.forEach((answer, answerIndex) => {
    Object.entries(answer.scores).forEach(([resultId, point]) => {
      const typedId = resultId as ResultId;
      scores.set(typedId, (scores.get(typedId) ?? 0) + point);

      if (!firstEarnedAt.has(typedId)) {
        firstEarnedAt.set(typedId, answerIndex);
      }
    });
  });

  const ranking = allResultIds
    .map((id) => ({ id, score: scores.get(id) ?? 0 }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (firstEarnedAt.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (firstEarnedAt.get(b.id) ?? Number.MAX_SAFE_INTEGER);
    });

  const mainId = ranking[0]?.id ?? "listing-hunter";
  const subId = ranking.find((item) => item.id !== mainId)?.id ?? "quiet-calculator";

  return {
    main: results[mainId],
    sub: results[subId],
    ranking,
  };
}
