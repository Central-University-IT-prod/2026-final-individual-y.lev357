import type { GameState } from "@/types/game";
import { checkAnswer } from "../answerCheck";
import { soundManager } from "../soundManager";
import { getStatsOrInit, isRiskyBet, isUnderdogCorrect } from "./types";

export function handleSubmitAuctionAnswer(
  state: GameState,
  answer: string,
): GameState {
  const stats = getStatsOrInit(state);
  const as2 = state.auctionState!;
  const cell = state.boards[state.currentRound - 1][as2.row][as2.col];
  const result = checkAnswer(answer, [
    cell.question.answer,
    cell.question.answerRu,
  ]);
  const bet = as2.highestBid;
  const risky = isRiskyBet(bet, state.players[as2.highestBidder].score);

  const newPlayers = state.players.map((p, i) =>
    i === as2.highestBidder
      ? { ...p, score: p.score + (result.correct ? bet : -bet) }
      : p,
  );

  const newStats = stats.map((s, i) => {
    if (i !== as2.highestBidder) return s;
    if (!result.correct)
      return { ...s, incorrectAnswers: s.incorrectAnswers + 1 };
    return {
      ...s,
      correctAnswers: s.correctAnswers + 1,
      successfulRisks: s.successfulRisks + (risky ? 1 : 0),
      underdogCorrects:
        s.underdogCorrects +
        (isUnderdogCorrect(state, as2.highestBidder) ? 1 : 0),
    };
  });

  if (result.correct) soundManager.playCorrect();
  else soundManager.playIncorrect();

  return {
    ...state,
    players: newPlayers,
    playerStats: newStats,
    currentSelector: as2.highestBidder,
    auctionState: {
      ...as2,
      subPhase: "feedback",
      lastAnswer: answer,
      matchedAnswer: result.matchedAnswer,
      wasCorrect: result.correct,
      isExact: result.isExact,
    },
  };
}
