import type { ShopCategory } from "@/lib/wallet";
import { CATEGORIES } from "./constants";

interface CategoryTabsProps {
  language: "en" | "ru";
  activeCategory: ShopCategory;
  setActiveCategory: (value: ShopCategory) => void;
}

export function CategoryTabs({
  language,
  activeCategory,
  setActiveCategory,
}: CategoryTabsProps) {
  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.key}
          onClick={() => setActiveCategory(cat.key)}
          className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all border ${
            activeCategory === cat.key
              ? "border-primary bg-primary/20 text-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground"
          }`}
        >
          {language === "en" ? cat.labelEn : cat.labelRu}
        </button>
      ))}
    </div>
  );
}
