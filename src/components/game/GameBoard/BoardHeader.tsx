import type { GameState } from "@/types/game";

interface BoardHeaderProps {
  state: GameState;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function BoardHeader({ state, t }: BoardHeaderProps) {
  return (
    <div className="mb-8 text-center">
      <div>
        <h2 className="font-display text-3xl text-gold text-shadow-glow">
          {t(($) => $["round_n"], { n: state.currentRound })}
        </h2>
        <p
          data-tour="board-turn-indicator"
          className="text-muted-foreground text-sm mt-1"
        >
          {t(($) => $["selecting_question"], {
            name: state.players[state.currentSelector].name,
          })}
        </p>
      </div>
    </div>
  );
}
