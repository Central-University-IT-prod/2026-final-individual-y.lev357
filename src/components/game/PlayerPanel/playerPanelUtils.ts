import type { KeyboardEvent } from "react";
import type { InteractiveHandlers } from "./types";

export function getPlayerBorderClass(
  isActive: boolean,
  isSelector: boolean,
  colorClass: string,
): string {
  if (isActive) return `${colorClass}-border glow-gold-strong`;
  if (isSelector) return `${colorClass}-border animate-pulse-gold`;
  return `${colorClass}-border`;
}

export function getClickableHandlers(
  isClickable: boolean,
  index: number,
  onPlayerClick?: (idx: number) => void,
): InteractiveHandlers {
  if (!isClickable || !onPlayerClick) {
    return {
      onClick: undefined,
      onKeyDown: undefined,
      role: undefined,
      tabIndex: undefined,
    };
  }

  return {
    onClick: () => onPlayerClick(index),
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onPlayerClick(index);
      }
    },
    role: "button",
    tabIndex: 0,
  };
}
