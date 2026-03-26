import type { Question } from "@/lib/packageStorage";

const EMPTY_CAPTIONS_TRACK = "data:text/vtt;charset=utf-8,WEBVTT";

interface Props {
  media: Question["media"];
  mediaSrc: string;
  canPreview: boolean;
  previewAlt: string;
  previewLabel: string;
  removeLabel: string;
  onRemove: () => void;
}

export function MediaPreviewSection({
  media,
  mediaSrc,
  canPreview,
  previewAlt,
  previewLabel,
  removeLabel,
  onRemove,
}: Props) {
  if (!media) return null;

  return (
    <div className="space-y-2">
      {canPreview && (
        <>
          <p className="text-xs text-muted-foreground">{previewLabel}</p>
          {media.type === "video" ? (
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full max-h-60 rounded bg-black"
            >
              <source src={mediaSrc} />
              <track
                kind="captions"
                src={media.captionsSrc?.trim() || EMPTY_CAPTIONS_TRACK}
                srcLang="en"
                label="English captions"
                default
              />
            </video>
          ) : (
            <img
              src={mediaSrc}
              alt={previewAlt}
              className="w-full max-h-60 object-contain rounded bg-muted/40"
            />
          )}
        </>
      )}
      <button
        type="button"
        onClick={onRemove}
        className="text-xs bg-destructive/10 hover:bg-destructive/20 text-destructive px-2 py-1 rounded"
      >
        {removeLabel}
      </button>
    </div>
  );
}
