import { createEnvelope, createOscillator } from "./audioContext";

function playSequence(
  context: AudioContext,
  masterGain: GainNode,
  notes: number[],
  oscType: OscillatorType,
  duration: number,
  step: number,
) {
  const now = context.currentTime;
  notes.forEach((freq, i) => {
    const osc = createOscillator(context, freq, oscType);
    const envelope = createEnvelope(context, duration);
    osc.connect(envelope);
    envelope.connect(masterGain);
    osc.start(now + i * step);
    osc.stop(now + i * step + duration);
  });
}

export function playCorrect(context: AudioContext, masterGain: GainNode): void {
  playSequence(
    context,
    masterGain,
    [523.25, 659.25, 783.99],
    "sine",
    0.15,
    0.1,
  );
}

export function playIncorrect(
  context: AudioContext,
  masterGain: GainNode,
): void {
  const osc = createOscillator(context, 200, "sawtooth");
  const envelope = createEnvelope(context, 0.3);
  const now = context.currentTime;
  osc.frequency.linearRampToValueAtTime(100, now + 0.3);
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.3);
}

export function playTick(context: AudioContext, masterGain: GainNode): void {
  const osc = createOscillator(context, 800, "square");
  const envelope = createEnvelope(context, 0.05, 0.001, 0.01);
  const now = context.currentTime;
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.05);
}

export function playTimerExpired(
  context: AudioContext,
  masterGain: GainNode,
): void {
  playSequence(context, masterGain, [880, 880, 880], "square", 0.15, 0.2);
}

export function playSelect(context: AudioContext, masterGain: GainNode): void {
  const osc = createOscillator(context, 600, "sine");
  const envelope = createEnvelope(context, 0.08, 0.005, 0.02);
  const now = context.currentTime;
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.08);
}

export function playCatInBag(
  context: AudioContext,
  masterGain: GainNode,
): void {
  const now = context.currentTime;
  const osc = createOscillator(context, 400, "sine");
  const envelope = createEnvelope(context, 0.4);
  osc.frequency.linearRampToValueAtTime(1200, now + 0.15);
  osc.frequency.linearRampToValueAtTime(600, now + 0.4);
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.4);
}

export function playAuctionBid(
  context: AudioContext,
  masterGain: GainNode,
): void {
  const osc = createOscillator(context, 150, "triangle");
  const envelope = createEnvelope(context, 0.1, 0.001, 0.05);
  const now = context.currentTime;
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playFanfare(context: AudioContext, masterGain: GainNode): void {
  playSequence(
    context,
    masterGain,
    [523.25, 659.25, 783.99, 1046.5],
    "triangle",
    0.4,
    0.15,
  );
}

export function playGameStart(
  context: AudioContext,
  masterGain: GainNode,
): void {
  const osc = createOscillator(context, 440, "sine");
  const envelope = createEnvelope(context, 0.5);
  const now = context.currentTime;
  osc.frequency.linearRampToValueAtTime(880, now + 0.3);
  osc.connect(envelope);
  envelope.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.5);
}

export function playRoundComplete(
  context: AudioContext,
  masterGain: GainNode,
): void {
  playSequence(context, masterGain, [659.25, 783.99], "sine", 0.3, 0.2);
}
