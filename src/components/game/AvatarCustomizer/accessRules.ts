import { ownsItem } from "@/lib/wallet";

export function createCanUse(playerName?: string) {
  return (
    category: "avatars" | "frames" | "backgrounds" | "accessories",
    id: string,
    isPremium: boolean,
  ) => {
    if (!isPremium) return true;
    if (!playerName) return false;
    return ownsItem(playerName, category, id);
  };
}
