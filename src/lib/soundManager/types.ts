export interface SoundSettings {
  volume: number;
  muted: boolean;
}

export interface WindowWithWebkitAudioContext extends Window {
  webkitAudioContext?: typeof AudioContext;
}
