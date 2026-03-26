import type { GameState } from "@/types/game";
import { checkAnswer } from "../answerCheck";
import { soundManager } from "../soundManager";
import { getStatsOrInit, isUnderdogCorrect } from "./types";

export function handleSubmitQuestionAnswer(
  state: GameState,
  answer: string,
): GameState {
  const stats = getStatsOrInit(state);
  const qs = state.questionState!;
  const cell = state.boards[state.currentRound - 1][qs.row][qs.col];
  const result = checkAnswer(answer, [
    cell.question.answer,
    cell.question.answerRu,
  ]);
  const playerIdx = qs.buzzedPlayer!;

  const newPlayers = state.players.map((p, i) =>
    i === playerIdx
      ? { ...p, score: p.score + (result.correct ? cell.value : -cell.value) }
      : p,
  );

  const newStats = stats.map((s, i) => {
    if (i !== playerIdx) return s;
    if (!result.correct)
      return { ...s, incorrectAnswers: s.incorrectAnswers + 1 };
    return {
      ...s,
      correctAnswers: s.correctAnswers + 1,
      underdogCorrects:
        s.underdogCorrects + (isUnderdogCorrect(state, playerIdx) ? 1 : 0),
    };
  });

  const newAttempts = [...qs.attemptsUsed, playerIdx];

  if (result.correct) {
    soundManager.playCorrect();
    return {
      ...state,
      players: newPlayers,
      playerStats: newStats,
      currentSelector: playerIdx,
      questionState: {
        ...qs,
        subPhase: "feedback",
        lastAnswer: answer,
        matchedAnswer: result.matchedAnswer,
        wasCorrect: true,
        isExact: result.isExact,
        attemptsUsed: newAttempts,
      },
    };
  }

  soundManager.playIncorrect();
  if (newAttempts.length >= state.players.length) {
    return {
      ...state,
      players: newPlayers,
      playerStats: newStats,
      questionState: {
        ...qs,
        subPhase: "feedback",
        lastAnswer: answer,
        wasCorrect: false,
        attemptsUsed: newAttempts,
      },
    };
  }

  return {
    ...state,
    players: newPlayers,
    playerStats: newStats,
    questionState: {
      ...qs,
      subPhase: "reading",
      buzzedPlayer: null,
      attemptsUsed: newAttempts,
      timerEndTime: Date.now() + 30000,
      lastAnswer: answer,
      wasCorrect: false,
      isExact: false,
    },
  };
}
