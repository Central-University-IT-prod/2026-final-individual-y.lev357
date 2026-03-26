import type { GameState } from "@/types/game";
import type { OnboardingStage } from "./types";

function isAnswering(state: GameState): boolean {
  if (state.phase === "question") {
    return state.questionState?.subPhase === "answering";
  }
  if (state.phase === "catInBag") {
    return state.catInBagState?.subPhase === "answering";
  }
  if (state.phase === "auction") {
    return state.auctionState?.subPhase === "answering";
  }
  if (state.phase === "finalQuestion") {
    return state.finalRoundState?.subPhase === "answering";
  }
  return false;
}

export function resolveStage(state: GameState): OnboardingStage | null {
  if (state.phase === "setup") return "setup";
  if (state.phase === "board") return "board";

  if (isAnswering(state)) return "answering";
  if (state.phase === "question") return "question";

  return null;
}
