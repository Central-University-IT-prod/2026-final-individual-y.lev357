export function appendWithSpace(current: string, chunk: string): string {
  const normalizedCurrent = current.trim();
  const normalizedChunk = chunk.trim();

  if (!normalizedChunk) return normalizedCurrent;
  if (!normalizedCurrent) return normalizedChunk;

  return `${normalizedCurrent} ${normalizedChunk}`;
}
