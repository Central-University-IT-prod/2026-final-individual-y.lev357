import type { Player } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface PlayerPanelProps {
  players: Player[];
  currentSelector: number;
  activePlayer?: number | null;
  devMode?: boolean;
  onScoreChange?: (idx: number, score: number) => void;
  language: "en" | "ru";
  onPlayerClick?: (idx: number) => void;
  clickablePlayerIndexes?: number[];
}

export interface InteractiveHandlers {
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  role?: "button";
  tabIndex?: number;
}

export interface PlayerCardProps {
  player: Player;
  index: number;
  isSelector: boolean;
  isActive: boolean;
  colorClass: string;
  cardBgClass: string;
  isClickable: boolean;
  interactive: InteractiveHandlers;
  devMode?: boolean;
  onScoreChange?: (idx: number, score: number) => void;
  t: ReturnType<typeof useTranslation>["t"];
}
