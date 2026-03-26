import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ROUND_VALUES } from "@/data/questions";
import PlayerPanel from "../PlayerPanel";
import { BoardGrid } from "./BoardGrid";
import { BoardHeader } from "./BoardHeader";
import { canHandleRepeatedArrow, isEditableTarget } from "./keyboardNavigation";
import type { FocusedCell, GameBoardProps } from "./types";

export default function GameBoard({ state, dispatch }: GameBoardProps) {
  const board = state.boards[state.currentRound - 1];
  const topics =
    state.language === "ru"
      ? state.topicsRu[state.currentRound - 1]
      : state.topics[state.currentRound - 1];
  const values = ROUND_VALUES[state.currentRound];
  const { t } = useTranslation(undefined, { lng: state.language });
  const [focusedCell, setFocusedCell] = useState<FocusedCell | null>(null);
  const lastArrowMoveAtRef = useRef(0);

  const firstUnplayedCell = useMemo(() => {
    for (let row = 0; row < board.length; row++) {
      for (let col = 0; col < board[row].length; col++) {
        if (!board[row][col].played) return { row, col };
      }
    }
    return null;
  }, [board]);

  useEffect(() => {
    if (!firstUnplayedCell) return void setFocusedCell(null);
    setFocusedCell((current) => {
      if (!current) return firstUnplayedCell;
      const row = board[current.row];
      const cell = row?.[current.col];
      if (!row || !cell || cell.played) return firstUnplayedCell;
      return current;
    });
  }, [board, firstUnplayedCell]);

  useEffect(() => {
    const handleMove = (deltaRow: number, deltaCol: number) => {
      if (!firstUnplayedCell) return;
      const start = focusedCell ?? firstUnplayedCell;
      const rows = board.length;
      const cols = board[0]?.length ?? 0;
      if (rows === 0 || cols === 0) return;
      for (let step = 1; step <= Math.max(rows, cols); step++) {
        const nextRow = (start.row + deltaRow * step + rows) % rows;
        const nextCol = (start.col + deltaCol * step + cols) % cols;
        if (!board[nextRow][nextCol].played)
          return setFocusedCell({ row: nextRow, col: nextCol });
      }
    };

    const handleArrow = (
      event: KeyboardEvent,
      deltaRow: number,
      deltaCol: number,
    ) => {
      if (!canHandleRepeatedArrow(event.repeat, lastArrowMoveAtRef))
        return event.preventDefault();
      event.preventDefault();
      handleMove(deltaRow, deltaCol);
    };

    const handleSelectFocusedCell = (event: KeyboardEvent) => {
      if (!focusedCell || board[focusedCell.row][focusedCell.col].played)
        return;
      event.preventDefault();
      dispatch({
        type: "SELECT_CELL",
        row: focusedCell.row,
        col: focusedCell.col,
      });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;
      if (event.key === "ArrowUp") return handleArrow(event, -1, 0);
      if (event.key === "ArrowDown") return handleArrow(event, 1, 0);
      if (event.key === "ArrowLeft") return handleArrow(event, 0, -1);
      if (event.key === "ArrowRight") return handleArrow(event, 0, 1);
      if (event.key === "Enter" || event.key === " ")
        handleSelectFocusedCell(event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [board, dispatch, firstUnplayedCell, focusedCell]);

  return (
    <div className="min-h-screen game-gradient flex flex-col p-4">
      <BoardHeader state={state} t={t} />

      <PlayerPanel
        players={state.players}
        currentSelector={state.currentSelector}
        devMode={state.devMode}
        onScoreChange={(idx, score) =>
          dispatch({ type: "SET_PLAYER_SCORE", playerIndex: idx, score })
        }
        language={state.language}
      />

      <BoardGrid
        board={board}
        topics={topics}
        values={values}
        focusedCell={focusedCell}
        setFocusedCell={setFocusedCell}
        devMode={state.devMode}
        dispatch={dispatch}
        t={t}
      />
    </div>
  );
}
