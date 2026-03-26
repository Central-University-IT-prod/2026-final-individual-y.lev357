import type { Question } from "@/lib/packageStorage";

interface Props {
  media: Question["media"];
  show: boolean;
  label: string;
  onChange: (captionsSrc: string | undefined) => void;
}

export function MediaCaptionsInput({ media, show, label, onChange }: Props) {
  if (!show || !media) return null;

  const hasCaptions = media.captionsSrc !== undefined;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-xs">
        <input
          id="captions-toggle"
          type="checkbox"
          checked={hasCaptions}
          onChange={(e) => onChange(e.target.checked ? "" : undefined)}
          className="accent-primary"
        />
        <label htmlFor="captions-toggle" className="cursor-pointer select-none">
          {label}
        </label>
      </div>
      {hasCaptions && (
        <input
          type="url"
          value={media.captionsSrc ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/captions.vtt"
          className="w-full px-2 py-1 rounded bg-background border border-input text-xs"
        />
      )}
    </div>
  );
}
