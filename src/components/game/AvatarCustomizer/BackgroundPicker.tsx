import { ALL_BGS, PREMIUM_BGS } from "./constants";
import type { PlayerCustomization } from "@/types/game";

interface BackgroundPickerProps {
  customization: PlayerCustomization;
  onChange: (c: PlayerCustomization) => void;
  canUse: (
    category: "avatars" | "frames" | "backgrounds" | "accessories",
    id: string,
    isPremium: boolean,
  ) => boolean;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function BackgroundPicker({
  customization,
  onChange,
  canUse,
  t,
}: BackgroundPickerProps) {
  return (
    <div>
      <label className="text-xs text-muted-foreground font-bold block mb-1.5">
        {t(($) => $["background"])}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {ALL_BGS.map((bg) => {
          const premium = PREMIUM_BGS.includes(bg);
          const unlocked = canUse("backgrounds", bg, premium);
          const bgKey = `bg_${bg}` as const;
          return (
            <button
              key={bg}
              type="button"
              onClick={() =>
                unlocked && onChange({ ...customization, cardBg: bg })
              }
              disabled={!unlocked}
              className={`px-2 py-1 rounded text-xs transition-all border ${
                !unlocked
                  ? "border-border bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                  : customization.cardBg === bg
                    ? "border-primary bg-primary/20 text-foreground"
                    : "border-border bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {!unlocked && "🔒 "}
              {t(($) => $[bgKey])}
            </button>
          );
        })}
      </div>
    </div>
  );
}
