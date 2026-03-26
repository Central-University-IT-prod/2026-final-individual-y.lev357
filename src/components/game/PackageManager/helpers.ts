export function downloadJson(filename: string, json: string) {
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function resetFileInput(input: HTMLInputElement | null) {
  if (input) input.value = "";
}

export function canUseClipboard(): boolean {
  return Boolean(navigator.clipboard?.readText);
}

export function getRootClass(fullPage: boolean): string {
  return fullPage
    ? "min-h-full game-gradient p-4"
    : "fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4";
}

export function getPanelClass(fullPage: boolean): string {
  return fullPage
    ? "p-4 w-full h-[calc(100vh-7rem)] overflow-y-auto"
    : "bg-card border-2 border-primary/20 rounded-lg p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto";
}
