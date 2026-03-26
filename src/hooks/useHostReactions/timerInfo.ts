import type { GameState } from "@/types/game";
import type { ActiveTimerInfo } from "./types";

function buildTimerInfo(
  signature: string,
  timerEndTime: number,
  offsetMs: number,
): ActiveTimerInfo {
  return { signature, triggerAtMs: timerEndTime - offsetMs };
}

function getQuestionTimerInfo(state: GameState): ActiveTimerInfo | null {
  if (state.phase !== "question" || !state.questionState) return null;
  const { subPhase, timerEndTime } = state.questionState;
  if (subPhase === "reading" && timerEndTime) {
    return buildTimerInfo(
      `${state.phase}:${subPhase}:${timerEndTime}`,
      timerEndTime,
      15000,
    );
  }
  return null;
}

function getCatTimerInfo(state: GameState): ActiveTimerInfo | null {
  const timerEndTime = state.catInBagState?.timerEndTime;
  if (
    state.phase === "catInBag" &&
    state.catInBagState?.subPhase === "answering" &&
    timerEndTime
  ) {
    return buildTimerInfo(
      `${state.phase}:answering:${timerEndTime}`,
      timerEndTime,
      15000,
    );
  }
  return null;
}

function getAuctionTimerInfo(state: GameState): ActiveTimerInfo | null {
  const timerEndTime = state.auctionState?.timerEndTime;
  if (
    state.phase === "auction" &&
    state.auctionState?.subPhase === "answering" &&
    timerEndTime
  ) {
    return buildTimerInfo(
      `${state.phase}:answering:${timerEndTime}`,
      timerEndTime,
      15000,
    );
  }
  return null;
}

function getFinalTimerInfo(state: GameState): ActiveTimerInfo | null {
  const timerEndTime = state.finalRoundState?.timerEndTime;
  if (
    state.phase === "finalQuestion" &&
    state.finalRoundState?.subPhase === "answering" &&
    timerEndTime
  ) {
    return buildTimerInfo(
      `${state.phase}:answering:${timerEndTime}`,
      timerEndTime,
      30000,
    );
  }
  return null;
}

export function getActiveTimerInfo(state: GameState): ActiveTimerInfo | null {
  return (
    getQuestionTimerInfo(state) ||
    getCatTimerInfo(state) ||
    getAuctionTimerInfo(state) ||
    getFinalTimerInfo(state)
  );
}
