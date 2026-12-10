import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";

export interface Popover {
  open: boolean;
  setOpen(open: boolean | ((open: boolean) => boolean)): void;
  /** On the element holding the button and its panel. */
  rootRef: RefObject<HTMLDivElement>;
  buttonRef: RefObject<HTMLButtonElement>;
  panelId: string;
  /** On the root while open: Escape closes and gives focus back to the button. */
  onKeyDown(event: KeyboardEvent<HTMLDivElement>): void;
}

/**
 * A button and the panel it opens ("Filtros", "Exibição"): the panel closes
 * on Escape or a click outside the root. `onOpen` runs each time it opens,
 * to put focus in the panel.
 */
export function usePopover(onOpen?: () => void): Popover {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  useEffect(() => {
    if (!open) return;
    onOpenRef.current?.();
    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (root && event.composedPath().includes(root)) return;
      setOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [open]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return { open, setOpen, rootRef, buttonRef, panelId, onKeyDown };
}
