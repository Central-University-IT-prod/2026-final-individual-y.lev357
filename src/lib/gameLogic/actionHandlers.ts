import type { GameAction, GameState } from "@/types/game";
import type { ActionHandler } from "./types";
import { handleSubmitAnswer } from "./submitAnswer";
import {
  handleStartGame,
  handleSelectCellAction,
  handleBuzzIn,
  handleTimerExpired,
  handleReturnToBoard,
  handleToggleDevMode,
  handleToggleLanguage,
  handleSetPlayerScore,
  handleNewGame,
} from "./basicHandlers";
import {
  handleCatSelectPlayer,
  handleCatShowTopic,
  handleCatPlaceBet,
  handleAuctionBid,
  handleAuctionPass,
} from "./catAuctionHandlers";
import {
  handleNextRound,
  handleStartFinal,
  handleFinalPlaceBet,
  handleFinalReady,
} from "./finalHandlers";
import {
  handleFinalSubmitAnswer,
  handleFinalNextPlayer,
  handleFinalReveal,
} from "./finalHandlers2";
import { handleDevJumpToRound } from "./devHandlers";

const actionHandlers: { [K in GameAction["type"]]: ActionHandler<K> } = {
  START_GAME: (state, action) => handleStartGame(state, action.players),
  SELECT_CELL: (state, action) =>
    handleSelectCellAction(state, action.row, action.col),
  BUZZ_IN: (state, action) => handleBuzzIn(state, action.playerIndex),
  SUBMIT_ANSWER: (state, action) => handleSubmitAnswer(state, action.answer),
  TIMER_EXPIRED: (state) => handleTimerExpired(state),
  RETURN_TO_BOARD: (state) => handleReturnToBoard(state),
  CAT_SELECT_PLAYER: (state, action) =>
    handleCatSelectPlayer(state, action.playerIndex),
  CAT_SHOW_TOPIC: (state) => handleCatShowTopic(state),
  CAT_PLACE_BET: (state, action) => handleCatPlaceBet(state, action.amount),
  CAT_START_ANSWER: (state) => state,
  AUCTION_BID: (state, action) => handleAuctionBid(state, action.amount),
  AUCTION_PASS: (state) => handleAuctionPass(state),
  AUCTION_START_ANSWER: (state) => state,
  NEXT_ROUND: (state) => handleNextRound(state),
  START_FINAL: (state) => handleStartFinal(state),
  FINAL_PLACE_BET: (state, action) => handleFinalPlaceBet(state, action.amount),
  FINAL_READY: (state) => handleFinalReady(state),
  FINAL_SUBMIT_ANSWER: (state, action) =>
    handleFinalSubmitAnswer(state, action.answer),
  FINAL_NEXT_PLAYER: (state) => handleFinalNextPlayer(state),
  FINAL_REVEAL: (state) => handleFinalReveal(state),
  TOGGLE_DEV_MODE: (state) => handleToggleDevMode(state),
  TOGGLE_LANGUAGE: (state) => handleToggleLanguage(state),
  DEV_JUMP_TO_ROUND: (state, action) =>
    handleDevJumpToRound(state, action.targetRound),
  SET_PLAYER_SCORE: (state, action) =>
    handleSetPlayerScore(state, action.playerIndex, action.score),
  NEW_GAME: () => handleNewGame(),
};

export function dispatchAction(
  state: GameState,
  action: GameAction,
): GameState {
  const handler = actionHandlers[action.type] as (
    s: GameState,
    a: GameAction,
  ) => GameState;
  return handler(state, action);
}
