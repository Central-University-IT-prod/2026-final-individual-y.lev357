import type { GameState } from "@/types/game";
import { checkAnswer } from "../answerCheck";
import { soundManager } from "../soundManager";
import { getStatsOrInit, isRiskyBet, isUnderdogCorrect } from "./types";

export function handleSubmitCatInBagAnswer(
  state: GameState,
  answer: string,
): GameState {
  const stats = getStatsOrInit(state);
  const cs = state.catInBagState!;
  const cell = state.boards[state.currentRound - 1][cs.row][cs.col];
  const result = checkAnswer(answer, [
    cell.question.answer,
    cell.question.answerRu,
  ]);
  const playerIdx = cs.selectedPlayer!;
  const bet = cs.bet!;
  const risky = isRiskyBet(bet, state.players[playerIdx].score);

  const newPlayers = state.players.map((p, i) =>
    i === playerIdx
      ? { ...p, score: p.score + (result.correct ? bet : -bet) }
      : p,
  );

  const newStats = stats.map((s, i) => {
    if (i !== playerIdx) return s;
    if (!result.correct)
      return { ...s, incorrectAnswers: s.incorrectAnswers + 1 };
    return {
      ...s,
      correctAnswers: s.correctAnswers + 1,
      successfulRisks: s.successfulRisks + (risky ? 1 : 0),
      underdogCorrects:
        s.underdogCorrects + (isUnderdogCorrect(state, playerIdx) ? 1 : 0),
    };
  });

  soundManager.playCatInBag();
  if (result.correct) soundManager.playCorrect();
  else soundManager.playIncorrect();

  return {
    ...state,
    players: newPlayers,
    playerStats: newStats,
    currentSelector: playerIdx,
    catInBagState: {
      ...cs,
      subPhase: "feedback",
      lastAnswer: answer,
      matchedAnswer: result.matchedAnswer,
      wasCorrect: result.correct,
      isExact: result.isExact,
    },
  };
}
