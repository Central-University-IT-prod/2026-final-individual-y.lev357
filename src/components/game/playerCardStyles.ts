import type { CardBg } from "@/types/game";

export const CARD_BG_STYLES: Record<CardBg, string> = {
  default: "",
  nebula: "bg-gradient-to-br from-[hsl(270,60%,20%)] to-[hsl(220,60%,15%)]",
  ocean: "bg-gradient-to-br from-[hsl(200,70%,18%)] to-[hsl(180,50%,12%)]",
  sunset: "bg-gradient-to-br from-[hsl(20,60%,20%)] to-[hsl(340,50%,15%)]",
  forest: "bg-gradient-to-br from-[hsl(140,40%,15%)] to-[hsl(160,50%,10%)]",
  royal: "bg-gradient-to-br from-[hsl(260,50%,18%)] to-[hsl(280,40%,12%)]",
  galaxy: "bg-gradient-to-br from-[hsl(240,60%,15%)] to-[hsl(280,80%,10%)]",
  lava: "bg-gradient-to-br from-[hsl(0,70%,20%)] to-[hsl(30,80%,15%)]",
  crystal: "bg-gradient-to-br from-[hsl(190,50%,20%)] to-[hsl(170,60%,12%)]",
};
