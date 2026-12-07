import { useEffect, useRef, useState } from "react";
import type { DeckMenuEntry } from "../../lib/ligamagic/deck-header";

export interface DeckMenuProps {
  /** Reads LigaMagic's own deck menu; called each time the menu opens. */
  readEntries: () => DeckMenuEntry[];
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <rect x="2" y="3" width="14" height="2" rx="1" fill="currentColor" />
      <rect x="2" y="8" width="14" height="2" rx="1" fill="currentColor" />
      <rect x="2" y="13" width="14" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}

/**
 * LigaMagic's deck menu ("Comprar Deck", "Copiar Deck", "Exportar ›"…),
 * shown in the deckbuilder's deck bar. Each entry activates the page's own
 * menu element, so it does exactly what it does on LigaMagic's page:
 * navigating, opening LigaMagic's dialogs, or changing the page.
 */
export function DeckMenu({ readEntries }: DeckMenuProps) {
  const [entries, setEntries] = useState<DeckMenuEntry[] | undefined>();
  const [openSub, setOpenSub] = useState<string | undefined>();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const open = entries !== undefined;

  function close(focusButton = false) {
    setEntries(undefined);
    setOpenSub(undefined);
    if (focusButton) buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLElement>("[role='menuitem']")?.focus();
    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (root && event.composedPath().includes(root)) return;
      close();
    }
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [open]);

  function activate(entry: DeckMenuEntry) {
    close();
    // A real click on LigaMagic's own element: its inline handler or link
    // runs in the page, within this click's user activation (new tabs open).
    entry.element?.click();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[role='menuitem']") ?? []);
    const current = items.indexOf(event.target as HTMLElement);
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(current + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(current - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Tab") {
      close();
    }
  }

  return (
    <div className="lmde-deck-menu" ref={rootRef} onKeyDown={open ? onKeyDown : undefined}>
      <button
        ref={buttonRef}
        type="button"
        className="lmde-deck-menu__button"
        aria-label="Menu do deck"
        title="Menu do deck"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? close() : setEntries(readEntries()))}
      >
        <MenuIcon />
      </button>
      {open && (
        <div className="lmde-deck-menu__list" role="menu" aria-label="Menu do deck">
          {entries.length === 0 && <div className="lmde-deck-menu__empty">Menu do deck indisponível nesta página.</div>}
          {entries.map((entry) =>
            entry.children ? (
              <div key={entry.label} className="lmde-deck-menu__group">
                <button
                  type="button"
                  role="menuitem"
                  aria-haspopup="menu"
                  aria-expanded={openSub === entry.label}
                  className="lmde-deck-menu__item lmde-deck-menu__item--sub"
                  onClick={() => setOpenSub((prev) => (prev === entry.label ? undefined : entry.label))}
                >
                  {entry.label}
                  <span className="lmde-deck-menu__arrow" aria-hidden="true">
                    {openSub === entry.label ? "▾" : "›"}
                  </span>
                </button>
                {openSub === entry.label && (
                  <div className="lmde-deck-menu__sub" role="menu" aria-label={entry.label}>
                    {entry.children.map((child) => (
                      <button
                        key={child.label}
                        type="button"
                        role="menuitem"
                        className="lmde-deck-menu__item"
                        onClick={() => activate(child)}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={entry.label}
                type="button"
                role="menuitem"
                className="lmde-deck-menu__item"
                onClick={() => activate(entry)}
              >
                {entry.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}
