export const OPEN_COMMAND_PALETTE_EVENT = "site:open-command-palette";

export function requestOpenCommandPalette(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
}

export function subscribeOpenCommandPalette(handler: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handler);
  return () => {
    window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handler);
  };
}
