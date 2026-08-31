<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# components — React UI Components

## Purpose
All React UI components for the SmartDilute calculator. Each component is self-contained, receives state via `useCalculator()` hook, and dispatches actions through `context.actions`.

## Key Files

| File | Description |
|------|-------------|
| `Layout.tsx` | Root wrapper with max-width container |
| `ModeSelector.tsx` | 4-mode tab selector (Free/Scale/Ratio/Concentration) |
| `VolumeInputs.tsx` | 4 reagent inputs + total, driver field indicator, lock toggle |
| `DriverField.tsx` | Standalone driver field selector with dropdown + value input |
| `RatioEditor.tsx` | Locked ratio inputs (R1:R2:R3:S) with scale-by-total/reagent |
| `ConcentrationPanel.tsx` | Target/stock concentration inputs for C1V1=C2V2 mode |
| `PrecisionControls.tsx` | Decimals (2/3/4) + rounding (Standard/Up) selectors |
| `PrecisionControl.tsx` | Single precision control sub-component |
| `RatioInputs.tsx` | Ratio input sub-component with visual bars |
| `ConcentrationInputs.tsx` | Concentration input sub-component |
| `SummarySidebar.tsx` | Live stats: total, reagent sum, dilution factor, % bars |
| `PresetManager.tsx` | Save/load/delete presets with localStorage |
| `HistoryPanel.tsx` | Undo/redo + timestamped history entries |
| `ExportButtons.tsx` | PDF (jsPDF) + CSV export with protocol template |

## For AI Agents

### Working In This Directory
- All components import `useCalculator` from `@/store/CalculatorContext`
- State accessed via `const { state, actions } = useCalculator()`
- Use `state.currentInput` and `state.currentResult` for data
- Dispatch via `actions.setMode()`, `actions.setVolume()`, etc.
- CSS custom properties for all colors/spacing (--color-*, --radius-*)

### Component Structure
```tsx
// Standard pattern
import { useCalculator } from '@/store/CalculatorContext';

export function ComponentName() {
  const { state, actions } = useCalculator();
  const { input, result } = state;
  // ... render
}
```

### Styling
- Tailwind v4 CSS-first config in `globals.css`
- Custom properties: `--color-accent`, `--color-surface`, `--radius`, etc.
- Fonts: `--font-mono` (Space Mono), `--font-sans` (DM Sans)
- Animations: `animate-fade-down`, `animate-fade-up`, `animate-pulse-subtle`

### Testing
- No component tests yet — engine tests cover calculation logic
- E2E tests planned via Playwright

## Dependencies

### Internal
- `@/store/CalculatorContext` — State + actions
- `@/types` — CalculationInput, CalculationResult, PrecisionConfig
- `@/engine/precision` — formatValue, roundValue

### External
- React
- Lucide React (icons)
- jsPDF (ExportButtons only)

<!-- MANUAL: VolumeInputs has driver field lock mechanism — any changes must preserve the lock/freeze behavior. ExportButtons generates audit-ready PDFs — test output against known-good manual calculations. -->