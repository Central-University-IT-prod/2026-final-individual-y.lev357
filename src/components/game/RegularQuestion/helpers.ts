import type { GameState } from "@/types/game";
import type { QuestionState } from "./types";

export function getCombinedAnswer(answer: string, answerRu: string): string {
  return answer === answerRu ? answer : `${answer} / ${answerRu}`;
}

export function getBuzzablePlayerIndexes(
  state: GameState,
  qs: QuestionState,
): number[] {
  if (qs.subPhase !== "reading") return [];
  return state.players
    .map((_, idx) => idx)
    .filter((idx) => !qs.attemptsUsed.includes(idx));
}
