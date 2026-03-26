import { useContext } from "react";
import {
  GameStateContext,
  type GameStateContextValue,
} from "./game-state-context";

export function useGameStateContext(): GameStateContextValue {
  const context = useContext(GameStateContext);
  if (!context) {
    throw new Error(
      "useGameStateContext must be used within GameStateProvider",
    );
  }
  return context;
}
