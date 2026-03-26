import type { GameAction, GameState } from "@/types/game";

export interface GameBoardProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export interface FocusedCell {
  row: number;
  col: number;
}
