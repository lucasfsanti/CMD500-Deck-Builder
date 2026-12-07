import { createContext, useContext } from "react";

/**
 * Whether the open deck's format is singleton (all-ligamagic-formats design
 * Decision 4). Card rows read it to decide whether a non-basic card gets a
 * quantity control. Defaults to singleton, so a component rendered outside a
 * provider keeps the Commander behavior.
 */
export const SingletonFormatContext = createContext(true);

export function useSingletonFormat(): boolean {
  return useContext(SingletonFormatContext);
}

const NO_FLAGGED_CARDS: ReadonlySet<string> = new Set();

/**
 * Cards whose lines LigaMagic marked invalid on the last save
 * (save-without-leaving-deck Decision 4). Card rows and tiles read it to show
 * the mark.
 */
export const FlaggedCardsContext = createContext<ReadonlySet<string>>(NO_FLAGGED_CARDS);

export function useIsFlaggedCard(cardId: string): boolean {
  return useContext(FlaggedCardsContext).has(cardId);
}
