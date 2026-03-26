export function getPlayerBorderClass(index: number): string {
  return `player-${Math.min(index + 1, 6)}-border`;
}

export function getPlayerColorClass(index: number): string {
  return `player-${Math.min(index + 1, 6)}-color`;
}
