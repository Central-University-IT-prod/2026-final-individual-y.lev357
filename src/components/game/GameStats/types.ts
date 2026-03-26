import type { MatchRecord } from "@/types/game";

export interface GameStatsProps {
  language: "en" | "ru";
}

export interface PlayerAgg {
  name: string;
  played: number;
  wins: number;
  totalScore: number;
  bestScore: number;
}

export interface SummaryCardsProps {
  totalGames: number;
  topPlayer: PlayerAgg | undefined;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export interface MatchHistoryProps {
  history: MatchRecord[];
  language: "en" | "ru";
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}
