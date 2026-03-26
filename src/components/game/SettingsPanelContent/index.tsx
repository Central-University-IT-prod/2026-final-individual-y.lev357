import { useEffect, useState, type ChangeEvent } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { soundManager } from "@/lib/soundManager";
import { voiceoverManager } from "@/lib/voiceoverManager";
import { isFirefoxBrowser, VOICEOVER_WARNING_DISABLED_KEY } from "./browser";
import {
  getThemeAriaLabel,
  getThemeName,
  getVolumeIcon,
  getVoiceoverButtonClass,
  getVoiceoverStatusLabel,
  voiceoverEnabledText,
} from "./labels";
import { SoundControls } from "./SoundControls";
import { VoiceoverWarning } from "./VoiceoverWarning";
import { DevToolsControls } from "./DevToolsControls";
import type { SettingsPanelContentProps } from "./types";

export default function SettingsPanelContent({
  state,
  dispatch,
}: SettingsPanelContentProps) {
  const { t } = useTranslation(undefined, { lng: state.language });
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [volume, setVolume] = useState(soundManager.getVolume());
  const [muted, setMuted] = useState(soundManager.isMuted());
  const [voiceoverEnabled, setVoiceoverEnabled] = useState(
    voiceoverManager.isEnabled(),
  );
  const [warningDisabled, setWarningDisabled] = useState(false);
  const [showFirefoxWarning, setShowFirefoxWarning] = useState(false);

  const volumeIcon = getVolumeIcon(muted, volume);
  const themeLabel = getThemeName(mounted, theme, t);
  const themeAriaLabel = getThemeAriaLabel(mounted, theme, t);
  const voiceoverLabel = getVoiceoverStatusLabel(voiceoverEnabled, t);
  const voiceoverClass = getVoiceoverButtonClass(voiceoverEnabled);
  const voiceoverIcon = voiceoverEnabled ? "📢" : "🔇";
  const voiceoverOnOff = voiceoverEnabled
    ? t(($) => $["on"])
    : t(($) => $["off"]);

  useEffect(() => {
    setMounted(true);
    setVolume(soundManager.getVolume());
    setMuted(soundManager.isMuted());
    setVoiceoverEnabled(voiceoverManager.isEnabled());
    setWarningDisabled(
      localStorage.getItem(VOICEOVER_WARNING_DISABLED_KEY) === "true",
    );
  }, []);

  useEffect(() => {
    if (!showFirefoxWarning) return;
    const id = window.setTimeout(() => setShowFirefoxWarning(false), 5000);
    return () => window.clearTimeout(id);
  }, [showFirefoxWarning]);

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value, 10);
    setVolume(newVolume);
    soundManager.setVolume(newVolume);
    if (newVolume > 0) soundManager.playTick();
  };

  const handleToggleMute = () => {
    const newMuted = soundManager.toggleMute();
    setMuted(newMuted);
    if (!newMuted) soundManager.playTick();
  };

  const handleToggleVoiceover = () => {
    const newEnabled = voiceoverManager.toggleEnabled();
    setVoiceoverEnabled(newEnabled);
    if (newEnabled && isFirefoxBrowser() && !warningDisabled)
      setShowFirefoxWarning(true);
    if (newEnabled)
      voiceoverManager.speak(
        voiceoverEnabledText(state.language),
        state.language,
      );
  };

  const handleDisableFirefoxWarning = () => {
    localStorage.setItem(VOICEOVER_WARNING_DISABLED_KEY, "true");
    setWarningDisabled(true);
    setShowFirefoxWarning(false);
  };

  return (
    <div className="space-y-3">
      <VoiceoverWarning
        show={showFirefoxWarning}
        language={state.language}
        onDisable={handleDisableFirefoxWarning}
        disableLabel={t(($) => $["voiceover_disable_notifications"])}
      />

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => dispatch({ type: "TOGGLE_LANGUAGE" })}
          data-testid="settings-language-toggle"
          className="rounded-md border border-border bg-secondary px-3 py-2 text-xs font-semibold hover:bg-secondary/80"
          aria-label={state.language.toUpperCase()}
        >
          {state.language.toUpperCase()}
        </button>
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          data-testid="settings-theme-toggle"
          className="rounded-md border border-border bg-secondary px-3 py-2 text-xs font-semibold hover:bg-secondary/80"
          aria-label={themeAriaLabel}
        >
          {themeLabel}
        </button>
      </div>

      <SoundControls
        muted={muted}
        volume={volume}
        volumeIcon={volumeIcon}
        voiceoverClass={voiceoverClass}
        voiceoverIcon={voiceoverIcon}
        voiceoverOnOff={voiceoverOnOff}
        voiceoverLabel={voiceoverLabel}
        onToggleMute={handleToggleMute}
        onVolumeChange={handleVolumeChange}
        onToggleVoiceover={handleToggleVoiceover}
        t={t}
      />

      {state.phase !== "setup" && (
        <DevToolsControls state={state} dispatch={dispatch} t={t} />
      )}
    </div>
  );
}
