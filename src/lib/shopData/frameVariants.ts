import type { FrameVariantMeta } from "./types";

export const FRAME_VARIANTS: Record<string, FrameVariantMeta> = {
  none: { lightProfile: "none", darkProfile: "none" },
  gold: { lightProfile: "gold", darkProfile: "gold" },
  silver: { lightProfile: "silver", darkProfile: "silver" },
  neon: { lightProfile: "neon", darkProfile: "neon" },
  fire: { lightProfile: "fire", darkProfile: "fire" },
  ice: { lightProfile: "ice", darkProfile: "ice" },
  rainbow: { lightProfile: "rainbow", darkProfile: "rainbow" },
  diamond: { lightProfile: "diamond", darkProfile: "diamond" },
  plasma: { lightProfile: "plasma", darkProfile: "plasma" },
};
