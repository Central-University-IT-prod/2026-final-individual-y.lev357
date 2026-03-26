import {
  FREE_ACCESSORIES,
  FREE_AVATARS,
  FREE_BACKGROUNDS,
  FREE_FRAMES,
  SHOP_ITEMS,
} from "@/lib/shopData";
import type { AccessoryId, BgId, FrameId } from "./types";

export const PREMIUM_AVATARS = SHOP_ITEMS.filter(
  (i) => i.category === "avatars",
).map((i) => i.id);
export const ALL_AVATARS = [...FREE_AVATARS, ...PREMIUM_AVATARS];

export const PREMIUM_FRAMES = SHOP_ITEMS.filter(
  (i) => i.category === "frames",
).map((i) => i.id);
export const ALL_FRAMES: FrameId[] = [
  ...FREE_FRAMES,
  ...PREMIUM_FRAMES,
] as FrameId[];

export const PREMIUM_BGS = SHOP_ITEMS.filter(
  (i) => i.category === "backgrounds",
).map((i) => i.id);
export const ALL_BGS: BgId[] = [...FREE_BACKGROUNDS, ...PREMIUM_BGS] as BgId[];

export const PREMIUM_ACCS = SHOP_ITEMS.filter(
  (i) => i.category === "accessories",
).map((i) => i.id);
export const ALL_ACCS: AccessoryId[] = [
  ...FREE_ACCESSORIES,
  ...PREMIUM_ACCS,
] as AccessoryId[];
