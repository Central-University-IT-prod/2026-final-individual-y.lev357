import type { TranslationFn } from "./types";

export function voiceoverEnabledText(language: "en" | "ru"): string {
  return language === "ru" ? "Озвучка включена" : "Voiceover enabled";
}

export function firefoxWarningText(language: "en" | "ru"): string {
  return language === "ru"
    ? "Firefox имеет ограниченную поддержку озвучки. Для лучшего опыта используйте Chrome или Edge."
    : "Firefox has limited voiceover support. For best experience, use Chrome or Edge.";
}

export function getVolumeIcon(muted: boolean, volume: number): string {
  if (muted) return "🔇";
  if (volume > 50) return "🔊";
  if (volume > 0) return "🔉";
  return "🔈";
}

export function getThemeName(
  mounted: boolean,
  theme: string | undefined,
  t: TranslationFn,
): string {
  if (!mounted) return t(($) => $["theme"]);
  return `${t(($) => $["theme"])}: ${theme === "light" ? t(($) => $["theme_light"]) : t(($) => $["theme_dark"])}`;
}

export function getThemeAriaLabel(
  mounted: boolean,
  theme: string | undefined,
  t: TranslationFn,
): string | undefined {
  if (!mounted) return undefined;
  return `${t(($) => $["toggle_theme"])}: ${theme === "light" ? t(($) => $["theme_light"]) : t(($) => $["theme_dark"])}`;
}

export function getVoiceoverStatusLabel(
  voiceoverEnabled: boolean,
  t: TranslationFn,
): string {
  return voiceoverEnabled
    ? t(($) => $["voiceover_enabled"])
    : t(($) => $["voiceover_disabled"]);
}

export function getVoiceoverButtonClass(voiceoverEnabled: boolean): string {
  return voiceoverEnabled
    ? "bg-primary/20 text-primary hover:bg-primary/30"
    : "bg-secondary text-secondary-foreground hover:bg-secondary/80";
}
