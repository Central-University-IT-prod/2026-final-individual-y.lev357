import type { GameAction, GameState } from "@/types/game";
import type { TranslationFn } from "./types";

type JumpRoundTarget = 1 | 2 | "final";

interface DevToolsControlsProps {
  state: GameState;
  dispatch: (a: GameAction) => void;
  t: TranslationFn;
}

function getJumpContext(state: GameState): JumpRoundTarget {
  if (
    state.phase === "finalTopic" ||
    state.phase === "finalBets" ||
    state.phase === "finalQuestion" ||
    state.phase === "finalReveal" ||
    state.phase === "gameOver"
  ) {
    return "final";
  }
  return state.currentRound;
}

export function DevToolsControls({
  state,
  dispatch,
  t,
}: DevToolsControlsProps) {
  const jumpContext = getJumpContext(state);
  const canEnterFinal = state.players.some((player) => player.score > 0);
  const disableFinalJump = jumpContext === 1 || !canEnterFinal;

  return (
    <div
      className="rounded-md border border-border bg-secondary/30 p-3 space-y-3"
      data-testid="settings-dev-tools"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {t(($) => $["dev_tools"])}
        </span>
        <button
          type="button"
          onClick={() => dispatch({ type: "TOGGLE_DEV_MODE" })}
          data-testid="settings-devmode-toggle"
          className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${
            state.devMode
              ? "border-primary bg-card text-primary"
              : "border-border bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          {t(($) => $["dev_mode"])}:{" "}
          {state.devMode ? t(($) => $["on"]) : t(($) => $["off"])}
        </button>
      </div>

      {state.devMode && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            {t(($) => $["jump_to"])}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() =>
                dispatch({ type: "DEV_JUMP_TO_ROUND", targetRound: 1 })
              }
              data-testid="settings-jump-round-1"
              className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${
                jumpContext === 1
                  ? "border-primary bg-card text-primary"
                  : "border-border bg-secondary hover:bg-secondary/70"
              }`}
            >
              {t(($) => $["jump_round_1"])}
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: "DEV_JUMP_TO_ROUND", targetRound: 2 })
              }
              data-testid="settings-jump-round-2"
              className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${
                jumpContext === 2
                  ? "border-primary bg-card text-primary"
                  : "border-border bg-secondary hover:bg-secondary/70"
              }`}
            >
              {t(($) => $["jump_round_2"])}
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: "DEV_JUMP_TO_ROUND", targetRound: "final" })
              }
              disabled={disableFinalJump}
              data-testid="settings-jump-final"
              className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                jumpContext === "final"
                  ? "border-primary bg-card text-primary"
                  : "border-border bg-secondary hover:bg-secondary/70"
              }`}
            >
              {t(($) => $["jump_final"])}
            </button>
          </div>

          {disableFinalJump && (
            <p
              className="text-xs text-muted-foreground"
              data-testid="settings-jump-final-hint"
            >
              {t(($) => $["jump_final_requires_positive_score"])}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
