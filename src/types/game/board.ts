import type { Question } from "./question";

export type CellType = "regular" | "catInBag" | "auction";

export interface BoardCell {
  type: CellType;
  question: Question;
  played: boolean;
  value: number;
}
