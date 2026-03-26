import type { FocusedCell } from "./types";

export function focusedCellClass(
  focusedCell: FocusedCell | null,
  row: number,
  col: number,
): string {
  return focusedCell?.row === row && focusedCell?.col === col
    ? "md:ring-2 md:ring-primary md:ring-offset-2 md:ring-offset-background"
    : "";
}

export function devCellClass(
  devMode: boolean,
  cellType: "regular" | "catInBag" | "auction",
): string {
  if (!devMode) return "";
  if (cellType === "catInBag") return "ring-2 ring-green-500";
  if (cellType === "auction") return "ring-2 ring-orange-500";
  return "";
}
