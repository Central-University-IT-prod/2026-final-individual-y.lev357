import type { ReactNode } from "react";
import { useGameState } from "@/hooks/useGameState";
import { GameStateContext } from "./game-state-context";

export function GameStateProvider({ children }: { children: ReactNode }) {
  const gameState = useGameState();

  return (
    <GameStateContext.Provider value={gameState}>
      {children}
    </GameStateContext.Provider>
  );
}
