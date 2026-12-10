import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { UpdateNotice } from "./UpdateNotice";
import { useAvailableUpdate } from "../use-available-update";
import type { UpdateClient } from "../../lib/messaging/client";

const update = {
  version: "0.2.0",
  url: "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/v0.2.0",
};

function Harness({ client }: { client: UpdateClient }) {
  const { update: found, dismiss } = useAvailableUpdate(client);
  return found ? <UpdateNotice update={found} onDismiss={dismiss} /> : <p>sem aviso</p>;
}

describe("UpdateNotice", () => {
  it("links to the release in a new tab", () => {
    render(<UpdateNotice update={update} onDismiss={() => {}} />);
    const link = screen.getByRole("link", { name: "Nova versão 0.2.0" });
    expect(link.getAttribute("href")).toBe(update.url);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("shows what the background found, and dismisses that version", async () => {
    const client = {
      checkForUpdate: vi.fn(async () => update),
      dismissUpdate: vi.fn(async () => {}),
    };
    render(<Harness client={client} />);
    expect(await screen.findByRole("link", { name: "Nova versão 0.2.0" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Dispensar o aviso da versão 0.2.0" }));

    expect(screen.getByText("sem aviso")).toBeTruthy();
    expect(client.dismissUpdate).toHaveBeenCalledWith("0.2.0");
  });

  it("shows nothing when there's no update or the check fails", async () => {
    const none = { checkForUpdate: vi.fn(async () => undefined), dismissUpdate: vi.fn(async () => {}) };
    const failing = {
      checkForUpdate: vi.fn(async () => {
        throw new Error("Could not establish connection");
      }),
      dismissUpdate: vi.fn(async () => {}),
    };
    for (const client of [none, failing]) {
      const { unmount } = render(<Harness client={client} />);
      await act(async () => {});
      expect(screen.queryByRole("link")).toBeNull();
      expect(client.checkForUpdate).toHaveBeenCalledTimes(1);
      unmount();
    }
  });
});
