export type FrameStyle =
  | "none"
  | "gold"
  | "silver"
  | "neon"
  | "fire"
  | "ice"
  | "rainbow"
  | "diamond"
  | "plasma";

export type CardBg =
  | "default"
  | "nebula"
  | "ocean"
  | "sunset"
  | "forest"
  | "royal"
  | "galaxy"
  | "lava"
  | "crystal";

export type Accessory =
  | "none"
  | "crown"
  | "glasses"
  | "star"
  | "lightning"
  | "heart"
  | "halo"
  | "monocle"
  | "ribbon"
  | "diamond_acc";

export interface PlayerCustomization {
  avatar: string;
  frameStyle: FrameStyle;
  cardBg: CardBg;
  accessory: Accessory;
}

export const DEFAULT_CUSTOMIZATION: PlayerCustomization = {
  avatar: "",
  frameStyle: "none",
  cardBg: "default",
  accessory: "none",
};

export interface Player {
  name: string;
  score: number;
  key: string;
  keyDisplay: string;
  customization: PlayerCustomization;
}
