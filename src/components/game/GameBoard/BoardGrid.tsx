import { motion } from "framer-motion";
import type { BoardCell, GameAction } from "@/types/game";
import { devCellClass, focusedCellClass } from "./cellStyles";
import type { FocusedCell } from "./types";

interface BoardGridProps {
  board: BoardCell[][];
  topics: string[];
  values: number[];
  focusedCell: FocusedCell | null;
  setFocusedCell: (cell: FocusedCell) => void;
  devMode: boolean;
  dispatch: (a: GameAction) => void;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function BoardGrid({
  board,
  topics,
  values,
  focusedCell,
  setFocusedCell,
  devMode,
  dispatch,
  t,
}: BoardGridProps) {
  return (
    <div className="flex-1 mt-6 overflow-auto">
      <table className="w-full border-collapse" role="grid">
        <thead>
          <tr>
            <th className="p-2 text-left text-sm text-muted-foreground font-display">
              {t(($) => $["topic"])}
            </th>
            {values.map((v) => (
              <th
                key={v}
                className="p-2 text-center text-sm text-muted-foreground font-display w-[14%]"
              >
                {v}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {board.map((row, ri) => (
            <tr key={ri}>
              <td className="p-2 font-display text-foreground text-sm border-t border-border">
                {topics[ri]}
              </td>
              {row.map((cell, ci) => (
                <td key={ci} className="p-1 border-t border-border">
                  {cell.played ? (
                    <div className="cell-played rounded-md h-14 flex items-center justify-center opacity-30" />
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setFocusedCell({ row: ri, col: ci });
                        dispatch({ type: "SELECT_CELL", row: ri, col: ci });
                      }}
                      data-tour={
                        ri === 0 && ci === 0 ? "board-question-cell" : undefined
                      }
                      className={`w-full h-14 rounded-md cell-bg cell-hover flex items-center justify-center font-display text-xl text-gold transition-transform hover:glow-gold relative ${focusedCellClass(
                        focusedCell,
                        ri,
                        ci,
                      )} ${devCellClass(devMode, cell.type)}`}
                    >
                      {values[ci]}
                      {devMode && cell.type !== "regular" && (
                        <span className="absolute top-0.5 right-1 text-[9px]">
                          {cell.type === "catInBag" ? "🐱" : "🔨"}
                        </span>
                      )}
                    </motion.button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
