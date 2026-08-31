import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  ReactNode,
} from 'react';
import type {
  CalculationInput,
  CalculationResult,
  Preset,
  HistoryEntry,
  AppState,
} from '../types';
import { calculate, createDefaultInput } from '../engine';

type Action =
  | { type: 'SET_MODE'; payload: CalculationInput['mode'] }
  | { type: 'SET_VOLUME'; payload: { key: keyof CalculationInput['volumes']; value: number } }
  | { type: 'SET_RATIO'; payload: Partial<CalculationInput['ratio']> }
  | { type: 'SET_PRECISION'; payload: Partial<CalculationInput['precision']> }
  | { type: 'SET_DRIVER'; payload: CalculationInput['driverField'] | undefined }
  | { type: 'SET_CONCENTRATION'; payload: { target?: number; stock?: number } }
  | { type: 'RECALCULATE' }
  | { type: 'LOAD_PRESET'; payload: CalculationInput }
  | { type: 'ADD_PRESET'; payload: { name: string; input: CalculationInput } }
  | { type: 'DELETE_PRESET'; payload: string }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'HYDRATE'; payload: Partial<AppState> }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_ACTIVE_TAB'; payload: 'presets' | 'history' }
  | { type: 'SET_INPUT'; payload: CalculationInput };

const STORAGE_KEY = 'smartdilute-state';
const MAX_HISTORY = 100;

function getInitialState(): AppState {
  const defaultInput = createDefaultInput();
  return {
    currentInput: defaultInput,
    currentResult: calculate(defaultInput),
    history: [],
    historyIndex: -1,
    presets: [],
    ui: { sidebarOpen: false, activeTab: 'presets' },
  };
}

function loadState(): AppState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.currentInput && parsed.currentResult) {
        return {
          ...getInitialState(),
          ...parsed,
          currentResult: calculate(parsed.currentInput),
        };
      }
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

function saveState(state: AppState) {
  try {
    const toSave = {
      currentInput: state.currentInput,
      currentResult: state.currentResult,
      history: state.history.slice(-MAX_HISTORY),
      historyIndex: state.historyIndex,
      presets: state.presets,
      ui: state.ui,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore quota errors
  }
}

function addToHistory(state: AppState, input: CalculationInput, result: CalculationResult): AppState {
  const entry: HistoryEntry = {
    id: crypto.randomUUID(),
    input,
    result,
    timestamp: Date.now(),
  };
  const newHistory = [...state.history.slice(0, state.historyIndex + 1), entry].slice(-MAX_HISTORY);
  return {
    ...state,
    history: newHistory,
    historyIndex: newHistory.length - 1,
  };
}

function reducer(state: AppState, action: Action): AppState {
  let newState = state;
  let newInput = state.currentInput;

  switch (action.type) {
    case 'SET_MODE': {
      newInput = { ...state.currentInput, mode: action.payload };
      if (action.payload === 'free') {
        newInput = { ...newInput, driverField: undefined };
      }
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'SET_VOLUME': {
      newInput = {
        ...state.currentInput,
        volumes: { ...state.currentInput.volumes, [action.payload.key]: action.payload.value },
      };
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'SET_RATIO': {
      newInput = {
        ...state.currentInput,
        ratio: { ...state.currentInput.ratio, ...action.payload } as CalculationInput['ratio'],
      };
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'SET_PRECISION': {
      newInput = {
        ...state.currentInput,
        precision: { ...state.currentInput.precision, ...action.payload },
      };
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      break;
    }

    case 'SET_DRIVER': {
      const driver = action.payload ?? undefined;
      newInput = { ...state.currentInput, driverField: driver };
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'SET_CONCENTRATION': {
      newInput = {
        ...state.currentInput,
        targetConcentration: action.payload.target ?? state.currentInput.targetConcentration,
        stockConcentration: action.payload.stock ?? state.currentInput.stockConcentration,
      };
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'RECALCULATE': {
      const newResult = calculate(state.currentInput);
      newState = { ...state, currentResult: newResult };
      break;
    }

    case 'LOAD_PRESET': {
      newInput = action.payload;
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'ADD_PRESET': {
      const preset: Preset = {
        id: crypto.randomUUID(),
        name: action.payload.name,
        input: action.payload.input,
        createdAt: Date.now(),
      };
      newState = { ...state, presets: [...state.presets, preset] };
      break;
    }

    case 'DELETE_PRESET': {
      newState = {
        ...state,
        presets: state.presets.filter((p) => p.id !== action.payload),
      };
      break;
    }

    case 'UNDO': {
      if (state.historyIndex > 0) {
        const prevEntry = state.history[state.historyIndex - 1];
        newState = {
          ...state,
          currentInput: prevEntry.input,
          currentResult: prevEntry.result,
          historyIndex: state.historyIndex - 1,
        };
      }
      break;
    }

    case 'REDO': {
      if (state.historyIndex < state.history.length - 1) {
        const nextEntry = state.history[state.historyIndex + 1];
        newState = {
          ...state,
          currentInput: nextEntry.input,
          currentResult: nextEntry.result,
          historyIndex: state.historyIndex + 1,
        };
      }
      break;
    }

    case 'CLEAR_HISTORY': {
      newState = { ...state, history: [], historyIndex: -1 };
      break;
    }

    case 'HYDRATE': {
      newState = { ...state, ...action.payload };
      if (action.payload.currentInput) {
        newState.currentResult = calculate(action.payload.currentInput);
      }
      break;
    }

    case 'SET_INPUT': {
      newInput = action.payload;
      const newResult = calculate(newInput);
      newState = { ...state, currentInput: newInput, currentResult: newResult };
      newState = addToHistory(newState, newInput, newResult);
      break;
    }

    case 'TOGGLE_SIDEBAR': {
      newState = { ...state, ui: { ...state.ui, sidebarOpen: !state.ui.sidebarOpen } };
      break;
    }

    case 'SET_ACTIVE_TAB': {
      newState = { ...state, ui: { ...state.ui, activeTab: action.payload } };
      break;
    }
  }

  saveState(newState);
  return newState;
}

interface CalculatorContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  actions: {
    setMode: (mode: CalculationInput['mode']) => void;
    setVolume: (key: keyof CalculationInput['volumes'], value: number) => void;
    setRatio: (ratio: Partial<CalculationInput['ratio']>) => void;
    setPrecision: (precision: Partial<CalculationInput['precision']>) => void;
    setDriver: (driver: CalculationInput['driverField'] | null) => void;
    setConcentration: (target?: number, stock?: number) => void;
    recalculate: () => void;
    loadPreset: (input: CalculationInput) => void;
    addPreset: (name: string, input: CalculationInput) => void;
    deletePreset: (id: string) => void;
    undo: () => void;
    redo: () => void;
    clearHistory: () => void;
    toggleSidebar: () => void;
    setActiveTab: (tab: 'presets' | 'history') => void;
  };
}

const CalculatorContext = createContext<CalculatorContextValue | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    const loaded = loadState();
    return loaded ?? getInitialState();
  });

  const actions = {
    setMode: useCallback((mode: CalculationInput['mode']) => dispatch({ type: 'SET_MODE', payload: mode }), []),
    setVolume: useCallback((key: keyof CalculationInput['volumes'], value: number) =>
      dispatch({ type: 'SET_VOLUME', payload: { key, value } }), []),
    setRatio: useCallback((ratio: Partial<CalculationInput['ratio']>) =>
      dispatch({ type: 'SET_RATIO', payload: ratio }), []),
    setPrecision: useCallback((precision: Partial<CalculationInput['precision']>) =>
      dispatch({ type: 'SET_PRECISION', payload: precision }), []),
    setDriver: useCallback((driver: CalculationInput['driverField'] | null | undefined) =>
      dispatch({ type: 'SET_DRIVER', payload: driver ?? undefined }), []),
    setConcentration: useCallback((target?: number, stock?: number) =>
      dispatch({ type: 'SET_CONCENTRATION', payload: { target, stock } }), []),
    recalculate: useCallback(() => dispatch({ type: 'RECALCULATE' }), []),
    loadPreset: useCallback((input: CalculationInput) =>
      dispatch({ type: 'LOAD_PRESET', payload: input }), []),
    addPreset: useCallback((name: string, input: CalculationInput) =>
      dispatch({ type: 'ADD_PRESET', payload: { name, input } }), []),
    deletePreset: useCallback((id: string) => dispatch({ type: 'DELETE_PRESET', payload: id }), []),
    undo: useCallback(() => dispatch({ type: 'UNDO' }), []),
    redo: useCallback(() => dispatch({ type: 'REDO' }), []),
    clearHistory: useCallback(() => dispatch({ type: 'CLEAR_HISTORY' }), []),
    toggleSidebar: useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), []),
    setActiveTab: useCallback((tab: 'presets' | 'history') =>
      dispatch({ type: 'SET_ACTIVE_TAB', payload: tab }), []),
  };

  return (
    <CalculatorContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator() {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculator must be used within CalculatorProvider');
  }
  return context;
}

// Alias for backward compatibility with components using useCalculatorStore
export const useCalculatorStore = useCalculator;