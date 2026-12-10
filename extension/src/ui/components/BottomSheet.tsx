import { useEffect, useId, useRef, type ReactNode } from "react";
import { useSwipeToClose } from "../use-swipe-to-close";

export interface BottomSheetProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Added to the sheet's own class, for its contents' styles. */
  className?: string;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE = "button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

/**
 * A sheet that rises from the bottom of a small screen (the card's sheet,
 * the deck's validation): a title, "✕", and a body that scrolls.
 *
 * A modal dialog, above LigaMagic's header too: Escape, the "✕", a tap
 * outside or pulling it down closes it; Tab stays inside it; focus goes back
 * where it was.
 */
export function BottomSheet({ title, subtitle, className, onClose, children }: BottomSheetProps) {
  const layerRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useSwipeToClose({ sheet: sheetRef, scroller: bodyRef, backdrop: backdropRef }, onClose);

  // A modal <dialog> opens in the browser's top layer, above everything on
  // the page: the deckbuilder's host is a stacking context kept below
  // LigaMagic's header (deckbuilder-host.ts), which would otherwise cover the
  // top of the sheet. Focus goes to the sheet, and back where it was on close.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    const layer = layerRef.current;
    if (layer && typeof layer.showModal === "function") {
      if (!layer.open) layer.showModal();
    } else {
      layer?.setAttribute("open", "");
    }
    closeRef.current?.focus();
    return () => previous?.focus();
  }, []);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = (event.currentTarget.getRootNode() as Document | ShadowRoot).activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <dialog
      ref={layerRef}
      className="lmde-sheet-layer"
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape: closed through React state, not by the browser.
        event.preventDefault();
        onClose();
      }}
    >
      <div
        ref={backdropRef}
        className="lmde-sheet-backdrop"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={sheetRef} className={`lmde-sheet${className ? ` ${className}` : ""}`} onKeyDown={onKeyDown}>
          <div className="lmde-sheet__handle" aria-hidden="true" />
          <div className="lmde-sheet__header">
            <div className="lmde-sheet__heading">
              <h2 id={titleId} className="lmde-sheet__title">
                {title}
              </h2>
              {subtitle && <p className="lmde-sheet__subtitle">{subtitle}</p>}
            </div>
            <button ref={closeRef} type="button" className="lmde-sheet__close" aria-label="Fechar" title="Fechar" onClick={onClose}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
            </button>
          </div>

          <div ref={bodyRef} className="lmde-sheet__body">
            {children}
          </div>
        </div>
      </div>
    </dialog>
  );
}
