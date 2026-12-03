# Spec Delta

## REMOVED Requirements

### Requirement: Toolbar icon opens the full-tab view for the active LigaMagic deck
**Reason**: The deckbuilder no longer opens in a separate tab. It renders over the LigaMagic page itself.
**Migration**: See `in-page-deckbuilder`: "Extension needs no toolbar interaction". The deckbuilder appears on the deck page itself, and its controls are on the page.

### Requirement: Full-tab view replaces the in-page overlay
**Reason**: The deckbuilder now lives on the LigaMagic page itself, at full viewport size rather than as the old 320px overlay.
**Migration**: See `in-page-deckbuilder`: "Deckbuilder renders over a matching LigaMagic page".

### Requirement: Each full-tab view is scoped to its own source deck
**Reason**: There is no separate view tab to scope. Each LigaMagic page hosts its own deckbuilder.
**Migration**: See `in-page-deckbuilder`: "Each page's deckbuilder is scoped to that page's deck".

### Requirement: Full-tab view stays live-synced with its source page while both remain open
**Reason**: The deckbuilder and the capture run on the same page, so there is no cross-tab sync to maintain.
**Migration**: See `in-page-deckbuilder`: "LigaMagic's page keeps working underneath the deckbuilder".

### Requirement: Full-tab view degrades gracefully if its source tab closes
**Reason**: The deckbuilder can't outlive its source page anymore. Closing the page closes the deckbuilder too.
**Migration**: None. Users who want to keep a deck outside LigaMagic export it, as before.
