export type CalculationMode = 'free' | 'scale' | 'ratio' | 'concentration';

export type ReagentKey = 'r1' | 'r2' | 'r3' | 'sample';

export type RoundingMode = 'standard' | 'up';

export interface PrecisionConfig {
  decimals: 2 | 3 | 4;
  rounding: RoundingMode;
}

export interface ReagentRatio {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
}

export interface DriverField {
  field: ReagentKey | 'total';
  value: number;
}

export interface Volumes {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
  total: number;
}

export interface Percentages {
  r1: number;
  r2: number;
  r3: number;
  sample: number;
}

export interface CalculationInput {
  mode: CalculationMode;
  volumes: Volumes;
  ratio?: ReagentRatio;
  precision: PrecisionConfig;
  driverField?: DriverField;
  targetConcentration?: number;
  stockConcentration?: number;
}

export interface CalculationResult {
  volumes: Volumes;
  percentages: Percentages;
  dilutionFactor: number;
  reagentSum: number;
}

export interface Preset {
  id: string;
  name: string;
  input: CalculationInput;
  createdAt: number;
}

export interface HistoryEntry {
  id: string;
  input: CalculationInput;
  result: CalculationResult;
  timestamp: number;
}

export interface AppState {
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

export const DEFAULT_PRECISION: PrecisionConfig = {
  decimals: 3,
  rounding: 'standard',
};

export const DEFAULT_RATIO: ReagentRatio = {
  r1: 1,
  r2: 1,
  r3: 1,
  sample: 1,
};

export const DEFAULT_VOLUMES: Volumes = {
  r1: 0,
  r2: 0,
  r3: 0,
  sample: 0,
  total: 0,
};

export const REAGENT_KEYS: ReagentKey[] = ['r1', 'r2', 'r3', 'sample'];

export const REAGENT_LABELS: Record<ReagentKey, string> = {
  r1: 'Reagent 1',
  r2: 'Reagent 2',
  r3: 'Reagent 3',
  sample: 'Sample',
};

export const REAGENT_COLORS: Record<ReagentKey, string> = {
  r1: '#f472b6',
  r2: '#60a5fa',
  r3: '#4ade80',
  sample: '#fbbf24',
};

export function createDefaultInput(): CalculationInput {
  return {
    mode: 'free',
    volumes: DEFAULT_VOLUMES,
    ratio: DEFAULT_RATIO,
    precision: DEFAULT_PRECISION,
  };
}