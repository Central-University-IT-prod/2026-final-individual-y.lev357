import type { SoundSettings } from "./types";
import { loadSettings, saveSettings } from "./storage";
import { initAudioContext } from "./audioContext";
import * as sfx from "./sfx";

export class SoundManager {
  private context: AudioContext | null = null;
  private settings: SoundSettings;
  private masterGain: GainNode | null = null;

  constructor() {
    this.settings = loadSettings();
    const audio = initAudioContext();
    this.context = audio.context;
    this.masterGain = audio.masterGain;
    this.updateVolume();
  }

  private updateVolume(): void {
    if (this.masterGain) {
      const volume = this.settings.muted ? 0 : this.settings.volume / 100;
      this.masterGain.gain.value = volume;
    }
  }

  setVolume(volume: number): void {
    this.settings.volume = Math.max(0, Math.min(100, volume));
    this.updateVolume();
    saveSettings(this.settings);
  }

  getVolume(): number {
    return this.settings.volume;
  }

  setMuted(muted: boolean): void {
    this.settings.muted = muted;
    this.updateVolume();
    saveSettings(this.settings);
  }

  isMuted(): boolean {
    return this.settings.muted;
  }

  toggleMute(): boolean {
    this.setMuted(!this.settings.muted);
    return this.settings.muted;
  }

  private play(
    effect: (context: AudioContext, masterGain: GainNode) => void,
    name: string,
  ) {
    if (!this.context || !this.masterGain) return;
    try {
      effect(this.context, this.masterGain);
    } catch (e) {
      console.error(`Failed to play ${name} sound:`, e);
    }
  }

  playCorrect(): void {
    this.play(sfx.playCorrect, "correct");
  }
  playIncorrect(): void {
    this.play(sfx.playIncorrect, "incorrect");
  }
  playTick(): void {
    this.play(sfx.playTick, "tick");
  }
  playTimerExpired(): void {
    this.play(sfx.playTimerExpired, "timer expired");
  }
  playSelect(): void {
    this.play(sfx.playSelect, "select");
  }
  playCatInBag(): void {
    this.play(sfx.playCatInBag, "cat in bag");
  }
  playAuctionBid(): void {
    this.play(sfx.playAuctionBid, "auction bid");
  }
  playFanfare(): void {
    this.play(sfx.playFanfare, "fanfare");
  }
  playGameStart(): void {
    this.play(sfx.playGameStart, "game start");
  }
  playRoundComplete(): void {
    this.play(sfx.playRoundComplete, "round complete");
  }
}
