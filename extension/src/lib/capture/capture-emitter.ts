import type { CaptureResult } from "./deck-page-parser";

export type CaptureListener = (result: CaptureResult) => void;

/** The read side of the capture emitter, handed to the deckbuilder UI. */
export interface CaptureSource {
  /**
   * Calls `listener` with every capture published from now on, and right away
   * with the latest one if a capture already happened. Returns an unsubscribe.
   */
  subscribe(listener: CaptureListener): () => void;
  latest(): CaptureResult | undefined;
}

export interface CaptureEmitter extends CaptureSource {
  publish(result: CaptureResult): void;
}

/**
 * In-memory hand-off from `watchPage` to the deckbuilder UI in the same
 * content-script world (design Decision 3). It replaces the cross-tab relay:
 * the UI chunk loads lazily, after the first capture, so the latest result is
 * replayed to late subscribers.
 */
export function createCaptureEmitter(): CaptureEmitter {
  let latest: CaptureResult | undefined;
  const listeners = new Set<CaptureListener>();

  return {
    publish(result) {
      latest = result;
      for (const listener of [...listeners]) listener(result);
    },
    subscribe(listener) {
      listeners.add(listener);
      if (latest !== undefined) listener(latest);
      return () => {
        listeners.delete(listener);
      };
    },
    latest: () => latest,
  };
}
