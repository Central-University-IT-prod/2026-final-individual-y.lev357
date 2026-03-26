import { ALL_ACCS, PREMIUM_ACCS } from "./constants";
import type { PlayerCustomization } from "@/types/game";

interface AccessoryPickerProps {
  customization: PlayerCustomization;
  onChange: (c: PlayerCustomization) => void;
  canUse: (
    category: "avatars" | "frames" | "backgrounds" | "accessories",
    id: string,
    isPremium: boolean,
  ) => boolean;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function AccessoryPicker({
  customization,
  onChange,
  canUse,
  t,
}: AccessoryPickerProps) {
  return (
    <div>
      <label className="text-xs text-muted-foreground font-bold block mb-1.5">
        {t(($) => $["accessory"])}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {ALL_ACCS.map((a) => {
          const premium = PREMIUM_ACCS.includes(a);
          const unlocked = canUse("accessories", a, premium);
          const accKey = `acc_${a}` as const;
          return (
            <button
              key={a}
              type="button"
              onClick={() =>
                unlocked && onChange({ ...customization, accessory: a })
              }
              disabled={!unlocked}
              className={`px-2 py-1 rounded text-xs transition-all border ${
                !unlocked
                  ? "border-border bg-muted text-muted-foreground opacity-40 cursor-not-allowed"
                  : customization.accessory === a
                    ? "border-primary bg-primary/20 text-foreground"
                    : "border-border bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {!unlocked && "🔒 "}
              {t(($) => $[accKey])}
            </button>
          );
        })}
      </div>
    </div>
  );
}
