import type { HostReactionPayload } from "@/types/game";
import { motion } from "framer-motion";

interface HostProfile {
  name: string;
  avatar: string;
}

interface Props {
  hostProfile: HostProfile;
  reaction: HostReactionPayload | null;
}

export default function HostOverlay({ hostProfile, reaction }: Props) {
  return (
    <motion.div
      data-testid="host-overlay"
      className="fixed top-4 inset-x-0 z-[120] flex justify-center px-4 pointer-events-none"
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="w-full max-w-[680px] bg-card/95 backdrop-blur-sm border border-border rounded-xl px-4 py-2 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-lg">
            {hostProfile.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {hostProfile.name}
            </p>
            <p
              data-testid="host-reaction-text"
              className="text-sm text-foreground"
            >
              {reaction?.text || "..."}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
