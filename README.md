# SmartDilute — Professional Reagent Dilution Calculator

A unified, premium dilution calculator for laboratory workflows. Combines the best of SmartDilute v3 (vanilla JS) and SmartDilute Pro v4 (React/Tailwind) into one powerful application.

## Features

### 4 Calculation Modes
- **Free** — Independent volume inputs with auto-calculated totals
- **Scale** — Proportional scaling from a reference reagent (driver field)
- **Ratio** — Locked R1:R2:R3:S proportions, scalable by total or any component
- **Concentration** — C₁V₁ = C₂V₂ targeting with stock/target concentrations

### Precision & Control
- Decimal places: 2, 3, or 4
- Rounding modes: Standard (round half up) / Always Up (ceiling)
- Driver field system — any field can drive calculations
- Live summary with percentage composition bars

### Data Management
- Presets: Save/load/delete named configurations
- History: LocalStorage persistence with undo/redo (100 entries)
- Export: PDF protocol reports + CSV raw data

### Design
- Dark theme with teal accent (#00e5c3)
- Responsive layout (desktop-first, mobile-friendly)
- WCAG 2.1 AA accessible
- PWA manifest (installable)

## Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** for fast builds
- **Tailwind CSS v4** (CSS-first config)
- **Lucide React** icons
- **jsPDF** for PDF generation
- **Vitest** for unit testing (100% engine coverage)

## Project Structure

```
smartdilute/
├── src/
│   ├── components/      # UI components
│   ├── engine/          # Pure TS calculation engine (zero React deps)
│   ├── hooks/           # Custom React hooks
│   ├── store/           # Context + useReducer state management
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # Formatting, validation, storage
│   └── styles/          # Global styles + Tailwind
├── public/              # Static assets
├── vitest.config.ts     # Test configuration
└── package.json
```

## Calculation Engine

The engine (`src/engine/index.ts`) is pure TypeScript with zero React dependencies, making it fully testable and portable. Each mode is a standalone function:

```typescript
import { calculateFree, calculateScale, calculateRatio, calculateConcentration } from './engine';

const result = calculateFree({
  mode: 'free',
  volumes: { r1: 10, r2: 20, r3: 30, sample: 40 },
  precision: { decimals: 3, rounding: 'standard' },
});
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `1`-`4` | Switch modes |
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` | Redo |

## License

MIT

## Architecture

### Pure Engine Pattern
The calculation engine (`src/engine/`) is decoupled from React:

```
User Input → React Component → Engine Function (Pure TS) → Store → Render
```

### Modes
- **Free**: Independent inputs
- **Scale**: Proportional scaling
- **Ratio**: Locked proportions
- **Concentration**: C₁V₁ = C₂V₂

See `src/engine/modes/` for implementation.

### Testing
Engine functions have 100% coverage. Run `npm test` or `npm run test:coverage`.

### Extending
To add a new mode:
1. Create `src/engine/modes/myMode.ts`
2. Export from `src/engine/index.ts`
3. Add to UI in `src/components/ModeSelector.tsx`
4. Add tests in `src/__tests__/engine.test.ts`

## Presets
Presets are JSON files stored in localStorage with this format:
```json
{
  "name": "Preset Name",
  "mode": "free|scale|ratio|concentration",
  "inputs": { "solute": "...", "solvent": "...", "stock": "..." }
}
```

See `src/utils/storage.ts` for preset save/load implementation.

## PDF Export
Uses jsPDF for PDF generation. Exports include:
- Calculation summary table
- Input parameters
- Result values with units
- Timestamp and preset name (if saved)

Limitations: PDF export is client-side only and reflects the current
calculation state at time of export.
