import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  getWallet,
  purchaseItem,
  getAllPlayerNames,
  type ShopCategory,
} from "@/lib/wallet";
import { toast } from "@/hooks/use-toast";
import { PlayerSelector } from "./PlayerSelector";
import { CategoryTabs } from "./CategoryTabs";
import { ItemsGrid } from "./ItemsGrid";
import type { ShopProps } from "./types";

export default function Shop({ language, knownNames = [] }: ShopProps) {
  const { t } = useTranslation(undefined, { lng: language });
  const allNames = Array.from(new Set([...knownNames, ...getAllPlayerNames()]));
  const [selectedPlayer, setSelectedPlayer] = useState<string>(
    allNames[0] || "",
  );
  const [activeCategory, setActiveCategory] = useState<ShopCategory>("avatars");
  const [refreshKey, setRefreshKey] = useState(0);

  const wallet = selectedPlayer ? getWallet(selectedPlayer) : null;

  const handleBuy = (itemId: string, cost: number, category: ShopCategory) => {
    if (!selectedPlayer) return;
    const success = purchaseItem(selectedPlayer, category, itemId, cost);
    if (success) {
      toast({ title: t(($) => $["purchase_success"]) });
      setRefreshKey((k) => k + 1);
    } else {
      toast({ title: t(($) => $["not_enough_coins"]), variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen game-gradient flex flex-col items-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg space-y-6"
        key={refreshKey}
      >
        <div className="text-center">
          <h2 className="font-display text-2xl text-gold text-shadow-glow">
            {t(($) => $["shop_title"])}
          </h2>
        </div>

        <PlayerSelector
          allNames={allNames}
          selectedPlayer={selectedPlayer}
          setSelectedPlayer={setSelectedPlayer}
          coins={wallet?.coins ?? null}
          t={t}
        />

        {selectedPlayer && (
          <>
            <CategoryTabs
              language={language}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
            <ItemsGrid
              selectedPlayer={selectedPlayer}
              activeCategory={activeCategory}
              language={language}
              onBuy={handleBuy}
              t={t}
            />
          </>
        )}
      </motion.div>
    </div>
  );
}
