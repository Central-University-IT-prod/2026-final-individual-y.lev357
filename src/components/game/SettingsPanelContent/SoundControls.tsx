import type { ChangeEvent } from "react";

interface SoundControlsProps {
  muted: boolean;
  volume: number;
  volumeIcon: string;
  voiceoverClass: string;
  voiceoverIcon: string;
  voiceoverOnOff: string;
  voiceoverLabel: string;
  onToggleMute: () => void;
  onVolumeChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onToggleVoiceover: () => void;
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function SoundControls({
  muted,
  volume,
  volumeIcon,
  voiceoverClass,
  voiceoverIcon,
  voiceoverOnOff,
  voiceoverLabel,
  onToggleMute,
  onVolumeChange,
  onToggleVoiceover,
  t,
}: SoundControlsProps) {
  return (
    <div className="rounded-md border border-border bg-card/80 px-3 py-3">
      <p className="mb-2 text-xs font-semibold text-muted-foreground">
        {t(($) => $["sound_settings"])}
      </p>
      <div className="mb-3 flex items-center gap-3">
        <button
          onClick={onToggleMute}
          className="text-lg"
          title={muted ? t(($) => $["unmute"]) : t(($) => $["mute"])}
          aria-label={muted ? t(($) => $["unmute"]) : t(($) => $["mute"])}
        >
          {volumeIcon}
        </button>
        <div className="flex flex-1 items-center gap-2">
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={onVolumeChange}
            disabled={muted}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-secondary accent-primary disabled:opacity-50"
            style={{
              background: `linear-gradient(to right, hsl(var(--primary)) 0%, hsl(var(--primary)) ${volume}%, hsl(var(--secondary)) ${volume}%, hsl(var(--secondary)) 100%)`,
            }}
            aria-label={t(($) => $["volume"])}
          />
          <span className="w-8 text-right text-xs text-muted-foreground">
            {muted ? "0" : volume}%
          </span>
        </div>
      </div>

      <button
        onClick={onToggleVoiceover}
        data-testid="settings-voice-toggle"
        className={`flex w-full items-center justify-between rounded px-3 py-2 text-xs transition-colors ${voiceoverClass}`}
        title={voiceoverLabel}
        aria-label={voiceoverLabel}
      >
        <span className="flex items-center gap-2">
          <span className="text-base">{voiceoverIcon}</span>
          <span>{t(($) => $["voiceover"])}</span>
        </span>
        <span className="opacity-70">{voiceoverOnOff}</span>
      </button>
    </div>
  );
}
