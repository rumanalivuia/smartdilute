<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# utils — Utility Functions

## Purpose
Shared utility functions for localStorage persistence, formatting, and ID generation.

## Key Files

| File | Description |
|------|-------------|
| `storage.ts` | localStorage helpers, ID generation |

## Exports

| Function | Purpose |
|----------|---------|
| `loadState()` | Reads full AppState from `smartdilute-state` key |
| `saveState(state)` | Writes AppState to `smartdilute-state` key |
| `loadPresets()` | Reads presets from `smartdilute:presets:v1` key |
| `savePresets(presets)` | Writes presets to `smartdilute:presets:v1` key |
| `loadHistory()` | Reads history from `smartdilute:history:v1` key |
| `saveHistory(history)` | Writes history to `smartdilute:history:v1` key |
| `generateId()` | Returns `${timestamp}-${random}` for UUIDs |

## Storage Schema

| Key | Data | Version |
|-----|------|---------|
| `smartdilute-state` | Full AppState (input, result, history, presets, ui) | Implicit v1 |
| `smartdilute:presets:v1` | `Preset[]` | v1 |
| `smartdilute:history:v1` | `HistoryEntry[]` | v1 |

## For AI Agents

### Working In This Directory
- Simple wrapper around localStorage with error handling
- All functions catch and warn on failures (no throws)
- `generateId()` used for presets and history entries
- Called by CalculatorContext reducer for persistence

### Common Patterns
```typescript
// All functions return null/[] on failure, never throw
const state = loadState() ?? getInitialState();
saveState(state); // catches quota errors silently
```

### Testing
- No dedicated tests — covered by CalculatorContext integration
- Manual verification: changes persist after page reload

## Dependencies

### Internal
- `../types` — Preset, HistoryEntry, CalculationInput, CalculationResult, AppState (exported)

### External
- None (vanilla TypeScript + localStorage)

<!-- MANUAL: Storage keys must remain backward compatible. Version bumps require migration logic in loadState/loadPresets/loadHistory. -->