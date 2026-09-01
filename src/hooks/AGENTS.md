<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# hooks — Custom React Hooks

## Purpose
Custom React hooks that encapsulate calculator logic, keyboard shortcuts, and persistence operations.

## Key Files

| File | Description |
|------|-------------|
| `useKeyboard.ts` | Global keyboard shortcuts: 1-4 modes, ⌘Z/⌘⇧Z undo/redo |

## Hook Details

### `useKeyboard()`
Global event listener for keyboard shortcuts:
- `1` → Free mode
- `2` → Scale mode
- `3` → Ratio mode
- `4` → Concentration mode
- `⌘Z` / `Ctrl+Z` → Undo
- `⌘⇧Z` / `Ctrl+Shift+Z` → Redo
- Ignores events when typing in inputs/selects

## For AI Agents

### Working In This Directory
- `useKeyboard` auto-attaches/detaches on mount/unmount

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

### External
- React (useEffect)

<!-- MANUAL: useKeyboard must be called at app root (App.tsx) for global shortcuts. -->