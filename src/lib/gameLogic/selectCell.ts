import type { GameState } from "@/types/game";
import { getBoard } from "./boardUtils";

export function handleSelectCell(
  state: GameState,
  row: number,
  col: number,
): GameState {
  const board = getBoard(state);
  const cell = board[row][col];
  if (cell.played) return state;

  const newBoards = state.boards.map((b, i) =>
    i === state.currentRound - 1
      ? b.map((r, ri) =>
          r.map((c, ci) =>
            ri === row && ci === col ? { ...c, played: true } : c,
          ),
        )
      : b,
  );
  const base = { ...state, boards: newBoards };

  if (cell.type === "catInBag") {
    return {
      ...base,
      phase: "catInBag",
      catInBagState: {
        row,
        col,
        subPhase: "selectPlayer",
        selectedPlayer: null,
        bet: null,
        openerPlayer: state.currentSelector,
        timerEndTime: null,
        lastAnswer: null,
        wasCorrect: null,
        isExact: null,
      },
    };
  }

  if (cell.type === "auction") {
    const passedPlayers = state.players
      .map((p, i) =>
        p.score < cell.value && i !== state.currentSelector ? i : -1,
      )
      .filter((i) => i >= 0);

    let firstBidder = (state.currentSelector + 1) % state.players.length;
    let attempts = 0;
    while (
      passedPlayers.includes(firstBidder) &&
      attempts < state.players.length
    ) {
      firstBidder = (firstBidder + 1) % state.players.length;
      attempts++;
    }

    const auctionState = {
      row,
      col,
      subPhase: "bidding" as const,
      currentBidder: firstBidder,
      highestBid: cell.value,
      highestBidder: state.currentSelector,
      passedPlayers,
      allInPlayers: [],
      openerPlayer: state.currentSelector,
      timerEndTime: null,
      lastAnswer: null,
      wasCorrect: null,
      isExact: null,
    };

    if (firstBidder === state.currentSelector) {
      return {
        ...base,
        phase: "auction",
        auctionState: {
          ...auctionState,
          subPhase: "answering",
          timerEndTime: null,
        },
      };
    }

    return { ...base, phase: "auction", auctionState };
  }

  return {
    ...base,
    phase: "question",
    questionState: {
      row,
      col,
      subPhase: "reading",
      buzzedPlayer: null,
      attemptsUsed: [],
      timerEndTime: Date.now() + 30000,
      lastAnswer: null,
      wasCorrect: null,
      isExact: null,
      originalSelector: state.currentSelector,
    },
  };
}
