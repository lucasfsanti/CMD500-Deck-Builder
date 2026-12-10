export interface ShowOriginalButtonProps {
  onClick: () => void;
}

/**
 * "Ver página original": a round "✕" fixed to the viewport's bottom-right,
 * the spot where the page's "Deckbuilder Enhancer" button sits, so the two
 * act as one toggle. On hover or focus it widens to show its label.
 */
export function ShowOriginalButton({ onClick }: ShowOriginalButtonProps) {
  return (
    <button
      type="button"
      className="lmde-floating-action"
      aria-label="Ver página original"
      title="Ver página original"
      onClick={onClick}
    >
      <span className="lmde-floating-action__label" aria-hidden="true">
        Ver página original
      </span>
      <span className="lmde-floating-action__icon" aria-hidden="true">
        ✕
      </span>
    </button>
  );
}
