import { useEffect, useState } from "react";

/** How long the button stays green after a save. */
export const SAVED_FLASH_MS = 3000;

export interface SaveButtonProps {
  saving: boolean;
  /**
   * Set when a save has just finished (the deck's save notice): the button
   * turns green with a check for a few seconds, and screen readers hear it.
   */
  savedMessage: string | undefined;
  /** The button's tooltip, saying where the deck is saved. */
  title: string;
  onSave(): void;
}

function FloppyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path
        d="M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5.5 2v4h6V2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="5" y="10" width="8" height="6" rx="0.5" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3.5 9.5 7.5 13.5 14.5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * "Salvar" as a floppy-disk icon, in the deck bar. It always saves, with or
 * without changes. While saving it spins and waits; once saved it turns
 * green with a check for a few seconds, which is the save's whole feedback.
 */
export function SaveButton({ saving, savedMessage, title, onSave }: SaveButtonProps) {
  const saved = savedMessage !== undefined;
  const [flash, setFlash] = useState(saved);
  useEffect(() => {
    if (!saved) {
      setFlash(false);
      return;
    }
    setFlash(true);
    const timer = setTimeout(() => setFlash(false), SAVED_FLASH_MS);
    return () => clearTimeout(timer);
  }, [saved]);

  const state = saving ? "saving" : flash ? "saved" : "idle";
  const label = state === "saving" ? "Salvando…" : state === "saved" ? "Salvo" : "Salvar";
  return (
    <>
      <button
        type="button"
        className={`lmde-tab__save lmde-tab__save--${state}`}
        disabled={saving}
        aria-label={label}
        title={state === "idle" ? title : label}
        onClick={onSave}
      >
        {state === "saving" ? (
          <span className="lmde-tab__save-spinner" aria-hidden="true" />
        ) : state === "saved" ? (
          <CheckIcon />
        ) : (
          <FloppyIcon />
        )}
      </button>
      <span className="lmde-visually-hidden" role="status">
        {state === "saved" ? savedMessage : ""}
      </span>
    </>
  );
}
