import { VoiceoverManager } from "./manager";
import { ensureVoicesLoaded } from "./speech";

export const voiceoverManager = new VoiceoverManager();
ensureVoicesLoaded();
