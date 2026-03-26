import { useTranslation } from "react-i18next";
import { CARD_BG_STYLES } from "../playerCardStyles";
import { PlayerCard } from "./PlayerCard";
import { getClickableHandlers } from "./playerPanelUtils";
import type { PlayerPanelProps } from "./types";

export default function PlayerPanel({
  players,
  currentSelector,
  activePlayer,
  devMode,
  onScoreChange,
  language,
  onPlayerClick,
  clickablePlayerIndexes = [],
}: PlayerPanelProps) {
  const { t } = useTranslation(undefined, { lng: language });

  return (
    <div className="flex gap-3 justify-center flex-wrap">
      {players.map((player, i) => {
        const isSelector = i === currentSelector;
        const isActive = i === activePlayer;
        const colorClass = `player-${Math.min(i + 1, 6)}`;
        const cardBgClass =
          CARD_BG_STYLES[player.customization?.cardBg || "default"] || "";
        const isClickable =
          clickablePlayerIndexes.includes(i) && !!onPlayerClick;
        const interactive = getClickableHandlers(isClickable, i, onPlayerClick);

        return (
          <PlayerCard
            key={i}
            player={player}
            index={i}
            isSelector={isSelector}
            isActive={isActive}
            colorClass={colorClass}
            cardBgClass={cardBgClass}
            isClickable={isClickable}
            interactive={interactive}
            devMode={devMode}
            onScoreChange={onScoreChange}
            t={t}
          />
        );
      })}
    </div>
  );
}
