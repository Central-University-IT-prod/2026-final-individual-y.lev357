import type { GameState } from "@/types/game";
import { soundManager } from "../soundManager";
import { clearState } from "../storage";
import { isBoardComplete } from "./boardUtils";
import { handleSelectCell } from "./selectCell";
import { handleSubmitAnswer } from "./submitAnswer";
import { initialState } from "./initialState";
import { emptyPlayerMemeStats } from "./types";

export function handleStartGame(
  state: GameState,
  players: GameState["players"],
): GameState {
  soundManager.playGameStart();
  return {
    ...state,
    phase: "board",
    players,
    playerStats: players.map(() => emptyPlayerMemeStats()),
    currentSelector: 0,
  };
}

export function handleSelectCellAction(
  state: GameState,
  row: number,
  col: number,
): GameState {
  soundManager.playSelect();
  return handleSelectCell(state, row, col);
}

export function handleBuzzIn(state: GameState, playerIndex: number): GameState {
  const qs = state.questionState;
  if (!qs || qs.subPhase !== "reading" || qs.attemptsUsed.includes(playerIndex))
    return state;
  return {
    ...state,
    questionState: {
      ...qs,
      subPhase: "answering",
      buzzedPlayer: playerIndex,
      timerEndTime: null,
    },
  };
}

export function handleTimerExpired(state: GameState): GameState {
  soundManager.playTimerExpired();
  if (state.phase === "question" && state.questionState) {
    if (state.questionState.subPhase === "answering")
      return handleSubmitAnswer(state, "");
    return {
      ...state,
      questionState: {
        ...state.questionState,
        subPhase: "feedback",
        wasCorrect: false,
        lastAnswer: null,
      },
    };
  }
  if (
    state.phase === "catInBag" &&
    state.catInBagState?.subPhase === "answering"
  )
    return handleSubmitAnswer(state, "");
  if (state.phase === "auction" && state.auctionState?.subPhase === "answering")
    return handleSubmitAnswer(state, "");
  return state;
}

export function handleReturnToBoard(state: GameState): GameState {
  const cleared = {
    ...state,
    questionState: null,
    catInBagState: null,
    auctionState: null,
  };
  if (!isBoardComplete(cleared)) return { ...cleared, phase: "board" };
  soundManager.playRoundComplete();
  if (state.currentRound === 2 && !state.players.some((p) => p.score > 0))
    return { ...cleared, phase: "gameOver" };
  return { ...cleared, phase: "roundSummary" };
}

export function handleToggleDevMode(state: GameState): GameState {
  return { ...state, devMode: !state.devMode };
}

export function handleToggleLanguage(state: GameState): GameState {
  return { ...state, language: state.language === "en" ? "ru" : "en" };
}

export function handleSetPlayerScore(
  state: GameState,
  playerIndex: number,
  score: number,
): GameState {
  return {
    ...state,
    players: state.players.map((p, i) =>
      i === playerIndex ? { ...p, score } : p,
    ),
  };
}

export function handleNewGame(): GameState {
  clearState();
  return initialState();
}
