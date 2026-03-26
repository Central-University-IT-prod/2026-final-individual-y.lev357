import { motion } from "framer-motion";
import ProfileManager from "../ProfileManager";
import { PlayerSetupCard } from "./PlayerSetupCard";
import type { KeyBinding } from "./types";
import type { PlayerCustomization } from "@/types/game";
import type { PlayerProfile } from "@/lib/profileStorage";

interface Props {
  language: "en" | "ru";
  names: string[];
  errors: string[];
  customKeys: KeyBinding[];
  assigningIdx: number | null;
  customizations: PlayerCustomization[];
  openCustomizer: number | null;
  showProfileManager: boolean;
  onCloseProfileManager: () => void;
  onLoadProfile: (profile: PlayerProfile) => void;
  onKeyDown: (e: React.KeyboardEvent, i: number) => void;
  onSetAssigning: (i: number) => void;
  onRemovePlayer: (i: number) => void;
  onNameChange: (i: number, value: string) => void;
  onStart: () => void;
  onUpdateCustomization: (i: number, c: PlayerCustomization) => void;
  onToggleCustomizer: (i: number) => void;
  onOpenProfileManager: (i: number) => void;
  onSaveProfile: (i: number) => void;
  onAddPlayer: () => void;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function GameSetupView({
  language,
  names,
  errors,
  customKeys,
  assigningIdx,
  customizations,
  openCustomizer,
  showProfileManager,
  onCloseProfileManager,
  onLoadProfile,
  onKeyDown,
  onSetAssigning,
  onRemovePlayer,
  onNameChange,
  onStart,
  onUpdateCustomization,
  onToggleCustomizer,
  onOpenProfileManager,
  onSaveProfile,
  onAddPlayer,
  t,
}: Props) {
  return (
    <div className="min-h-screen game-gradient flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg"
      >
        <h1 className="text-5xl font-display text-center text-gold mb-2 text-shadow-glow">
          {t(($) => $["game_title"])}
        </h1>
        <p className="text-center text-muted-foreground mb-6 text-lg">
          {t(($) => $["setup_desc"])}
        </p>

        <div className="space-y-6">
          {names.map((name, i) => (
            <PlayerSetupCard
              key={i}
              index={i}
              name={name}
              namesLength={names.length}
              error={errors[i]}
              assigningIdx={assigningIdx}
              customKey={customKeys[i]}
              customization={customizations[i]}
              openCustomizer={openCustomizer}
              language={language}
              onKeyDown={onKeyDown}
              onSetAssigning={onSetAssigning}
              onRemove={onRemovePlayer}
              onNameChange={onNameChange}
              onEnterStart={onStart}
              onUpdateCustomization={onUpdateCustomization}
              onToggleCustomizer={onToggleCustomizer}
              onOpenProfileManager={onOpenProfileManager}
              onSaveProfile={onSaveProfile}
              t={t}
            />
          ))}

          {names.length < 6 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAddPlayer}
              className="w-full py-3 border-2 border-dashed border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all flex items-center justify-center gap-2"
            >
              ➕ {t(($) => $["add_player"])}
            </motion.button>
          )}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onStart}
          data-tour="setup-start-button"
          className="w-full mt-8 py-4 rounded-lg bg-primary text-primary-foreground font-display text-xl hover:brightness-110 transition-all glow-gold"
        >
          {t(($) => $["start_game"])}
        </motion.button>

        {showProfileManager && (
          <ProfileManager
            language={language}
            onLoadProfile={onLoadProfile}
            onClose={onCloseProfileManager}
          />
        )}
      </motion.div>
    </div>
  );
}
