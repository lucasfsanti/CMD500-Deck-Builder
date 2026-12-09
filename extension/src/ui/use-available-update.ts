import { useCallback, useEffect, useState } from "react";
import { updateClient, type UpdateClient } from "../lib/messaging/client";
import type { AvailableUpdate } from "../lib/updates/updates";

/**
 * A newer release of the extension, when this install doesn't update itself
 * (loaded unpacked from GitHub; see lib/updates), and a way to dismiss it.
 * Anything going wrong (no extension runtime, offline) just means no notice.
 */
export function useAvailableUpdate(client: UpdateClient = updateClient): {
  update: AvailableUpdate | undefined;
  dismiss: () => void;
} {
  const [update, setUpdate] = useState<AvailableUpdate>();

  useEffect(() => {
    let live = true;
    client
      .checkForUpdate()
      .then((found) => {
        if (live) setUpdate(found);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [client]);

  const dismiss = useCallback(() => {
    if (!update) return;
    setUpdate(undefined);
    client.dismissUpdate(update.version).catch(() => undefined);
  }, [client, update]);

  return { update, dismiss };
}
