import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ZONES, type DeckCard, type Zone } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { ZONE_LABELS } from "./ZoneSection";

export interface CardContextMenuProps {
  card: DeckCard;
  /** Viewport coordinates the menu opens at (the right-click point). */
  x: number;
  y: number;
  nameLanguage?: NameLanguage;
  onMove: (cardId: string, toZone: Zone) => void;
  /**
   * Omitted for the primary Comandante, which has no removal (deck-organizer
   * "Explicit card removal"): it is replaced by moving it out instead.
   */
  onRemove?: (cardId: string) => void;
  onClose: () => void;
}

const VIEWPORT_MARGIN = 8;

/** Opens a card's context menu at a viewport point. */
export type CardContextMenuHandler = (card: DeckCard, x: number, y: number) => void;

/**
 * The "⋮" button on every card row and tile: opens the same menu as a
 * right-click, just below the button. It stops pointerdown so pressing it
 * never starts a drag.
 */
export function CardMenuButton({ name, className, onOpen }: { name: string; className: string; onOpen: (x: number, y: number) => void }) {
  return (
    <button
      type="button"
      className={className}
      aria-label={`Ações para ${name}`}
      aria-haspopup="menu"
      title="Mover ou excluir"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        const rect = e.currentTarget.getBoundingClientRect();
        onOpen(rect.left, rect.bottom + 4);
      }}
    >
      ⋮
    </button>
  );
}

/**
 * Where to open the menu for a contextmenu event. The keyboard (Menu key,
 * Shift+F10) fires it with no pointer position, so it then opens at the
 * card itself.
 */
export function contextMenuPoint(event: React.MouseEvent<HTMLElement>): { x: number; y: number } {
  if (event.clientX !== 0 || event.clientY !== 0) return { x: event.clientX, y: event.clientY };
  const rect = event.currentTarget.getBoundingClientRect();
  return { x: rect.left + 16, y: rect.top + rect.height / 2 };
}

/**
 * Right-click menu on a card: "Mover para <zona>" for every other zone, plus
 * "Excluir" where removal is allowed. Keyboard: arrows move between
 * items, Enter/Space activates, Escape or Tab closes; a click outside, a
 * scroll or losing window focus also closes it.
 */
export function CardContextMenu({ card, x, y, nameLanguage = "en", onMove, onRemove, onClose }: CardContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ left: x, top: y });
  const targets = ZONES.filter((zone) => zone !== card.zone);

  // Keep the menu inside the viewport when opened near the right or bottom edge.
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const rect = menu.getBoundingClientRect();
    const maxLeft = window.innerWidth - rect.width - VIEWPORT_MARGIN;
    const maxTop = window.innerHeight - rect.height - VIEWPORT_MARGIN;
    setPosition({
      left: Math.max(VIEWPORT_MARGIN, Math.min(x, maxLeft)),
      top: Math.max(VIEWPORT_MARGIN, Math.min(y, maxTop)),
    });
  }, [x, y]);

  useEffect(() => {
    menuRef.current?.querySelector<HTMLButtonElement>("[role='menuitem']")?.focus();
  }, []);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const menu = menuRef.current;
      if (menu && event.composedPath().includes(menu)) return;
      onClose();
    }
    // Capture phase, so a click outside closes it even where the target stops propagation.
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onClose, true);
    window.addEventListener("resize", onClose);
    window.addEventListener("blur", onClose);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onClose, true);
      window.removeEventListener("resize", onClose);
      window.removeEventListener("blur", onClose);
    };
  }, [onClose]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>("[role='menuitem']") ?? []);
    const current = items.indexOf(event.target as HTMLButtonElement);
    if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(current + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(current - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  function choose(action: () => void) {
    action();
    onClose();
  }

  const name = displayName(card, nameLanguage);

  return (
    <div
      ref={menuRef}
      className="c500-context-menu"
      role="menu"
      aria-label={`Ações para ${name}`}
      style={{ left: position.left, top: position.top }}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="c500-context-menu__title" aria-hidden="true">
        {name}
      </div>
      {targets.map((zone) => (
        <button
          key={zone}
          type="button"
          role="menuitem"
          className="c500-context-menu__item"
          onClick={() => choose(() => onMove(card.id, zone))}
        >
          Mover para {ZONE_LABELS[zone]}
        </button>
      ))}
      {onRemove && (
        <>
          <div className="c500-context-menu__separator" role="separator" />
          <button
            type="button"
            role="menuitem"
            className="c500-context-menu__item c500-context-menu__item--danger"
            onClick={() => choose(() => onRemove(card.id))}
          >
            Excluir
          </button>
        </>
      )}
    </div>
  );
}
