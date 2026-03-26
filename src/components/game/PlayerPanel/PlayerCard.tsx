import { motion } from "framer-motion";
import PlayerAvatar from "../PlayerAvatar";
import { getPlayerBorderClass } from "./playerPanelUtils";
import type { PlayerCardProps } from "./types";

export function PlayerCard({
  player,
  index,
  isSelector,
  isActive,
  colorClass,
  cardBgClass,
  isClickable,
  interactive,
  devMode,
  onScoreChange,
  t,
}: PlayerCardProps) {
  const borderClass = getPlayerBorderClass(isActive, isSelector, colorClass);

  return (
    <motion.div
      key={index}
      onClick={interactive.onClick}
      role={interactive.role}
      tabIndex={interactive.tabIndex}
      onKeyDown={interactive.onKeyDown}
      className={`relative rounded-lg border-2 px-5 py-3 min-w-[160px] text-center transition-all ${
        borderClass
      } ${cardBgClass || "bg-card"} ${isClickable ? "cursor-pointer hover:brightness-110 active:scale-[0.99]" : ""}`}
    >
      {isSelector && (
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] bg-primary text-primary-foreground px-2 rounded-full font-bold whitespace-nowrap z-10">
          {t(($) => $["selecting"])}
        </div>
      )}
      <div className="flex items-center justify-center gap-2 mb-1">
        {player.customization && (
          <PlayerAvatar
            customization={player.customization}
            size="md"
            playerIndex={index}
          />
        )}
        <div className={`font-display text-sm ${colorClass}-color`}>
          {player.name}
        </div>
      </div>
      {devMode && onScoreChange ? (
        <input
          type="number"
          value={player.score}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          onChange={(e) => onScoreChange(index, parseInt(e.target.value) || 0)}
          className="w-20 text-center bg-muted text-foreground rounded mt-1 text-lg font-bold border border-border"
        />
      ) : (
        <div className="text-2xl font-bold text-foreground mt-1">
          {player.score}
        </div>
      )}
      <div className="text-xs text-muted-foreground mt-1">
        {t(($) => $["key_label"])}:{" "}
        <span className="text-foreground font-bold">{player.keyDisplay}</span>
      </div>
    </motion.div>
  );
}
