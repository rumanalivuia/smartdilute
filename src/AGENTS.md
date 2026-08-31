<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# src — Application Source Code

## Purpose
Main application source directory containing all React components, calculation engine, state management, hooks, types, and utilities.

## Key Files

| File | Description |
|------|-------------|
| `main.tsx` | React 18 entry point, renders App with strict mode |
| `App.tsx` | Root component, wires keyboard shortcuts, layout, and all UI |
| `vite-env.d.ts` | Vite TypeScript declarations |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `components/` | React UI components (see `components/AGENTS.md`) |
| `engine/` | Pure TypeScript calculation engine (see `engine/AGENTS.md`) |
| `hooks/` | Custom React hooks (see `hooks/AGENTS.md`) |
| `store/` | React Context state management (see `store/AGENTS.md`) |
| `types/` | Core TypeScript interfaces (see `types/AGENTS.md`) |
| `utils/` | Utility functions (see `utils/AGENTS.md`) |
| `styles/` | Global CSS with Tailwind v4 (see `styles/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- All React components use CSS custom properties for theming
- Import types from `@/types` (path alias)
- Engine functions are pure TypeScript — no React imports
- State flows through CalculatorContext only

### Testing Requirements
- Engine tests in `engine/calculator.test.ts`
- Run `npm run test:run` from project root

### Common Patterns
- Barrel exports in each subdirectory's index.ts
- Components receive state via useCalculator() hook
- Actions dispatched via context.actions object

## Dependencies

### Internal
- `engine/` — Pure TS calculation functions
- `store/` — CalculatorContext provider
- `hooks/` — useCalculator, useHistory, usePresets
- `types/` — All shared TypeScript interfaces
- `utils/` — Storage, formatting helpers

### External
- React 18 + React DOM
- TypeScript strict mode

<!-- MANUAL: Keep engine pure — no React imports in engine/ directory. -->