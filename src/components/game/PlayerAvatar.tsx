import { useEffect, useState } from "react";
import type { PlayerCustomization } from "@/types/game";
import { getCustomPhoto } from "@/lib/profileStorage";
import { FRAME_VARIANTS, type FrameVariantProfile } from "@/lib/shopData";

const ACCESSORY_EMOJI: Record<string, string> = {
  crown: "👑",
  glasses: "🕶️",
  star: "⭐",
  lightning: "⚡",
  heart: "❤️",
  halo: "😇",
  monocle: "🧐",
  ribbon: "🎀",
  diamond_acc: "💎",
};

const DARK_FRAME_STYLES: Record<string, string> = {
  none: "",
  gold: "ring-2 ring-[hsl(43,96%,56%)] shadow-[0_0_8px_hsl(43,96%,56%,0.5)]",
  silver:
    "ring-2 ring-[hsl(210,10%,70%)] shadow-[0_0_8px_hsl(210,10%,70%,0.4)]",
  neon: "ring-2 ring-[hsl(280,100%,65%)] shadow-[0_0_10px_hsl(280,100%,65%,0.6)]",
  fire: "ring-2 ring-[hsl(15,90%,55%)] shadow-[0_0_10px_hsl(15,90%,55%,0.5)]",
  ice: "ring-2 ring-[hsl(195,100%,70%)] shadow-[0_0_10px_hsl(195,100%,70%,0.5)]",
  rainbow:
    "ring-2 ring-[hsl(300,80%,60%)] shadow-[0_0_12px_hsl(300,80%,60%,0.6)]",
  diamond:
    "ring-2 ring-[hsl(180,60%,80%)] shadow-[0_0_14px_hsl(180,60%,80%,0.7)]",
  plasma:
    "ring-2 ring-[hsl(200,100%,50%)] shadow-[0_0_12px_hsl(200,100%,50%,0.6)]",
};

const LIGHT_FRAME_PROFILE_STYLES: Record<FrameVariantProfile, string> = {
  none: "",
  gold: "ring-2 ring-[hsl(43,52%,44%)]",
  silver: "ring-2 ring-[hsl(210,8%,56%)]",
  neon: "ring-2 ring-[hsl(280,40%,48%)]",
  fire: "ring-2 ring-[hsl(16,48%,43%)]",
  ice: "ring-2 ring-[hsl(196,46%,50%)]",
  rainbow: "ring-2 ring-[hsl(295,38%,47%)]",
  diamond: "ring-2 ring-[hsl(183,22%,52%)]",
  plasma: "ring-2 ring-[hsl(201,52%,44%)]",
};

const DEFAULT_AVATARS = ["👤", "👤", "👤"];

interface Props {
  customization: PlayerCustomization;
  size?: "sm" | "md";
  playerIndex: number;
}

function isLightThemeEnabled(): boolean {
  if (typeof document === "undefined") return false;
  return (
    document.documentElement.classList.contains("light") ||
    document.body.classList.contains("light")
  );
}

function resolveAvatarContent(avatar: string, playerIndex: number) {
  let avatarContent = avatar || DEFAULT_AVATARS[playerIndex] || "👤";
  let isUpload = false;

  if (avatarContent.startsWith("custom:")) {
    const photoId = avatarContent.substring(7);
    const photoData = getCustomPhoto(photoId);
    if (photoData) {
      avatarContent = photoData;
      isUpload = true;
    } else {
      avatarContent = DEFAULT_AVATARS[playerIndex] || "👤";
    }
    return { avatarContent, isUpload };
  }

  if (avatarContent.startsWith("data:")) {
    isUpload = true;
  }

  return { avatarContent, isUpload };
}

function getFrameClass(
  isLightTheme: boolean,
  frameStyle: PlayerCustomization["frameStyle"],
): string {
  const frameVariant = FRAME_VARIANTS[frameStyle] || FRAME_VARIANTS.none;
  return isLightTheme
    ? LIGHT_FRAME_PROFILE_STYLES[frameVariant.lightProfile] || ""
    : DARK_FRAME_STYLES[frameVariant.darkProfile] || "";
}

function getAccessoryEmoji(
  accessory: PlayerCustomization["accessory"],
): string | null {
  if (accessory === "none") return null;
  return ACCESSORY_EMOJI[accessory] || null;
}

export default function PlayerAvatar({
  customization,
  size = "sm",
  playerIndex,
}: Props) {
  const [isLightTheme, setIsLightTheme] = useState(isLightThemeEnabled);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const syncTheme = () => setIsLightTheme(isLightThemeEnabled());
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const dim = size === "sm" ? "w-10 h-10" : "w-12 h-12";
  const fontSize = size === "sm" ? "text-xl" : "text-2xl";
  const accSize =
    size === "sm" ? "text-xs -top-1.5 -right-1.5" : "text-sm -top-2 -right-2";

  const { avatarContent, isUpload } = resolveAvatarContent(
    customization.avatar,
    playerIndex,
  );

  const frameClass = getFrameClass(isLightTheme, customization.frameStyle);
  const accessoryEmoji = getAccessoryEmoji(customization.accessory);

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`${dim} rounded-full ${frameClass} overflow-hidden flex items-center justify-center bg-muted`}
      >
        {isUpload ? (
          <img
            src={avatarContent}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={fontSize}>{avatarContent}</span>
        )}
      </div>
      {accessoryEmoji && (
        <span className={`absolute ${accSize} pointer-events-none`}>
          {accessoryEmoji}
        </span>
      )}
    </div>
  );
}
