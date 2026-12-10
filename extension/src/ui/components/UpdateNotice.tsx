import type { AvailableUpdate } from "../../lib/updates/updates";

export interface UpdateNoticeProps {
  update: AvailableUpdate;
  onDismiss: () => void;
}

/**
 * "Nova versão 0.2.0" beside "Ver página original", for an install that doesn't update
 * itself: a link to the release, whose page has the new packages and how to
 * update, and a ✕ that stops showing it until the next version.
 */
export function UpdateNotice({ update, onDismiss }: UpdateNoticeProps) {
  return (
    <span className="lmde-update" role="status">
      <a
        className="lmde-update__link"
        href={update.url}
        target="_blank"
        rel="noopener noreferrer"
        title="Instalada pelo GitHub, sem a loja, a extensão não se atualiza sozinha. Veja como atualizar."
      >
        Nova versão {update.version}
      </a>
      <button
        type="button"
        className="lmde-update__dismiss"
        aria-label={`Dispensar o aviso da versão ${update.version}`}
        title="Dispensar"
        onClick={onDismiss}
      >
        ✕
      </button>
    </span>
  );
}
