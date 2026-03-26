import { useReducer, useEffect, useCallback } from "react";
import type { GameState, GameAction } from "@/types/game";
import {
  gameReducer,
  initialState,
  loadState,
  saveState,
} from "@/lib/gameLogic";

function getInitial(): GameState {
  return loadState() || initialState();
}

export function useGameState() {
  const [state, rawDispatch] = useReducer(gameReducer, null, getInitial);

  const dispatch = useCallback((action: GameAction) => {
    rawDispatch(action);
  }, []);

  // Save to localStorage on every state change
  useEffect(() => {
    if (state.phase !== "setup") {
      saveState(state);
    }
  }, [state]);

  return { state, dispatch };
}
