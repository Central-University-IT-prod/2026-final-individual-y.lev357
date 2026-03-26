import type { GameAction, GameState, PlayerMemeStats } from "@/types/game";

export type ActionHandler<T extends GameAction["type"]> = (
  state: GameState,
  action: Extract<GameAction, { type: T }>,
) => GameState;

export function emptyPlayerMemeStats(): PlayerMemeStats {
  return {
    correctAnswers: 0,
    incorrectAnswers: 0,
    riskyBets: 0,
    successfulRisks: 0,
    underdogCorrects: 0,
    biggestBet: 0,
  };
}

export function getStatsOrInit(state: GameState): PlayerMemeStats[] {
  if (state.playerStats?.length === state.players.length)
    return state.playerStats;
  return state.players.map(() => emptyPlayerMemeStats());
}

export function isUnderdogCorrect(
  state: GameState,
  playerIdx: number,
): boolean {
  const minScore = Math.min(...state.players.map((p) => p.score));
  return state.players[playerIdx]?.score === minScore;
}

export function isRiskyBet(amount: number, scoreBeforeBet: number): boolean {
  if (scoreBeforeBet <= 0) return false;
  return amount >= Math.floor(scoreBeforeBet * 0.6);
}
