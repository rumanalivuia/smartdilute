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
- PWA ready (offline-capable)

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
- **Playwright** for E2E testing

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
| `Enter` | Set focused field as driver |

## License

MIT