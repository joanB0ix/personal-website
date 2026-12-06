"use client";

import { useEffect } from "react";

function isPointerOutsideElement(
  event: PointerEvent,
  element: HTMLElement
): boolean {
  const rect = element.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

/**
 * Progressive-enhancement light-dismiss fallback for browsers (e.g. Safari)
 * that do not yet implement `<dialog closedby="any">`.
 */
export function useDialogLightDismiss(
  dialogRef: React.RefObject<HTMLDialogElement | null>
): void {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isPointerOutsideElement(event, dialog);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isPointerOutsideElement(event, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [dialogRef]);
}
