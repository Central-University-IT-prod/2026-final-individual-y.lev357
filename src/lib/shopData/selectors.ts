import type { ShopCategory } from "../wallet";
import { SHOP_ITEMS } from "./catalog";
import type { ShopItem } from "./types";

export function getShopItemsByCategory(category: ShopCategory): ShopItem[] {
  return SHOP_ITEMS.filter((i) => i.category === category);
}
