import { ALL_FRAMES, PREMIUM_FRAMES } from "./constants";
import type { PlayerCustomization } from "@/types/game";

interface FramePickerProps {
  customization: PlayerCustomization;
  onChange: (c: PlayerCustomization) => void;
  canUse: (
    category: "avatars" | "frames" | "backgrounds" | "accessories",
    id: string,
    isPremium: boolean,
  ) => boolean;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function FramePicker({
  customization,
  onChange,
  canUse,
  t,
}: FramePickerProps) {
  return (
    <div>
      <label className="text-xs text-muted-foreground font-bold block mb-1.5">
        {t(($) => $["frame"])}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {ALL_FRAMES.map((f) => {
          const premium = PREMIUM_FRAMES.includes(f);
          const unlocked = canUse("frames", f, premium);
          const frameKey = `frame_${f}` as const;
          return (
            <button
              key={f}
              type="button"
              onClick={() =>
                unlocked && onChange({ ...customization, frameStyle: f })
              }
              disabled={!unlocked}
              className={`px-2 py-1 rounded text-xs transition-all border ${
                !unlocked
                  ? "border-border bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                  : customization.frameStyle === f
                    ? "border-primary bg-primary/20 text-foreground"
                    : "border-border bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {!unlocked && "🔒 "}
              {t(($) => $[frameKey])}
            </button>
          );
        })}
      </div>
    </div>
  );
}
