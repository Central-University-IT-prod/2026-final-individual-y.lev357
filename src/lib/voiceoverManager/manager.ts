import type { VoiceoverSettings } from "./types";
import { loadSettings, saveSettings } from "./storage";
import {
  detectLanguage,
  getVoiceForLanguage,
  initSpeechSynthesis,
} from "./speech";

export class VoiceoverManager {
  private settings: VoiceoverSettings;
  private synth: SpeechSynthesis | null = null;
  private activeUtterances: Set<SpeechSynthesisUtterance> = new Set();
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    this.settings = loadSettings();
    this.synth = initSpeechSynthesis();
  }

  setEnabled(enabled: boolean): void {
    this.settings.enabled = enabled;
    saveSettings(this.settings);
    if (!enabled) this.stop();
  }

  isEnabled(): boolean {
    return this.settings.enabled;
  }
  toggleEnabled(): boolean {
    this.setEnabled(!this.settings.enabled);
    return this.settings.enabled;
  }

  setRate(rate: number): void {
    this.settings.rate = Math.max(0.5, Math.min(2.0, rate));
    saveSettings(this.settings);
  }

  getRate(): number {
    return this.settings.rate;
  }

  speak(text: string, lang?: "en" | "ru"): void {
    if (!this.settings.enabled || !this.synth || !text) return;
    const cleanText = text.trim();
    if (!cleanText) return;

    console.log(
      `[Voiceover] Speaking: "${cleanText.substring(0, 50)}${cleanText.length > 50 ? "..." : ""}"`,
    );
    this.synth.cancel();
    if (this.synth.getVoices().length === 0) {
      this.synth.getVoices();
    }

    const delay = this.synth.speaking ? 150 : 50;
    setTimeout(() => {
      if (!this.synth) return;
      try {
        const utterance = new SpeechSynthesisUtterance(cleanText);
        const detectedLang = lang || detectLanguage(cleanText);
        const voice = getVoiceForLanguage(this.synth, detectedLang);
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang;
        } else {
          console.warn("[Voiceover] No voice found, using browser default");
        }

        utterance.rate = this.settings.rate;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        let keepAliveInterval: ReturnType<typeof window.setInterval> | null =
          null;
        utterance.onstart = () => {
          keepAliveInterval = setInterval(() => {
            if (this.synth?.speaking) {
              this.synth.pause();
              this.synth.resume();
            } else if (keepAliveInterval !== null) {
              clearInterval(keepAliveInterval);
              keepAliveInterval = null;
            }
          }, 10000);
        };

        utterance.onerror = (event) => {
          if (keepAliveInterval !== null) clearInterval(keepAliveInterval);
          if (event.error !== "interrupted") {
            console.error("Speech synthesis error:", event);
          }
          this.activeUtterances.delete(utterance);
          if (this.currentUtterance === utterance) this.currentUtterance = null;
        };

        utterance.onend = () => {
          if (keepAliveInterval !== null) clearInterval(keepAliveInterval);
          this.activeUtterances.delete(utterance);
          if (this.currentUtterance === utterance) this.currentUtterance = null;
        };

        this.activeUtterances.add(utterance);
        this.currentUtterance = utterance;
        if (this.synth.paused) this.synth.resume();
        this.synth.speak(utterance);
      } catch (e) {
        console.error("Failed to speak text:", e);
      }
    }, delay);
  }

  stop(): void {
    if (this.synth && this.synth.speaking) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  isSpeaking(): boolean {
    return this.synth?.speaking || false;
  }

  getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    return this.synth.getVoices();
  }
}
