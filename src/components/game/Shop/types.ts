import type { ShopCategory } from "@/lib/wallet";
import type { useTranslation } from "react-i18next";

export interface ShopProps {
  language: "en" | "ru";
  knownNames?: string[];
}

export interface CategoryMeta {
  key: ShopCategory;
  labelEn: string;
  labelRu: string;
}

export type TranslationFn = ReturnType<typeof useTranslation>["t"];
