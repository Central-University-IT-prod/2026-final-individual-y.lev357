import type { GameState } from "@/types/game";
import { getActivePackage, getDefaultPackage } from "../packageStorage";
import { soundManager } from "../soundManager";
import { getStatsOrInit, isRiskyBet } from "./types";

export function handleNextRound(state: GameState): GameState {
  if (state.currentRound === 1) {
    soundManager.playRoundComplete();
    const minScore = Math.min(...state.players.map((p) => p.score));
    const selector = state.players.findIndex((p) => p.score === minScore);
    return {
      ...state,
      phase: "board",
      currentRound: 2,
      currentSelector: selector,
    };
  }

  const eligible = state.players
    .map((p, i) => ({ ...p, idx: i }))
    .filter((p) => p.score > 0);
  if (eligible.length === 0) return { ...state, phase: "gameOver" };

  const pkg = getActivePackage() || getDefaultPackage();
  soundManager.playFanfare();
  return {
    ...state,
    phase: "finalTopic",
    finalRoundState: {
      topic: pkg.finalRound.topic,
      topicRu: pkg.finalRound.topicRu,
      question: { ...pkg.finalRound.question },
      subPhase: "topic",
      eligiblePlayers: eligible.map((p) => p.idx),
      currentPlayerIdx: 0,
      bets: {},
      answers: {},
      timerEndTime: null,
    },
  };
}

export function handleStartFinal(state: GameState): GameState {
  if (!state.finalRoundState) return state;
  return {
    ...state,
    phase: "finalBets",
    finalRoundState: { ...state.finalRoundState, subPhase: "betting" },
  };
}

export function handleFinalPlaceBet(
  state: GameState,
  amount: number,
): GameState {
  const fr = state.finalRoundState;
  if (!fr) return state;

  const currentPlayer = fr.eligiblePlayers[fr.currentPlayerIdx];
  const currentScore = state.players[currentPlayer]?.score ?? 0;
  const newBets = { ...fr.bets, [currentPlayer]: amount };

  const newStats = getStatsOrInit(state).map((s, i) => {
    if (i !== currentPlayer) return s;
    return {
      ...s,
      riskyBets: s.riskyBets + (isRiskyBet(amount, currentScore) ? 1 : 0),
      biggestBet: Math.max(s.biggestBet, amount),
    };
  });

  const nextIdx = fr.currentPlayerIdx + 1;
  if (nextIdx >= fr.eligiblePlayers.length) {
    return {
      ...state,
      playerStats: newStats,
      phase: "finalQuestion",
      finalRoundState: {
        ...fr,
        bets: newBets,
        subPhase: "ready",
        currentPlayerIdx: 0,
      },
    };
  }

  return {
    ...state,
    playerStats: newStats,
    finalRoundState: { ...fr, bets: newBets, currentPlayerIdx: nextIdx },
  };
}

export function handleFinalReady(state: GameState): GameState {
  if (!state.finalRoundState) return state;
  return {
    ...state,
    finalRoundState: {
      ...state.finalRoundState,
      subPhase: "answering",
      timerEndTime: Date.now() + 60000,
    },
  };
}
