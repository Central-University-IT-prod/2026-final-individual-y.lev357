export function detectLanguage(text: string): "en" | "ru" {
  const hasCyrillic = /[\u0400-\u04FF]/.test(text);
  return hasCyrillic ? "ru" : "en";
}

export function getVoiceForLanguage(
  synth: SpeechSynthesis,
  lang: "en" | "ru",
): SpeechSynthesisVoice | null {
  const voices = synth.getVoices();
  if (voices.length === 0) {
    console.warn("Speech synthesis voices not loaded yet");
    return null;
  }

  const langPrefix = lang === "ru" ? "ru" : "en";
  let voice = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));

  if (!voice) {
    voice = voices.find((v) => v.lang.includes(langPrefix));
  }

  if (!voice && voices.length > 0) {
    voice = voices[0];
  }

  if (!voice) {
    console.warn(`No voice found for language: ${lang}`);
  }

  return voice || null;
}

export function initSpeechSynthesis(): SpeechSynthesis | null {
  if ("speechSynthesis" in window) {
    return window.speechSynthesis;
  }
  console.warn("Speech Synthesis API not supported in this browser");
  return null;
}

export function ensureVoicesLoaded() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      console.log(`[Voiceover] ${voices.length} voices loaded`);
    }
  };
}
