/**
 * The rules the deckbuilder applies for each format LigaMagic offers
 * (all-ligamagic-formats design Decision 1). The deck's format is read from
 * LigaMagic's deck page; this table is the only place that says what each
 * format checks.
 */

export type LegalitySource =
  /** Scryfall's per-card legality for this format key (e.g. "commander", "modern"). */
  | { kind: "scryfall"; key: string }
  /** The bundled Duel Commander 500 banlist (lib/banlist). */
  | { kind: "duel500-banlist" }
  /** No legality data for this format: legality is not checked. */
  | { kind: "none" };

export interface FormatRules {
  /** LigaMagic's format id (`filtro_formato`); undefined for a format this table does not know. */
  ligamagicId: string | undefined;
  /** The format's name, as LigaMagic shows it. */
  label: string;
  legality: LegalitySource;
  /** One copy of each non-basic card. */
  singleton: boolean;
  /**
   * Cards allowed in Main Deck plus Comandante Parceiro (the deck size minus
   * the primary commander). Set only for formats built around a commander.
   */
  cardCountCap?: number;
  /** Budget cap in BRL. Set only for budget formats. */
  budgetCap?: number;
}

const scryfall = (key: string): LegalitySource => ({ kind: "scryfall", key });
const NONE: LegalitySource = { kind: "none" };

function commander(id: string, label: string, legality: LegalitySource, cardCountCap: number, budgetCap?: number): FormatRules {
  return { ligamagicId: id, label, legality, singleton: true, cardCountCap, ...(budgetCap ? { budgetCap } : {}) };
}

function constructed(id: string, label: string, legality: LegalitySource = NONE, singleton = false): FormatRules {
  return { ligamagicId: id, label, legality, singleton };
}

/** Every format in LigaMagic's editor (`deck_formato`), by id. */
export const FORMAT_RULES: readonly FormatRules[] = [
  constructed("1", "Standard", scryfall("standard")),
  constructed("3", "Modern", scryfall("modern")),
  constructed("4", "Legacy", scryfall("legacy")),
  constructed("5", "Vintage", scryfall("vintage")),
  commander("6", "Brawl", scryfall("standardbrawl"), 59),
  constructed("7", "Block"),
  constructed("8", "Canadian Highlander", NONE, true),
  commander("9", "Commander", scryfall("commander"), 99),
  commander("10", "Duel Commander", scryfall("duel"), 99),
  constructed("11", "Extended"),
  constructed("12", "Frontier"),
  constructed("13", "Highlander", NONE, true),
  constructed("14", "Limited"),
  constructed("15", "Pauper", scryfall("pauper")),
  constructed("16", "Peasant"),
  constructed("17", "Silverblack"),
  constructed("18", "THG"),
  commander("19", "Tiny Leaders", NONE, 49),
  constructed("20", "Premodern", scryfall("premodern")),
  constructed("21", "Pioneer", scryfall("pioneer")),
  constructed("22", "Livre (Sem formato definido)"),
  constructed("23", "Historic", scryfall("historic")),
  constructed("24", "Conquest"),
  commander("25", "Brawl Historic", scryfall("brawl"), 99),
  commander("26", "Leviathan Commander", scryfall("commander"), 99),
  constructed("27", "Alchemy", scryfall("alchemy")),
  constructed("28", "Explorer"),
  commander("29", "Oathbreaker", scryfall("oathbreaker"), 59),
  commander("30", "Commander 250", scryfall("commander"), 99, 250),
  commander("31", "Duel Commander 500", { kind: "duel500-banlist" }, 99, 500),
  constructed("32", "Atemporal", scryfall("timeless")),
  constructed("33", "Sacola 50"),
  commander("34", "Commander 300", scryfall("commander"), 99, 300),
  commander("35", "Commander 500", scryfall("commander"), 99, 500),
  commander("36", "Competitive Brawl", NONE, 99),
  commander("37", "Commander 10", scryfall("commander"), 99, 10),
];

const BY_ID = new Map(FORMAT_RULES.map((rules) => [rules.ligamagicId, rules]));

const normalizeLabel = (label: string) => label.trim().toLowerCase().replace(/\s+/g, " ");
const BY_LABEL = new Map(FORMAT_RULES.map((rules) => [normalizeLabel(rules.label), rules]));
// Other names the page has been seen using.
BY_LABEL.set("commander 500 duel", BY_ID.get("31")!);
BY_LABEL.set("livre", BY_ID.get("22")!);

/** The rules for a LigaMagic format id, if this table knows it. */
export function formatById(id: string): FormatRules | undefined {
  return BY_ID.get(id);
}

/** The rules for a format name as LigaMagic shows it, if this table knows it. */
export function formatByLabel(label: string): FormatRules | undefined {
  return BY_LABEL.get(normalizeLabel(label));
}

/** A format this table does not know (or a deck with none): nothing is checked. */
export function unknownFormat(label: string): FormatRules {
  return { ligamagicId: undefined, label, legality: NONE, singleton: false };
}

/** Commander 500, the demo deck's format. */
export const COMMANDER_500 = BY_ID.get("35")!;
