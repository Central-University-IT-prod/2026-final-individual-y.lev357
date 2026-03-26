import type { GameState } from "@/types/game";

type RoundContext = 1 | 2 | "final";

function getRoundContext(state: GameState): RoundContext {
  if (
    state.phase === "finalTopic" ||
    state.phase === "finalBets" ||
    state.phase === "finalQuestion" ||
    state.phase === "finalReveal" ||
    state.phase === "gameOver"
  ) {
    return "final";
  }
  return state.currentRound;
}

function clearTransientState(state: GameState): GameState {
  const maxSelector = state.players.length - 1;
  const normalizedSelector =
    maxSelector < 0
      ? 0
      : Math.max(0, Math.min(state.currentSelector, maxSelector));

  return {
    ...state,
    currentSelector: normalizedSelector,
    questionState: null,
    catInBagState: null,
    auctionState: null,
    finalRoundState: null,
  };
}

export function handleDevJumpToRound(
  state: GameState,
  targetRound: 1 | 2 | "final",
): GameState {
  if (state.phase === "setup") return state;

  const roundContext = getRoundContext(state);
  const canEnterFinal = state.players.some((player) => player.score > 0);

  if (targetRound === "final") {
    if (roundContext === 1 || !canEnterFinal) return state;
    return {
      ...clearTransientState(state),
      phase: "roundSummary",
      currentRound: 2,
    };
  }

  if (targetRound === 1) {
    return {
      ...clearTransientState(state),
      phase: "board",
      currentRound: 1,
    };
  }

  if (roundContext === 1) {
    return {
      ...clearTransientState(state),
      phase: "roundSummary",
      currentRound: 1,
    };
  }

  return {
    ...clearTransientState(state),
    phase: "board",
    currentRound: 2,
  };
}
