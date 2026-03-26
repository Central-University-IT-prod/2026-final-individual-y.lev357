import type { GameAction, GameState } from "@/types/game";
import type { useTranslation } from "react-i18next";

export interface SettingsPanelContentProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export type TranslationFn = ReturnType<typeof useTranslation>["t"];
