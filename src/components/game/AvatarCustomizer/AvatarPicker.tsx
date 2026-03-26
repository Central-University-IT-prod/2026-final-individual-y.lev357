import { ALL_AVATARS, PREMIUM_AVATARS } from "./constants";
import type { PlayerCustomization } from "@/types/game";

interface AvatarPickerProps {
  customization: PlayerCustomization;
  onChange: (c: PlayerCustomization) => void;
  canUse: (
    category: "avatars" | "frames" | "backgrounds" | "accessories",
    id: string,
    isPremium: boolean,
  ) => boolean;
  fileRef: React.RefObject<HTMLInputElement>;
  handleUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function AvatarPicker({
  customization,
  onChange,
  canUse,
  fileRef,
  handleUpload,
  t,
}: AvatarPickerProps) {
  return (
    <div>
      <label className="text-xs text-muted-foreground font-bold block mb-1.5">
        {t(($) => $["choose_avatar"])}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {ALL_AVATARS.map((emoji) => {
          const premium = PREMIUM_AVATARS.includes(emoji);
          const unlocked = canUse("avatars", emoji, premium);
          return (
            <button
              key={emoji}
              type="button"
              onClick={() =>
                unlocked && onChange({ ...customization, avatar: emoji })
              }
              className={`w-9 h-9 rounded-md text-lg flex items-center justify-center transition-all border-2 relative ${
                !unlocked
                  ? "border-transparent bg-muted opacity-40 cursor-not-allowed"
                  : customization.avatar === emoji
                    ? "border-primary bg-primary/20 scale-110"
                    : "border-transparent bg-muted hover:bg-muted/80"
              }`}
              disabled={!unlocked}
            >
              {emoji}
              {!unlocked && (
                <span className="absolute -top-1 -right-1 text-[10px]">🔒</span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-9 h-9 rounded-md text-xs flex items-center justify-center bg-muted hover:bg-muted/80 border-2 border-dashed border-muted-foreground/30 text-muted-foreground"
          title={t(($) => $["upload_image"])}
        >
          📷
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </div>
    </div>
  );
}
