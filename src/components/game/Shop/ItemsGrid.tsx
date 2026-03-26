import { ownsItem, type ShopCategory } from "@/lib/wallet";
import { getShopItemsByCategory } from "@/lib/shopData";
import type { TranslationFn } from "./types";

interface ItemsGridProps {
  selectedPlayer: string;
  activeCategory: ShopCategory;
  language: "en" | "ru";
  onBuy: (itemId: string, cost: number, category: ShopCategory) => void;
  t: TranslationFn;
}

export function ItemsGrid({
  selectedPlayer,
  activeCategory,
  language,
  onBuy,
  t,
}: ItemsGridProps) {
  const items = getShopItemsByCategory(activeCategory);

  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((item) => {
        const isOwned = ownsItem(selectedPlayer, item.category, item.id);
        return (
          <div
            key={item.id}
            className={`bg-card rounded-lg p-3 border transition-all ${
              isOwned ? "border-primary/50 opacity-80" : "border-border"
            }`}
          >
            <div className="text-center">
              {item.emoji && (
                <span className="text-2xl block mb-1">{item.emoji}</span>
              )}
              <p className="text-sm font-bold text-foreground">
                {language === "en" ? item.label : item.labelRu}
              </p>
              <p className="text-xs text-muted-foreground">🪙 {item.price}</p>
            </div>
            <button
              onClick={() => onBuy(item.id, item.price, item.category)}
              disabled={isOwned}
              className={`w-full mt-2 py-1 rounded text-xs font-bold transition-all ${
                isOwned
                  ? "bg-primary/20 text-primary cursor-default"
                  : "bg-primary text-primary-foreground hover:brightness-110"
              }`}
            >
              {isOwned ? t(($) => $["owned"]) : t(($) => $["buy"])}
            </button>
          </div>
        );
      })}
    </div>
  );
}
