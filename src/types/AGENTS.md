<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# types — Core TypeScript Interfaces

## Purpose
Single source of truth for all TypeScript types used across the SmartDilute application. Contains all calculation types, state types, and shared constants.

## Key Files

| File | Description |
|------|-------------|
| `index.ts` | All types, constants, and `createDefaultInput()` factory |

## Type Definitions

### Core Types

```typescript
type CalculationMode = 'free' | 'scale' | 'ratio' | 'concentration';
type ReagentKey = 'r1' | 'r2' | 'r3' | 'sample';
type RoundingMode = 'standard' | 'up';

interface PrecisionConfig {
  decimals: 2 | 3 | 4;
  rounding: RoundingMode;
}

interface ReagentRatio {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
}

interface DriverField {
  field: ReagentKey | 'total';
  value: number;
}

interface Volumes {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
  total: number;
}

interface Percentages {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
}

interface CalculationInput {
  mode: CalculationMode;
  volumes: Volumes;
  ratio?: ReagentRatio;
  precision: PrecisionConfig;
  driverField?: DriverField;
  targetConcentration?: number;
  stockConcentration?: number;
}

interface CalculationResult {
  volumes: Volumes;
  percentages: Percentages;
  dilutionFactor: number;
  reagentSum: number;
}
```

### State Types

```typescript
interface Preset {
  id: string;
  name: string;
  input: CalculationInput;
  createdAt: number;
}

interface HistoryEntry {
  id: string;
  input: CalculationInput;
  result: CalculationResult;
  timestamp: number;
}

interface AppState {
  currentInput: CalculationInput;
  currentResult: CalculationResult;
  history: HistoryEntry[];
  historyIndex: number;
  presets: Preset[];
  ui: {
    sidebarOpen: boolean;
    activeTab: 'presets' | 'history';
  };
}
```

## Constants

| Constant | Value | Description |
|--------|-------|-------------|
| `DEFAULT_PRECISION` | `{ decimals: 3, rounding: 'standard' }` | Default precision config |
| `DEFAULT_RATIO` | `{ r1: 1, r2: 1, r3: 1, sample: 1 }` | 1:1:1:1 ratio |
| `DEFAULT_VOLUMES` | `{ r1: 0, r2: 0, r3: 0, sample: 0, total: 0 }` | Zero volumes |
| `REAGENT_KEYS` | `['r1', 'r2', 'r3', 'sample']` | Ordered reagent keys |
| `REAGENT_LABELS` | `{ r1: 'Reagent 1', ... }` | Display labels |
| `REAGENT_COLORS` | `{ r1: '#f472b6', r2: '#60a5fa', r3: '#4ade80', sample: '#fbbf24' }` | Chart colors |

## Factory Functions

| Function | Returns | Purpose |
|----------|---------|---------|
| `createDefaultInput()` | `CalculationInput` | Default free mode with zero volumes |

## For AI Agents

### Working In This Directory
- **Single source of truth** — all types defined here, imported everywhere
- Path alias `@/types` configured in tsconfig
- Changes here propagate to all modules — run full test suite after changes

### Type Safety
- Strict types: `2 | 3 | 4` for decimals, `'standard' | 'up'` for rounding
- `ReagentKey` ensures only valid reagent identifiers
- `DriverField.field` includes `'total'` as special case

### Adding New Types
1. Add to `index.ts`
2. Export from this module
3. Update imports in dependent files (or use `@/types`)

### Common Patterns
- All volume-related types include `total` field
- Percentages always 1 decimal place (rounded in engine)
- IDs generated via `crypto.randomUUID()`
- Timestamps are `Date.now()` (milliseconds since epoch)

## Dependencies

### Internal
- None (leaf module)

### External
- None (pure TypeScript)

<!-- MANUAL: These types are the CONTRACT between engine, store, components, and hooks. Any change requires full test suite verification. Volumes interface MUST include total field. -->