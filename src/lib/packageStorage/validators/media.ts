import type { ValidationError, JsonRecord } from "../types";

const VIDEO_URL_PATTERN = /\.(mp4|webm|ogg)([?#].*)?$/i;
const CAPTIONS_URL_PATTERN = /\.vtt([?#].*)?$/i;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function isValidMediaType(type: unknown): type is "image" | "video" {
  return type === "image" || type === "video";
}

function normalizeMediaSrc(src: unknown): string | null {
  if (typeof src !== "string") return null;
  const trimmed = src.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isInvalidVideoUrl(type: unknown, src: string | null): boolean {
  return (
    type === "video" && typeof src === "string" && !VIDEO_URL_PATTERN.test(src)
  );
}

function normalizeCaptionsSrc(captionsSrc: unknown): string | null {
  if (typeof captionsSrc !== "string") return null;
  const trimmed = captionsSrc.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function validateVideoCaptions(
  media: JsonRecord,
  field: string,
  errors: ValidationError[],
): void {
  const captionsSrc = normalizeCaptionsSrc(media.captionsSrc);

  if (!captionsSrc) {
    errors.push({
      field: `${field}.captionsSrc`,
      message: "Video captions URL is required",
    });
    return;
  }

  if (!isValidHttpUrl(captionsSrc)) {
    errors.push({
      field: `${field}.captionsSrc`,
      message: "Video captions URL must be a valid http(s) URL",
    });
    return;
  }

  if (!CAPTIONS_URL_PATTERN.test(captionsSrc)) {
    errors.push({
      field: `${field}.captionsSrc`,
      message: "Video captions URL must end with .vtt",
    });
  }
}

export function validateMedia(
  media: unknown,
  field: string,
  errors: ValidationError[],
): void {
  if (!isRecord(media)) {
    errors.push({ field, message: "Media must be an object" });
    return;
  }

  if (!isValidMediaType(media.type)) {
    errors.push({
      field: `${field}.type`,
      message: "Media type must be image or video",
    });
  }

  const normalizedSrc = normalizeMediaSrc(media.src);
  if (!normalizedSrc) {
    errors.push({
      field: `${field}.src`,
      message: "Media source URL is required",
    });
  } else if (!isValidHttpUrl(normalizedSrc)) {
    errors.push({
      field: `${field}.src`,
      message: "Media source must be a valid http(s) URL",
    });
  }

  if (isInvalidVideoUrl(media.type, normalizedSrc)) {
    errors.push({
      field: `${field}.src`,
      message: "Video URL must end with .mp4, .webm, or .ogg",
    });
  }

  if (media.type === "video") validateVideoCaptions(media, field, errors);

  if (media.alt !== undefined && typeof media.alt !== "string") {
    errors.push({
      field: `${field}.alt`,
      message: "Image alt text must be a string",
    });
  }
}
