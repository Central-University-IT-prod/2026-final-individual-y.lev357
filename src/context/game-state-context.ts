import { createContext } from "react";
import type { GameAction, GameState } from "@/types/game";

export interface GameStateContextValue {
  state: GameState;
  dispatch: (action: GameAction) => void;
}

export const GameStateContext = createContext<GameStateContextValue | null>(
  null,
);
