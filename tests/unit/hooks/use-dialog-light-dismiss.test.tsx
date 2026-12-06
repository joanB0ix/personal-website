import { useRef } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDialogLightDismiss } from "@/hooks/use-dialog-light-dismiss";

function TestDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialogLightDismiss(ref);
  return (
    <dialog ref={ref} open onClose={onClose}>
      <div>Inside</div>
    </dialog>
  );
}

describe("useDialogLightDismiss", () => {
  it("closes dialog on pointerdown + pointerup outside its bounding box when closedBy is unsupported", () => {
    const onClose = vi.fn();
    const { container } = render(<TestDialog onClose={onClose} />);
    const dialog = container.querySelector("dialog")!;

    vi.spyOn(dialog, "getBoundingClientRect").mockReturnValue({
      left: 100,
      right: 300,
      top: 100,
      bottom: 300,
      width: 200,
      height: 200,
      x: 100,
      y: 100,
      toJSON: () => ({}),
    });

    // Click inside does not close
    dialog.dispatchEvent(
      new MouseEvent("pointerdown", { clientX: 150, clientY: 150 })
    );
    dialog.dispatchEvent(
      new MouseEvent("pointerup", { clientX: 150, clientY: 150 })
    );
    expect(onClose).not.toHaveBeenCalled();

    // Drag starting inside and ending outside does not close
    dialog.dispatchEvent(
      new MouseEvent("pointerdown", { clientX: 150, clientY: 150 })
    );
    dialog.dispatchEvent(
      new MouseEvent("pointerup", { clientX: 10, clientY: 10 })
    );
    expect(onClose).not.toHaveBeenCalled();

    // Press and release outside closes dialog
    dialog.dispatchEvent(
      new MouseEvent("pointerdown", { clientX: 10, clientY: 10 })
    );
    dialog.dispatchEvent(
      new MouseEvent("pointerup", { clientX: 10, clientY: 10 })
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("no-ops when native closedBy is supported", () => {
    Object.defineProperty(HTMLDialogElement.prototype, "closedBy", {
      value: "any",
      configurable: true,
    });

    const onClose = vi.fn();
    const { container } = render(<TestDialog onClose={onClose} />);
    const dialog = container.querySelector("dialog")!;
    dialog.dispatchEvent(
      new MouseEvent("pointerdown", { clientX: 0, clientY: 0 })
    );
    dialog.dispatchEvent(
      new MouseEvent("pointerup", { clientX: 0, clientY: 0 })
    );
    expect(onClose).not.toHaveBeenCalled();

    delete (HTMLDialogElement.prototype as unknown as Record<string, unknown>)
      .closedBy;
  });
});
