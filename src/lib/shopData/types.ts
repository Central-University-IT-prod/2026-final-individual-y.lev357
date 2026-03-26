import type { ShopCategory } from "../wallet";

export interface ShopItem {
  id: string;
  label: string;
  labelRu: string;
  price: number;
  category: ShopCategory;
  emoji?: string;
  frameVariant?: FrameVariantMeta;
}

export type FrameVariantProfile =
  | "none"
  | "gold"
  | "silver"
  | "neon"
  | "fire"
  | "ice"
  | "rainbow"
  | "diamond"
  | "plasma";

export interface FrameVariantMeta {
  lightProfile: FrameVariantProfile;
  darkProfile: FrameVariantProfile;
}
