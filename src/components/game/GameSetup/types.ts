import type { GameAction, GameState, PlayerCustomization } from "@/types/game";

export interface GameSetupProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
}

export interface KeyBinding {
  code: string;
  display: string;
}

export interface PlayerSetupCardProps {
  index: number;
  name: string;
  namesLength: number;
  error: string;
  assigningIdx: number | null;
  customKey: KeyBinding;
  customization: PlayerCustomization;
  openCustomizer: number | null;
  language: "en" | "ru";
  onKeyDown: (e: React.KeyboardEvent, i: number) => void;
  onSetAssigning: (i: number) => void;
  onRemove: (i: number) => void;
  onNameChange: (i: number, value: string) => void;
  onEnterStart: () => void;
  onUpdateCustomization: (i: number, c: PlayerCustomization) => void;
  onToggleCustomizer: (i: number) => void;
  onOpenProfileManager: (i: number) => void;
  onSaveProfile: (i: number) => void;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}
