import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  getAllProfiles,
  deleteProfile,
  type PlayerProfile,
} from "@/lib/profileStorage";
import { toast } from "@/hooks/use-toast";
import { EmptyProfilesState } from "./EmptyProfilesState";
import { ProfileCard } from "./ProfileCard";
import { getTouchFriendlyMode } from "./touchMode";
import type { ProfileManagerProps } from "./types";

export default function ProfileManager({
  language,
  onLoadProfile,
  onClose,
}: ProfileManagerProps) {
  const { t } = useTranslation(undefined, { lng: language });
  const [profiles, setProfiles] = useState<PlayerProfile[]>(getAllProfiles());
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [touchFriendlyMode, setTouchFriendlyMode] = useState(false);

  useEffect(() => {
    setTouchFriendlyMode(getTouchFriendlyMode());
  }, []);

  const handleDelete = (id: string) => {
    if (confirmDelete !== id) {
      setConfirmDelete(id);
      return;
    }

    const success = deleteProfile(id);
    if (success) {
      setProfiles(getAllProfiles());
      toast({ title: t(($) => $["profile_deleted"]) });
      setConfirmDelete(null);
    }
  };

  const handleLoad = (profile: PlayerProfile) => {
    onLoadProfile(profile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-card rounded-xl border border-border shadow-2xl max-h-[80vh] flex flex-col"
      >
        <div className="p-6 border-b border-border">
          <h2 className="text-2xl font-display text-gold text-shadow-glow">
            {t(($) => $["profile_manager"])}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t(($) => $["profile_manager_desc"])}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {profiles.length === 0 ? (
            <EmptyProfilesState t={t} />
          ) : (
            <div className="grid gap-4">
              {profiles.map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  touchFriendlyMode={touchFriendlyMode}
                  confirmDelete={confirmDelete}
                  onLoad={handleLoad}
                  onDelete={handleDelete}
                  t={t}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-border">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-lg bg-secondary text-foreground font-display text-lg hover:brightness-110 transition-all"
          >
            {t(($) => $["close"])}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
