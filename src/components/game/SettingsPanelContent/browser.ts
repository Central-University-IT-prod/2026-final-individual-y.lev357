export const VOICEOVER_WARNING_DISABLED_KEY =
  "quiz-show-voiceover-warning-disabled";

export function isFirefoxBrowser(): boolean {
  return /firefox/i.test(navigator.userAgent);
}
