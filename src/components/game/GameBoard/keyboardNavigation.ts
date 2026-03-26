import type { MutableRefObject } from "react";

const REPEAT_NAVIGATION_INTERVAL_MS = 30;

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

export function canHandleRepeatedArrow(
  isRepeat: boolean,
  lastArrowMoveAtRef: MutableRefObject<number>,
): boolean {
  if (!isRepeat) {
    lastArrowMoveAtRef.current = Date.now();
    return true;
  }
  const now = Date.now();
  if (now - lastArrowMoveAtRef.current < REPEAT_NAVIGATION_INTERVAL_MS)
    return false;
  lastArrowMoveAtRef.current = now;
  return true;
}
