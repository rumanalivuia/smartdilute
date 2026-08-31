<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# store — React Context State Management

## Purpose
Centralized state management for the calculator using React Context + useReducer. Handles all calculator state: inputs, results, history, presets, and UI. Includes localStorage persistence with versioned schema.

## Key Files

| File | Description |
|------|-------------|
| `CalculatorContext.tsx` | Context provider, reducer, actions, localStorage sync |

## State Structure (AppState)

```typescript
interface AppState {
  currentInput: CalculationInput;      // Current calculation inputs
  currentResult: CalculationResult;    // Current calculation results
  history: HistoryEntry[];             // Timestamped calculation history
  historyIndex: number;                // Current position in history (-1 = none)
  presets: Preset[];                   // Saved presets
  ui: { sidebarOpen: boolean; activeTab: 'presets' | 'history' };
}
```

## Actions (via context.actions)

| Action | Payload | Description |
|--------|---------|-------------|
| `setMode(mode)` | `'free'\|'scale'\|'ratio'\|'concentration'` | Switch calculation mode |
| `setVolume(key, value)` | `{ key: 'r1'\|'r2'\|'r3'\|'sample', value: number }` | Set reagent volume |
| `setRatio(ratio)` | `Partial<ReagentRatio>` | Update ratio proportions |
| `setPrecision(precision)` | `Partial<PrecisionConfig>` | Update decimals/rounding |
| `setDriver(driver)` | `DriverField \| null` | Set driver field |
| `setConcentration({target, stock})` | `{ target?: number, stock?: number }` | Set concentration inputs |
| `recalculate()` | — | Recalculate without history entry |
| `loadPreset(input)` | `CalculationInput` | Load preset as current input |
| `addPreset(name, input)` | `{ name: string, input: CalculationInput }` | Save current as preset |
| `deletePreset(id)` | `string` | Remove preset by ID |
| `undo()` | — | Navigate history back |
| `redo()` | — | Navigate history forward |
| `clearHistory()` | — | Clear all history |
| `toggleSidebar()` | — | Toggle sidebar open/closed |
| `setActiveTab(tab)` | `'presets'\|'history'` | Switch sidebar tab |

## Persistence

| Key | Data | Version |
|-----|------|---------|
| `smartdilute-state` | Full AppState (input, result, history, presets, ui) | v1 (schema in reducer) |
| Max history entries: 100 (oldest trimmed) |

## For AI Agents

### Working In This Directory
- Single source of truth for all calculator state
- Reducer is pure — no side effects except `saveState()` call at end
- `addToHistory` creates new entry only on input changes (not on precision/recalculation)
- `loadState()` validates and recalculates on hydration

### Action Patterns
```tsx
// Direct dispatch (for components not using actions)
dispatch({ type: 'SET_MODE', payload: 'ratio' });

// Via actions (preferred)
actions.setMode('ratio');
actions.setVolume('r1', 50);
```

### Adding New Actions
1. Add to `Action` union type
2. Add case in `reducer` switch
3. Add to `actions` object with `useCallback`
4. Call `saveState(newState)` before return

### Testing
- No dedicated store tests — covered by engine tests + integration
- Verify persistence by reloading page after changes

## Dependencies

### Internal
- `../engine` — `calculate()`, `createDefaultInput()`
- `../types` — All state types, Action union
- `../utils/storage` — localStorage helpers (not used directly, kept for reference)

### External
- React (createContext, useContext, useReducer, useCallback, useEffect)

<!-- MANUAL: History only adds entries on input changes (not precision-only changes). Presets store full CalculationInput snapshot. UI state (sidebar, tab) also persisted. -->