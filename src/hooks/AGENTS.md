<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# hooks — Custom React Hooks

## Purpose
Custom React hooks that encapsulate calculator logic, keyboard shortcuts, and persistence operations.

## Key Files

| File | Description |
|------|-------------|
| `useCalculator.ts` | Main hook — returns `{ state, actions }` from CalculatorContext |
| `useKeyboard.ts` | Global keyboard shortcuts: 1-4 modes, ⌘Z/⌘⇧Z undo/redo |
| `useHistory.ts` | History operations (localStorage, undo/redo) |
| `usePresets.ts` | Preset operations (save/load/delete) |

## Hook Details

### `useCalculator()`
```tsx
const { state, actions } = useCalculator();
// state: { currentInput, currentResult, history, historyIndex, presets, ui }
// actions: { setMode, setVolume, setRatio, setPrecision, setDriver, setConcentration, ... }
```
- Throws if used outside CalculatorProvider

### `useKeyboard()`
Global event listener for keyboard shortcuts:
- `1` → Free mode
- `2` → Scale mode
- `3` → Ratio mode
- `4` → Concentration mode
- `⌘Z` / `Ctrl+Z` → Undo
- `⌘⇧Z` / `Ctrl+Y` → Redo
- `⌘⇧Delete` / `Ctrl+Shift+Delete` → Clear history
- Ignores events when typing in inputs/selects

### `useHistory()`
- `loadHistory()` — reads from localStorage
- `saveHistory(history)` — writes to localStorage
- `addToHistory(input, result)` — adds entry with timestamp
- `undo()` / `redo()` — navigates history index
- `clearHistory()` — resets history array

### `usePresets()`
- `loadPresets()` — reads from localStorage
- `savePresets(presets)` — writes to localStorage
- `addPreset(name, input)` — creates preset with UUID + timestamp
- `deletePreset(id)` — removes preset

## For AI Agents

### Working In This Directory
- Hooks are stateless — they delegate to CalculatorContext or localStorage
- `useCalculator` must be used within CalculatorProvider
- `useKeyboard` auto-attaches/detaches on mount/unmount
- `useHistory`/`usePresets` handle localStorage serialization

### Testing
- No dedicated hook tests — covered by engine + integration tests
- Keyboard shortcuts tested via Playwright E2E (planned)

### Common Patterns
- All hooks return stable action references (useCallback in context)
- localStorage keys: `smartdilute-state`, `smartdilute:presets:v1`, `smartdilute:history:v1`
- UUIDs via `crypto.randomUUID()`

## Dependencies

### Internal
- `@/store/CalculatorContext` — useCalculator, context types
- `@/utils/storage` — localStorage helpers, generateId
- `@/types` — HistoryEntry, Preset, CalculationInput, CalculationResult

### External
- React (useContext, useCallback, useEffect, useState)

<!-- MANUAL: useKeyboard must be called at app root (App.tsx) for global shortcuts. useHistory/usePresets are used internally by CalculatorContext for persistence. -->