import type {
  Accessory,
  CardBg,
  FrameStyle,
  PlayerCustomization,
} from "@/types/game";

export interface AvatarCustomizerProps {
  customization: PlayerCustomization;
  onChange: (c: PlayerCustomization) => void;
  isOpen: boolean;
  onToggle: () => void;
  playerIndex: number;
  language: "en" | "ru";
  playerName?: string;
}

export type FrameId = FrameStyle;
export type BgId = CardBg;
export type AccessoryId = Accessory;
