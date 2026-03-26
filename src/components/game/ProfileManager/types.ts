import type { PlayerProfile } from "@/lib/profileStorage";
import type { useTranslation } from "react-i18next";

export type TranslationFn = ReturnType<typeof useTranslation>["t"];

export interface ProfileManagerProps {
  language: "en" | "ru";
  onLoadProfile: (profile: PlayerProfile) => void;
  onClose: () => void;
}

export interface ProfileCardProps {
  profile: PlayerProfile;
  touchFriendlyMode: boolean;
  confirmDelete: string | null;
  onLoad: (profile: PlayerProfile) => void;
  onDelete: (id: string) => void;
  t: TranslationFn;
}
