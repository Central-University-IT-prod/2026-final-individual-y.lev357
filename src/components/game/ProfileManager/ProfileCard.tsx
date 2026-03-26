import { motion } from "framer-motion";
import PlayerAvatar from "../PlayerAvatar";
import type { ProfileCardProps } from "./types";

export function ProfileCard({
  profile,
  touchFriendlyMode,
  confirmDelete,
  onLoad,
  onDelete,
  t,
}: ProfileCardProps) {
  return (
    <motion.div
      key={profile.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={touchFriendlyMode ? () => onLoad(profile) : undefined}
      className={`bg-muted/50 rounded-lg p-4 border border-border hover:border-primary/50 transition-all ${
        touchFriendlyMode ? "cursor-pointer active:scale-[0.99]" : ""
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
          <PlayerAvatar
            customization={profile.customization}
            size="md"
            playerIndex={0}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg text-foreground truncate">
            {profile.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            {t(($) => $["created"])}:{" "}
            {new Date(profile.createdAt).toLocaleDateString()}
          </p>
          {touchFriendlyMode && (
            <p className="text-xs text-muted-foreground mt-1">
              {t(($) => $["tap_profile_to_load"])}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLoad(profile);
            }}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 transition-all"
          >
            {t(($) => $["load"])}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(profile.id);
            }}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
              confirmDelete === profile.id
                ? "bg-destructive text-destructive-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {confirmDelete === profile.id
              ? t(($) => $["confirm_delete"])
              : t(($) => $["delete"])}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
