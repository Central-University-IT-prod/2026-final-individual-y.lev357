import type { MediaType } from "./types";

export function getEditorRootClass(fullPage: boolean): string {
  return fullPage
    ? "min-h-full game-gradient p-4"
    : "fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4";
}

export function getEditorPanelClass(fullPage: boolean): string {
  return fullPage
    ? "p-4 md:p-6 w-full flex flex-col"
    : "bg-card border-2 border-primary/20 rounded-lg p-4 md:p-6 max-w-5xl w-full max-h-[90vh] flex flex-col";
}

export function getTabButtonClass(isActive: boolean): string {
  return `shrink-0 px-4 py-2 rounded-t-md text-sm font-medium leading-5 border transition-colors ${
    isActive
      ? "bg-primary text-primary-foreground border-primary"
      : "bg-muted text-foreground border-border hover:bg-muted/80"
  }`;
}

export function getMediaUrlPlaceholder(type: MediaType): string {
  return type === "video"
    ? "https://example.com/video.mp4"
    : "https://example.com/photo.jpg";
}

export function getPreviewAltText(
  alt: string | undefined,
  questionText: string,
): string {
  const trimmed = alt?.trim();
  if (trimmed) return trimmed;
  if (questionText) return questionText;
  return "Question media";
}
