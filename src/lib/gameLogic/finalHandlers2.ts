import type { GameState } from "@/types/game";
import { checkAnswer } from "../answerCheck";
import { getStatsOrInit, isRiskyBet, isUnderdogCorrect } from "./types";

export function handleFinalSubmitAnswer(
  state: GameState,
  answer: string,
): GameState {
  const fr = state.finalRoundState;
  if (!fr) return state;
  const currentPlayer = fr.eligiblePlayers[fr.currentPlayerIdx];
  return {
    ...state,
    finalRoundState: {
      ...fr,
      answers: { ...fr.answers, [currentPlayer]: answer },
      subPhase: "ready",
      timerEndTime: null,
    },
  };
}

export function handleFinalNextPlayer(state: GameState): GameState {
  const fr = state.finalRoundState;
  if (!fr) return state;
  const nextIdx = fr.currentPlayerIdx + 1;

  if (nextIdx >= fr.eligiblePlayers.length) {
    return {
      ...state,
      phase: "finalReveal",
      finalRoundState: { ...fr, subPhase: "reveal", currentPlayerIdx: nextIdx },
    };
  }

  return {
    ...state,
    finalRoundState: {
      ...fr,
      currentPlayerIdx: nextIdx,
      subPhase: "ready",
      timerEndTime: null,
    },
  };
}

export function handleFinalReveal(state: GameState): GameState {
  const fr = state.finalRoundState;
  if (!fr) return state;

  const stats = getStatsOrInit(state);
  const newPlayers = state.players.map((p, i) => {
    if (!fr.eligiblePlayers.includes(i)) return p;
    const bet = fr.bets[i] || 0;
    const result = checkAnswer(fr.answers[i] || "", [
      fr.question.answer,
      fr.question.answerRu,
    ]);
    return { ...p, score: p.score + (result.correct ? bet : -bet) };
  });

  const newStats = stats.map((s, i) => {
    if (!fr.eligiblePlayers.includes(i)) return s;
    const bet = fr.bets[i] || 0;
    const result = checkAnswer(fr.answers[i] || "", [
      fr.question.answer,
      fr.question.answerRu,
    ]);
    const risky = isRiskyBet(bet, state.players[i].score);

    if (!result.correct)
      return { ...s, incorrectAnswers: s.incorrectAnswers + 1 };
    return {
      ...s,
      correctAnswers: s.correctAnswers + 1,
      successfulRisks: s.successfulRisks + (risky ? 1 : 0),
      underdogCorrects:
        s.underdogCorrects + (isUnderdogCorrect(state, i) ? 1 : 0),
    };
  });

  return {
    ...state,
    phase: "gameOver",
    players: newPlayers,
    playerStats: newStats,
  };
}
