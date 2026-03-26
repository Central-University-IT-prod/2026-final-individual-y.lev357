import type { GameState, HostReactionEvent } from "@/types/game";

function isRoundTransition(prev: GameState, state: GameState): boolean {
  return (
    state.phase === "roundSummary" ||
    (prev.phase === "roundSummary" &&
      prev.currentRound === 1 &&
      state.phase === "board" &&
      state.currentRound === 2)
  );
}

function getEnteredPhaseReaction(
  phase: GameState["phase"],
): HostReactionEvent | null {
  if (phase === "auction") return "auction";
  if (phase === "catInBag") return "catInBag";
  if (phase === "finalTopic") return "finalRound";
  return null;
}

export function reactionForPhaseTransition(
  prev: GameState,
  state: GameState,
): HostReactionEvent | null {
  if (isRoundTransition(prev, state)) return "roundTransition";
  if (prev.phase === state.phase) return null;
  return getEnteredPhaseReaction(state.phase);
}

export function shouldDelayBoardIntro(): boolean {
  try {
    const raw = localStorage.getItem("quiz-show-onboarding-v1");
    if (!raw) return true;
    const parsed = JSON.parse(raw);
    if (parsed?.done === true) return false;
    if (Array.isArray(parsed?.seen)) return !parsed.seen.includes("board");
    return true;
  } catch {
    return true;
  }
}
