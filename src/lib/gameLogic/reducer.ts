import type { GameAction, GameState } from "@/types/game";
import { dispatchAction } from "./actionHandlers";

export function gameReducer(state: GameState, action: GameAction): GameState {
  return dispatchAction(state, action);
}
