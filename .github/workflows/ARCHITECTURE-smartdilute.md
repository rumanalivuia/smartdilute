# Architecture Overview

## Tech Stack
- **Frontend**: React 19 + Vite + Tailwind CSS v4
- **Build**: Vite 5.4
- **Testing**: Vitest 2.1 + Testing Library
- **PDF Export**: jsPDF 2.5
- **Icons**: Lucide React 0.45
- **State**: React Context + useReducer

## Project Structure
```
src/
  ├── components/     React UI components
  ├── engine/         Pure TypeScript calculation engine (zero React deps)
  │   └── modes/      Calculation modes (free, scale, ratio, concentration)
  ├── store/          React Context state management
  ├── hooks/          Custom React hooks
  ├── utils/          Utilities (storage, format, etc.)
  ├── types/          TypeScript interfaces
  └── App.tsx         Entry point
public/              Static assets (favicon, PWA manifest)
```

## Pure Engine Pattern
The calculation engine (`src/engine/`) is decoupled from React:

```
User Input
    ↓
React Component (UI)
    ↓
Engine Function (Pure TS, testable)
    ↓
Redux Store (State)
    ↓
React Render
```

## Calculation Modes
- **Free**: Independent inputs
- **Scale**: Proportional scaling
- **Ratio**: Locked proportions
- **Concentration**: C₁V₁ = C₂V₂

See `src/engine/modes/` for implementation.

## Testing
- Engine functions have 100% coverage
- Test in `src/__tests__/engine.test.ts`
- Run: `npm test` or `npm run test:coverage`

## Extending

To add a new mode:
1. Create `src/engine/modes/myMode.ts`
2. Export from `src/engine/index.ts`
3. Add to UI in `src/components/ModeSelector.tsx`
4. Add tests in `src/__tests__/engine.test.ts`

## Build & Deployment
- **Dev**: `npm run dev` (port 5173)
- **Build**: `npm run build` (Vite → dist/)
- **Preview**: `npm run preview`
- **Deploy**: Auto-deploys to Vercel on push to `main`

## PWA
- PWA manifest at `public/manifest.json`
- Service worker for offline support
- Installable as desktop/mobile app
