import type { GameState } from "@/types/game";
import { soundManager } from "../soundManager";
import { countActiveBidders, getNextBidder } from "./boardUtils";
import { getStatsOrInit, isRiskyBet } from "./types";

export function handleCatSelectPlayer(
  state: GameState,
  playerIndex: number,
): GameState {
  if (!state.catInBagState) return state;
  return {
    ...state,
    catInBagState: {
      ...state.catInBagState,
      selectedPlayer: playerIndex,
      subPhase: "showTopic",
    },
  };
}

export function handleCatShowTopic(state: GameState): GameState {
  if (!state.catInBagState) return state;
  return {
    ...state,
    catInBagState: { ...state.catInBagState, subPhase: "placeBet" },
  };
}

export function handleCatPlaceBet(state: GameState, amount: number): GameState {
  if (!state.catInBagState) return state;
  return {
    ...state,
    playerStats: getStatsOrInit(state).map((s, i) => {
      if (i !== state.catInBagState!.selectedPlayer) return s;
      const score = state.players[i]?.score ?? 0;
      return {
        ...s,
        riskyBets: s.riskyBets + (isRiskyBet(amount, score) ? 1 : 0),
        biggestBet: Math.max(s.biggestBet, amount),
      };
    }),
    catInBagState: {
      ...state.catInBagState,
      bet: amount,
      subPhase: "answering",
      timerEndTime: null,
    },
  };
}

export function handleAuctionBid(state: GameState, amount: number): GameState {
  soundManager.playAuctionBid();
  const as2 = state.auctionState;
  if (!as2) return state;

  const bidderScore = state.players[as2.currentBidder]?.score ?? 0;
  const newStats = getStatsOrInit(state).map((s, i) => {
    if (i !== as2.currentBidder) return s;
    return {
      ...s,
      riskyBets: s.riskyBets + (isRiskyBet(amount, bidderScore) ? 1 : 0),
      biggestBet: Math.max(s.biggestBet, amount),
    };
  });

  const isAllIn = amount >= state.players[as2.currentBidder].score;
  const newAllIn = isAllIn
    ? [...as2.allInPlayers, as2.currentBidder]
    : as2.allInPlayers;
  const updated = {
    ...as2,
    highestBid: amount,
    highestBidder: as2.currentBidder,
    allInPlayers: newAllIn,
  };
  const tempState = { ...state, auctionState: updated, playerStats: newStats };
  const nextBidder = getNextBidder(tempState);
  const active = countActiveBidders(tempState);

  if (active <= 1 || nextBidder === updated.highestBidder) {
    return {
      ...state,
      playerStats: newStats,
      auctionState: {
        ...updated,
        subPhase: "answering",
        currentBidder: nextBidder,
        timerEndTime: null,
      },
    };
  }

  return {
    ...state,
    playerStats: newStats,
    auctionState: { ...updated, currentBidder: nextBidder },
  };
}

export function handleAuctionPass(state: GameState): GameState {
  const as2 = state.auctionState;
  if (!as2) return state;
  const updated = {
    ...as2,
    passedPlayers: [...as2.passedPlayers, as2.currentBidder],
  };
  const tempState = { ...state, auctionState: updated };

  if (countActiveBidders(tempState) <= 1) {
    return {
      ...state,
      auctionState: {
        ...updated,
        subPhase: "answering",
        timerEndTime: null,
      },
    };
  }

  return {
    ...state,
    auctionState: { ...updated, currentBidder: getNextBidder(tempState) },
  };
}
