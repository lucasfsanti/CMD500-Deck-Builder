import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ZONES, isCommanderZone, type DeckCard, type Zone } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { ZONE_LABELS } from "./ZoneSection";
import { MAX_QUANTITY, MIN_QUANTITY } from "./QuantityField";

export interface CardContextMenuProps {
  card: DeckCard;
  /** Viewport coordinates the menu opens at (the right-click point). */
  x: number;
  y: number;
  nameLanguage?: NameLanguage;
  onMove: (cardId: string, toZone: Zone) => void;
  onRemove: (cardId: string) => void;
  /** Omitted: no "Aumentar/Diminuir quantidade" items. */
  onQuantityChange?: (cardId: string, quantity: number) => void;
  /** Copies text to the clipboard; defaults to the browser's clipboard. */
  copyText?: (text: string) => void;
  /** Opens a page in a new tab; defaults to window.open. */
  openPage?: (url: string) => void;
  onClose: () => void;
}

/** The card's own page on LigaMagic, as the deck page links it. */
export function ligaMagicCardUrl(card: Pick<DeckCard, "name">): string {
  return `https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(card.name).replace(/%20/g, "+")}`;
}

/** Scryfall's exact-name search, which lands on the card's page. */
export function scryfallCardUrl(card: Pick<DeckCard, "name">): string {
  return `https://scryfall.com/search?q=${encodeURIComponent(`!"${card.name}"`)}`;
}

function defaultCopyText(text: string) {
  void navigator.clipboard?.writeText(text);
}

function defaultOpenPage(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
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
      title="Ações da carta"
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
 * Right-click menu on a card: quantity up and down (not for the commander
 * slots, which hold one card), "Mover para <zona>" for every other zone,
 * copy the name, open the card on LigaMagic or Scryfall, and "Excluir".
 * Keyboard: arrows move between items, Enter/Space activates, Escape or Tab
 * closes; a click outside, a scroll or losing window focus also closes it.
 */
export function CardContextMenu({
  card,
  x,
  y,
  nameLanguage = "en",
  onMove,
  onRemove,
  onQuantityChange,
  copyText = defaultCopyText,
  openPage = defaultOpenPage,
  onClose,
}: CardContextMenuProps) {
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
    menuRef.current?.querySelector<HTMLButtonElement>("[role='menuitem']:not(:disabled)")?.focus();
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
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>("[role='menuitem']:not(:disabled)") ?? []);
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
  const quantityItems = onQuantityChange !== undefined && !isCommanderZone(card.zone);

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
      {quantityItems && (
        <>
          <MenuItem onClick={() => choose(() => onQuantityChange!(card.id, card.quantity + 1))} disabled={card.quantity >= MAX_QUANTITY}>
            Aumentar quantidade
          </MenuItem>
          <MenuItem onClick={() => choose(() => onQuantityChange!(card.id, card.quantity - 1))} disabled={card.quantity <= MIN_QUANTITY}>
            Diminuir quantidade
          </MenuItem>
          <Separator />
        </>
      )}
      {targets.map((zone) => (
        <MenuItem key={zone} onClick={() => choose(() => onMove(card.id, zone))}>
          Mover para {ZONE_LABELS[zone]}
        </MenuItem>
      ))}
      <Separator />
      <MenuItem onClick={() => choose(() => copyText(name))}>Copiar nome</MenuItem>
      <MenuItem onClick={() => choose(() => openPage(ligaMagicCardUrl(card)))}>Ver na LigaMagic</MenuItem>
      <MenuItem onClick={() => choose(() => openPage(scryfallCardUrl(card)))}>Ver no Scryfall</MenuItem>
      <Separator />
      <MenuItem danger onClick={() => choose(() => onRemove(card.id))}>
        Excluir
      </MenuItem>
    </div>
  );
}

function MenuItem({ children, onClick, disabled, danger }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={`c500-context-menu__item${danger ? " c500-context-menu__item--danger" : ""}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Separator() {
  return <div className="c500-context-menu__separator" role="separator" />;
}
