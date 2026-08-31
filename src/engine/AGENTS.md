<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# engine — Pure TypeScript Calculation Engine

## Purpose
Lab-critical calculation engine implementing 4 dilution modes with driver field system and precision control. **Zero React dependencies** — pure TypeScript for maximum testability and portability.

## Key Files

| File | Description |
|------|-------------|
| `index.ts` | Main exports: `calculate()`, `calculateFree()`, `calculateScale()`, `calculateRatio()`, `calculateConcentration()`, `createDefaultInput()`, types |
| `precision.ts` | Rounding/formatting: `roundValue()`, `applyPrecision()`, `formatValue()` |
| `calculator.test.ts` | **16 tests with 100% coverage** (lines, functions, branches, statements) |

## Exported Functions

| Function | Purpose |
|----------|---------|
| `calculate(input)` | Dispatches to correct mode based on `input.mode` |
| `calculateFree(input)` | Free mode: independent volumes, auto-calc totals |
| `calculateScale(input)` | Scale mode: proportional from reference reagent |
| `calculateRatio(input)` | Ratio mode: locked R1:R2:R3:S proportions |
| `calculateConcentration(input)` | Concentration mode: C1V1=C2V2 targeting |
| `createDefaultInput()` | Returns default CalculationInput |
| `formatValue(value, precision)` | Formats number with specified decimals/rounding |
| `roundValue(value, precision)` | Rounds per precision config (standard/up) |

## Calculation Modes

| Mode | Driver Fields | Key Logic |
|------|---------------|-----------|
| `free` | Any volume field | Independent inputs, sum for total |
| `scale` | Any volume or total | Proportional scaling from reference |
| `ratio` | Any ratio component or total | Locked proportions, scale by driver |
| `concentration` | Target/stock/total | C1V1=C2V2, solvent distributed equally |

## For AI Agents

### Working In This Directory
- **Zero React imports** — keep engine pure for portability
- All functions accept `CalculationInput`, return `CalculationResult`
- Driver field can be any reagent key or `'total'`
- Precision config: `{ decimals: 2\|3\|4, rounding: 'standard'\|'up' }`

### Testing Requirements
- **100% coverage mandatory** — run `npm run test:run`
- Test file: `calculator.test.ts` (16 tests)
- Coverage thresholds: lines/functions/branches/statements = 100%

### Common Patterns
- All volumes use `Volumes` type (includes `total`)
- Percentages rounded to 1 decimal place
- Dilution factor = (sample + reagents) / sample
- Invalid inputs return zeroed results

## Dependencies

### Internal
- `../types` — CalculationInput, CalculationResult, PrecisionConfig, Volumes, etc.
- `./precision` — roundValue, formatValue, applyPrecision

### External
- None (pure TypeScript)

## Testing

```bash
npm run test:run
# Must pass 16 tests with 100% coverage on all metrics
```

<!-- MANUAL: This is LAB-CRITICAL code. Any changes to calculation logic MUST pass full 100% test suite. Manual verification against known-good manual calculations required for edge cases. -->