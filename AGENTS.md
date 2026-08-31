<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# smartdilute — Unified Reagent Dilution Calculator

## Purpose
A professional React 18 + TypeScript + Tailwind v4 application for laboratory reagent dilution calculations. Supports 4 calculation modes (free, scale, ratio, concentration) with driver field system, precision control, presets, history with undo/redo, and PDF/CSV exports. Built for lab-critical accuracy with 100% engine test coverage.

## Key Files

| File | Description |
|------|-------------|
| `package.json` | Dependencies: React 18, Vite, Tailwind v4, Vitest, jsPDF, Lucide React |
| `tsconfig.json` | TypeScript strict mode with path aliases (@/*) |
| `vite.config.ts` | Vite config with manual chunks for vendor/PDF |
| `vitest.config.ts` | Vitest with 100% coverage thresholds on engine/ |
| `PRD.md` | Product Requirements Document with phased implementation plan |
| `README.md` | Project overview and usage |
| `index.html` | Entry HTML with PWA manifest link |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `src/` | Application source code (see `src/AGENTS.md`) |
| `public/` | Static assets (favicon, PWA manifest) |
| `.remember/` | Persistent memory/logs for AI agents |
| `graphify-out/` | Knowledge graph outputs (graph.json, graph.html, GRAPH_REPORT.md) |
| `node_modules/` | Dependencies (excluded from AGENTS.md) |

## For AI Agents

### Working In This Directory
- Always run `npm run test:run` after changes to ensure 100% engine coverage
- Run `npm run build` to verify TypeScript compilation
- Use `npm run dev` for development server (port 5173)
- The PRD.md is the contract — scope changes require PRD updates first

### Testing Requirements
- Engine tests: `npm run test:run` (16 tests, 100% coverage enforced)
- All tests must pass before committing
- Coverage thresholds: lines/functions/branches/statements all at 100%

### Common Patterns
- Barrel exports via index.ts in each module
- CSS custom properties for theming (--color-*, --font-*, --radius-*)
- React Context + useReducer for state management
- localStorage persistence with versioned schema

## Dependencies

### Internal
- `src/types` — Core TypeScript interfaces (CalculationInput, CalculationResult, etc.)
- `src/engine` — Pure TypeScript calculation engine (zero React deps)
- `src/store` — React Context state management
- `src/hooks` — Custom React hooks
- `src/components` — React UI components
- `src/utils` — Utility functions (storage, format, etc.)

### External
- React 18.3 + React DOM 18.3
- Vite 5.4 + @vitejs/plugin-react
- Tailwind CSS v4 (CSS-first config)
- Vitest 2.1 + @testing-library/react + jsdom
- jsPDF 2.5 for PDF exports
- Lucide React 0.45 for icons
- TypeScript 5.6 strict mode

<!-- MANUAL: This is a lab-critical application — calculation accuracy is paramount. All engine changes require full test suite verification. -->