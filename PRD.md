# SmartDilute — Unified Reagent Dilution Calculator

**Version:** 1.0.0
**Date:** 2026-08-25
**Status:** Draft

---

## Problem Statement

Lab technicians preparing reagent dilutions currently switch between multiple tools or use manual calculations, risking errors in critical ratios. They need a single, robust application supporting multiple workflow paradigms — free input, proportional scaling, fixed ratios, and concentration targeting — with audit-ready exports and precision control.

**Current State:** Two standalone HTML implementations exist:
- `dilution-calculator.html` (SmartDilute v3) — vanilla JS, 2 modes, driver field concept
- `My Google AI Studio App.html` (SmartDilute Pro v4) — React/Tailwind, 4 modes, precision control

**Target State:** One unified premium app combining the best of both.

---

## Core Features

### 1. Calculation Modes (4 total)

| Mode | Description | Driver Field | From |
|------|-------------|--------------|------|
| **Free** | Independent volume inputs, auto-calc totals | Any field | v3 + Pro |
| **Scale** | Proportional scale from reference reagent | Reference volume | v3 + Pro |
| **Ratio** | Locked R1:R2:R3:S proportions, scale by total or driver | Any ratio component or total | Pro (enhanced with v3 driver) |
| **Concentration** | Target final concentration + stock concentration → volumes | Target concentration | Pro |

### 2. Driver Field System (from v3)
- Any input field can be the "driver" — fill one, others auto-compute
- Visual indicator shows which field is driving
- Lock toggle to freeze a field while others recalculate

### 3. Precision Control (from Pro)
- Decimal places: 2, 3, or 4
- Rounding modes: Standard (round half up) / Always Up (ceiling)

### 4. Live Summary Sidebar
- Total volume, reagent sum, dilution factor
- Visual percentage bars showing reagent composition
- Real-time updates as inputs change

### 5. Presets Management
- Save current configuration as named preset
- Load/delete presets
- Store: mode, volumes/ratio, precision settings

### 6. Calculation History
- LocalStorage persistence with undo/redo
- Timestamped entries with input + result

### 7. Export
- **PDF Report**: Protocol steps, reagent table, audit trail (jsPDF)
- **CSV Export**: Raw data with headers

### 8. Theming
- Dark theme with teal accent (#00e5c3)
- CSS custom properties for easy customization
- Responsive layout (desktop-first, mobile-friendly)

---

## Technical Architecture

### Stack
- **Framework:** React 18 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS v4 (CSS-first config)
- **Icons:** Lucide React
- **State:** React Context + useReducer
- **Persistence:** LocalStorage (versioned schema)
- **Export:** jsPDF (PDF), native Blob (CSV)

### Project Structure
```
smartdilute/
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── components/
│   │   ├── ModeSelector.tsx
│   │   ├── VolumeInputs.tsx
│   │   ├── DriverField.tsx
│   │   ├── RatioEditor.tsx
│   │   ├── ConcentrationPanel.tsx
│   │   ├── PrecisionControls.tsx
│   │   ├── SummarySidebar.tsx
│   │   ├── PresetManager.tsx
│   │   ├── HistoryPanel.tsx
│   │   ├── ExportButtons.tsx
│   │   └── Layout.tsx
│   ├── engine/
│   │   ├── calculator.ts        ← pure TS, zero React deps
│   │   ├── modes/
│   │   │   ├── free.ts
│   │   │   ├── scale.ts
│   │   │   ├── ratio.ts
│   │   │   └── concentration.ts
│   │   └── precision.ts
│   ├── hooks/
│   │   ├── useCalculator.ts
│   │   ├── usePresets.ts
│   │   └── useHistory.ts
│   ├── store/
│   │   ├── CalculatorContext.tsx
│   │   └── reducer.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── format.ts
│   │   ├── validation.ts
│   │   └── storage.ts
│   └── styles/
│       └── globals.css
├── public/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── vitest.config.ts
└── PRD.md
```

---

## Data Models

```typescript
type CalculationMode = 'free' | 'scale' | 'ratio' | 'concentration';

type ReagentKey = 'r1' | 'r2' | 'r3' | 'sample';

interface ReagentRatio {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
}

interface PrecisionConfig {
  decimals: 2 | 3 | 4;
  rounding: 'standard' | 'up';
}

interface DriverField {
  field: ReagentKey | 'total';
  value: number;
}

interface CalculationInput {
  mode: CalculationMode;
  volumes: Record<ReagentKey, number>;
  ratio?: ReagentRatio;
  precision: PrecisionConfig;
  driverField?: DriverField;
  targetConcentration?: number;
  stockConcentration?: number;
}

interface CalculationResult {
  volumes: Record<ReagentKey, number> & { total: number };
  percentages: Record<ReagentKey, number>;
  dilutionFactor: number;
  reagentSum: number;
}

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
  input: CalculationInput;
  result: CalculationResult | null;
  presets: Preset[];
  history: HistoryEntry[];
  historyIndex: number;
}
```

---

## API Contracts (Future Backend)

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/calculate` | CalculationInput | CalculationResult |
| GET | `/api/presets` | — | Preset[] |
| POST | `/api/presets` | Omit<Preset, 'id' \| 'createdAt'> | Preset |
| DELETE | `/api/presets/:id` | — | { success: boolean } |
| GET | `/api/history` | — | HistoryEntry[] |
| POST | `/api/history` | Omit<HistoryEntry, 'id' \| 'timestamp'> | HistoryEntry |
| DELETE | `/api/history/:id` | — | { success: boolean } |
| POST | `/api/export` | { type: 'pdf' \| 'csv', data: CalculationResult } | Blob |

---

## Implementation Phases

### Phase 1: Scaffold + Engine (Week 1)
1. Initialize Vite + React + TS + Tailwind v4 project
2. Define TypeScript interfaces (`types/index.ts`)
3. Build calculation engine (`engine/calculator.ts`)
   - Implement each mode as pure function
   - Add precision/rounding utilities
   - 100% unit test coverage (Vitest)
4. Set up test infrastructure

### Phase 2: UI Components + State (Week 2)
1. Create Layout with dark theme CSS variables
2. Build ModeSelector (4 tabs)
3. Build VolumeInputs with driver field indicator
4. Build RatioEditor (locked proportions)
5. Build ConcentrationPanel (target/stock inputs)
6. Build PrecisionControls (decimals + rounding)
7. Build SummarySidebar (live stats + percentage bars)
8. Wire CalculatorContext + reducer
9. Add LocalStorage sync for presets/history

### Phase 3: Export + Polish (Week 3)
1. Implement PDF export (jsPDF) with protocol template
2. Implement CSV export with headers
3. Add keyboard shortcuts (mode switching, undo/redo)
4. Add animations (mode transitions, input feedback)
5. Accessibility audit (axe-core, WCAG 2.1 AA)
6. PWA manifest + service worker (offline-capable)
7. Final testing + Lighthouse optimization

---

## Verification

### Unit Tests (Vitest)
- Each calculation mode: correct volumes, percentages, dilution factor
- Precision/rounding: standard vs always-up
- Driver field: any field as driver produces correct results
- Edge cases: zero volumes, equal ratios, extreme concentrations

### E2E Tests (Playwright)
- Mode switching preserves relevant inputs
- Driver field recalculation on input change
- Preset save/load/delete cycle
- History undo/redo
- PDF/CSV export generates valid files
- Dark theme rendering

### Manual Verification
- Lighthouse > 90 (Performance, Accessibility, Best Practices, SEO)
- Bundle size < 200KB gzipped
- PWA installable, works offline
- Calculation accuracy against manual test cases

---

## Design Tokens

```css
:root {
  --bg: #0d0f14;
  --surface: #13161e;
  --surface2: #1a1e2a;
  --border: #252a38;
  --border-hi: #2e3548;
  --accent: #00e5c3;
  --purple: #7c5cfc;
  --red: #ff6b6b;
  --yellow: #f7c84b;
  --text: #e8eaf0;
  --muted: #6b7280;
  --dim: #3d4455;
  --radius: 12px;
  --radius-sm: 8px;
}
```

**Typography:** Space Mono (headings, labels), DM Sans (body text)
**Spacing:** Tailwind default scale (4px base)
**Shadows:** Subtle surface elevation via border color, not box-shadow

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Calculation errors (lab-critical) | 100% engine test coverage; characterization tests |
| Scope creep | PRD is contract; strict phase gates |
| Mode complexity | Pure TS engine; exhaustive test matrix per mode |
| Data loss (localStorage) | Versioned schema with migration; export/import |
| Bundle size | Tree-shaking; dynamic imports for PDF; code splitting |
