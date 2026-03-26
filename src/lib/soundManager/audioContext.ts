import type { WindowWithWebkitAudioContext } from "./types";

export function initAudioContext(): {
  context: AudioContext | null;
  masterGain: GainNode | null;
} {
  try {
    const audioWindow = window as WindowWithWebkitAudioContext;
    const AudioContextConstructor =
      window.AudioContext || audioWindow.webkitAudioContext;
    if (!AudioContextConstructor) {
      return { context: null, masterGain: null };
    }

    const context = new AudioContextConstructor();
    const masterGain = context.createGain();
    masterGain.connect(context.destination);
    return { context, masterGain };
  } catch (e) {
    console.error("Failed to initialize audio context:", e);
    return { context: null, masterGain: null };
  }
}

export function createOscillator(
  context: AudioContext,
  frequency: number,
  type: OscillatorType = "sine",
): OscillatorNode {
  const osc = context.createOscillator();
  osc.type = type;
  osc.frequency.value = frequency;
  return osc;
}

export function createEnvelope(
  context: AudioContext,
  duration: number,
  attack: number = 0.01,
  release: number = 0.1,
): GainNode {
  const envelope = context.createGain();
  const now = context.currentTime;
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(1, now + attack);
  envelope.gain.linearRampToValueAtTime(1, now + duration - release);
  envelope.gain.linearRampToValueAtTime(0, now + duration);
  return envelope;
}
