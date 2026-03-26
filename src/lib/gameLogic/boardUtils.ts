import type { BoardCell, GameState } from "@/types/game";

export function getBoard(state: GameState): BoardCell[][] {
  return state.boards[state.currentRound - 1];
}

export function isBoardComplete(state: GameState): boolean {
  return getBoard(state).every((row) => row.every((cell) => cell.played));
}

export function getNextBidder(state: GameState): number {
  const auction = state.auctionState!;
  const numPlayers = state.players.length;
  let next = (auction.currentBidder + 1) % numPlayers;
  let attempts = 0;

  while (attempts < numPlayers) {
    if (
      !auction.passedPlayers.includes(next) &&
      next !== auction.highestBidder
    ) {
      return next;
    }
    next = (next + 1) % numPlayers;
    attempts++;
  }

  return auction.highestBidder;
}

export function countActiveBidders(state: GameState): number {
  const auction = state.auctionState!;
  let count = 0;
  for (let i = 0; i < state.players.length; i++) {
    if (!auction.passedPlayers.includes(i)) count++;
  }
  return count;
}
