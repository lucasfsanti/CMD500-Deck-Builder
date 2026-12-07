# Spec Delta

## REMOVED Requirements

### Requirement: Theme toggle control
**Reason**: The deckbuilder has a single light theme matching LigaMagic's site, so there is nothing to toggle.
**Migration**: None. See `ui-visual-identity`.

### Requirement: Default theme follows OS preference
**Reason**: LigaMagic's site is light-only, and the deckbuilder now follows the site rather than the OS preference.
**Migration**: None. Users with a dark OS preference see the light theme, the same as the surrounding LigaMagic page.

### Requirement: Manual theme choice persists and overrides OS preference
**Reason**: There is no theme choice left to persist.
**Migration**: The previously stored theme preference is cleared and ignored.
