export const OPEN_BUTTON_HOST_ID = "commander-500-open-button";

export interface OpenButton {
  readonly host: HTMLElement;
  readonly button: HTMLButtonElement;
  show(): void;
  hide(): void;
  destroy(): void;
}

// LigaMagic's palette (ligamagic-visual-identity): white on the darker
// orange (#c74600, 4.88:1), matching "Ver página original" inside the
// deckbuilder, which sits in this same bottom-right spot. Values are inlined
// because this shadow root doesn't load panel.css. Open Sans comes from the
// page's own @font-face.
const OPEN_BUTTON_CSS = `
:host { all: initial; }
button {
  font: 600 14px/1 "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #ffffff;
  background: #c74600;
  border: 1px solid #c74600;
  border-radius: 999px;
  padding: 10px 16px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}
button:hover { background: #b84100; border-color: #b84100; }
button:focus-visible { outline: none; box-shadow: 0 0 0 0.2rem rgba(255, 90, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.25); }
`;

/**
 * The floating "Deckbuilder Enhancer" button shown over LigaMagic's own page while
 * the deckbuilder is hidden (in-page-deckbuilder spec). It lives in its own
 * small shadow root, so LigaMagic's styles can't restyle it.
 */
export function createOpenButton(onClick: () => void, doc: Document = document): OpenButton {
  const host = doc.createElement("div");
  host.id = OPEN_BUTTON_HOST_ID;
  host.style.cssText = "position: fixed; right: 20px; bottom: 20px; z-index: 2147483647; display: none;";
  const shadowRoot = host.attachShadow({ mode: "open" });
  const style = doc.createElement("style");
  style.textContent = OPEN_BUTTON_CSS;
  const button = doc.createElement("button");
  button.type = "button";
  button.textContent = "Deckbuilder Enhancer";
  button.addEventListener("click", onClick);
  shadowRoot.append(style, button);
  doc.documentElement.appendChild(host);

  return {
    host,
    button,
    show: () => {
      host.style.display = "block";
    },
    hide: () => {
      host.style.display = "none";
    },
    destroy: () => host.remove(),
  };
}
