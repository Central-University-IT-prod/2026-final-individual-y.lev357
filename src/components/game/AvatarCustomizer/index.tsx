import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { saveCustomPhoto } from "@/lib/profileStorage";
import PlayerAvatar from "../PlayerAvatar";
import { createCanUse } from "./accessRules";
import { AvatarPicker } from "./AvatarPicker";
import { FramePicker } from "./FramePicker";
import { BackgroundPicker } from "./BackgroundPicker";
import { AccessoryPicker } from "./AccessoryPicker";
import type { AvatarCustomizerProps } from "./types";

export default function AvatarCustomizer({
  customization,
  onChange,
  isOpen,
  onToggle,
  playerIndex,
  language,
  playerName,
}: AvatarCustomizerProps) {
  const { t } = useTranslation(undefined, { lng: language });
  const fileRef = useRef<HTMLInputElement>(null);
  const canUse = createCanUse(playerName);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const photoId = saveCustomPhoto(dataUrl);
      onChange({ ...customization, avatar: `custom:${photoId}` });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <PlayerAvatar
          customization={customization}
          size="sm"
          playerIndex={playerIndex}
        />
        <button
          type="button"
          onClick={onToggle}
          className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground hover:text-foreground transition-all"
        >
          {isOpen ? "▲" : "▼"} {t(($) => $["customize"])}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3 p-3 rounded-lg bg-secondary/50 border border-border">
              <AvatarPicker
                customization={customization}
                onChange={onChange}
                canUse={canUse}
                fileRef={fileRef}
                handleUpload={handleUpload}
                t={t}
              />
              <FramePicker
                customization={customization}
                onChange={onChange}
                canUse={canUse}
                t={t}
              />
              <BackgroundPicker
                customization={customization}
                onChange={onChange}
                canUse={canUse}
                t={t}
              />
              <AccessoryPicker
                customization={customization}
                onChange={onChange}
                canUse={canUse}
                t={t}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
