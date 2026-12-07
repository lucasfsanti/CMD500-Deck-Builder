import type { SaveError } from "../../deckbuilder/use-deck";
import type { FlaggedLine } from "../../lib/ligamagic/editor-form";
import type { SaveListField } from "../../lib/ligamagic/save-handoff";

const LIST_LABELS: Record<SaveListField, string> = {
  commander: "Comandante",
  partner: "Comandante Parceiro",
  main: "Main Deck",
  side: "Sideboard",
  maybe: "Maybeboard",
};

const UNAVAILABLE_TEXT = {
  "no-editor":
    "Não consegui abrir o editor do LigaMagic em segundo plano. Ele pode estar pedindo uma verificação ou um novo login. Nada foi enviado.",
  "unexpected-page":
    "O LigaMagic respondeu com outra página, talvez uma verificação ou um novo login. O deck não foi salvo em segundo plano.",
  "no-answer":
    "O LigaMagic não respondeu a tempo. O deck pode ter sido salvo ou não: recarregue a página para conferir antes de salvar de novo.",
} as const;

export interface SaveErrorPanelProps {
  error: SaveError;
  onOpenEditor: () => void;
  onDismiss: () => void;
}

/**
 * A save that didn't go through (save-without-leaving-deck Decision 4):
 * LigaMagic's own message and the lines it flagged, or why the save couldn't
 * run in the background. The edits stay unsaved.
 */
export function SaveErrorPanel({ error, onOpenEditor, onDismiss }: SaveErrorPanelProps) {
  const rejected = error.kind === "rejected" ? error.errors : undefined;
  const message = rejected?.message;
  const lines = rejected?.lines ?? [];
  return (
    <section className="lmde-save-error" role="alert" aria-labelledby="lmde-save-error-title">
      <div className="lmde-save-error__body">
        <h2 id="lmde-save-error-title" className="lmde-save-error__title">
          {rejected ? "O LigaMagic não salvou o deck" : "O deck não foi salvo"}
        </h2>
        {message && (
          <div className="lmde-save-error__message">
            {message.title && <strong>{message.title}: </strong>}
            {message.lines.map((line, i) => (
              <span key={i} className="lmde-save-error__line">
                {line}
              </span>
            ))}
          </div>
        )}
        {lines.length > 0 && <FlaggedLines lines={lines} />}
        {rejected && !message && lines.length === 0 && (
          <p className="lmde-save-error__message">O LigaMagic não aceitou o deck e não informou o motivo.</p>
        )}
        {error.kind === "unavailable" && <p className="lmde-save-error__message">{UNAVAILABLE_TEXT[error.reason]}</p>}
        <p className="lmde-save-error__hint">Suas alterações continuam aqui, não salvas.</p>
      </div>
      <div className="lmde-save-error__actions">
        <button
          type="button"
          className="lmde-save-error__open"
          title="Abre o editor do LigaMagic nesta aba, preenchido com este deck, e salva por lá"
          onClick={onOpenEditor}
        >
          Abrir no editor do LigaMagic
        </button>
        <button type="button" className="lmde-save-error__close" onClick={onDismiss}>
          Fechar
        </button>
      </div>
    </section>
  );
}

function FlaggedLines({ lines }: { lines: FlaggedLine[] }) {
  return (
    <div className="lmde-save-error__flagged">
      <span>Linhas que o LigaMagic não reconheceu:</span>
      <ul>
        {lines.map((line) => (
          <li key={`${line.list}-${line.index}`}>
            <span className="lmde-save-error__zone">{LIST_LABELS[line.list]}</span> {line.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
