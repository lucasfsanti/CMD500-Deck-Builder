import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { act } from "@testing-library/react";
import { createDeckbuilderHost } from "../content/deckbuilder-host";
import type { MountedDeckbuilder } from "../content/deckbuilder-contract";
import type { DeckbuilderRootProps } from "./DeckbuilderRoot";

const rendered: DeckbuilderRootProps[] = [];
vi.mock("./DeckbuilderRoot", () => ({
  DeckbuilderRoot: (props: DeckbuilderRootProps) => {
    rendered.push(props);
    return null;
  },
}));
vi.mock("../ui/panel.css", () => ({ default: "" }));

const { mount } = await import("./ui-entry");

function fixture(name: string, transform: (html: string) => string = (html) => html): Document {
  const html = readFileSync(path.join(process.cwd(), "test/fixtures", name), "utf8");
  return new DOMParser().parseFromString(transform(html), "text/html");
}

const withoutEditLink = (html: string) => html.replace(/<a[^>]*view=dks\/editar[^>]*>[\s\S]*?<\/a>/g, "");

let mounted: MountedDeckbuilder | undefined;
afterEach(() => {
  act(() => mounted?.unmount());
  mounted = undefined;
  rendered.length = 0;
  document.body.innerHTML = "";
});

function mountOn(pageUrl: string, pageDocument: Document) {
  const host = createDeckbuilderHost(document);
  act(() => {
    mounted = mount({
      host,
      pageUrl,
      pageDocument,
      captures: { subscribe: () => () => {}, latest: () => undefined },
      showOriginal: () => {},
    });
  });
  return rendered.at(-1);
}

describe("ui-entry: card search only on decks LigaMagic lets the user edit (card-search spec)", () => {
  it("enables it on the user's own deck page", () => {
    const props = mountOn("https://www.ligamagic.com.br/?view=dks/deck&id=99002", fixture("ligamagic-deck-own/deck.html"));
    expect(props?.canEdit).toBe(true);
  });

  it("disables it on another user's deck page", () => {
    const props = mountOn(
      "https://www.ligamagic.com.br/?view=dks/deck&id=99002",
      fixture("ligamagic-deck-own/deck.html", withoutEditLink),
    );
    expect(props?.canEdit).toBe(false);
  });

});
