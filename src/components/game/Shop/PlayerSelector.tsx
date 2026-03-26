import type { TranslationFn } from "./types";

interface PlayerSelectorProps {
  allNames: string[];
  selectedPlayer: string;
  setSelectedPlayer: (name: string) => void;
  coins: number | null;
  t: TranslationFn;
}

export function PlayerSelector({
  allNames,
  selectedPlayer,
  setSelectedPlayer,
  coins,
  t,
}: PlayerSelectorProps) {
  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <label className="text-sm text-muted-foreground block mb-2">
        {t(($) => $["select_player"])}
      </label>
      {allNames.length === 0 ? (
        <p className="text-muted-foreground text-sm italic">
          {t(($) => $["no_players"])}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {allNames.map((name) => (
            <button
              key={name}
              onClick={() => setSelectedPlayer(name)}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all border ${
                selectedPlayer === name
                  ? "border-primary bg-primary/20 text-foreground"
                  : "border-border bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {coins !== null && (
        <div className="mt-3 flex items-center gap-2 text-lg font-bold text-gold">
          <span>🪙</span>
          <span>
            {coins} {t(($) => $["coins"])}
          </span>
        </div>
      )}
    </div>
  );
}
