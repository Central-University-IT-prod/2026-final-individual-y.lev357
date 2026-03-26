import { firefoxWarningText } from "./labels";

interface VoiceoverWarningProps {
  show: boolean;
  language: "en" | "ru";
  onDisable: () => void;
  disableLabel: string;
}

export function VoiceoverWarning({
  show,
  language,
  onDisable,
  disableLabel,
}: VoiceoverWarningProps) {
  if (!show) return null;
  return (
    <div className="rounded-md border border-amber-400/40 bg-amber-500/15 px-3 py-2">
      <p className="text-xs">⚠️ {firefoxWarningText(language)}</p>
      <button
        onClick={onDisable}
        className="mt-1 text-xs font-semibold underline underline-offset-2"
      >
        {disableLabel}
      </button>
    </div>
  );
}
