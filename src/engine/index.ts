import type {
  CalculationInput,
  CalculationResult,
  ReagentKey,
  PrecisionConfig,
  ReagentRatio,
} from '../types';
import { roundValue } from './precision';

const REAGENT_KEYS: ReagentKey[] = ['r1', 'r2', 'r3', 'sample'];

function calculatePercentages(
  volumes: Record<ReagentKey, number>,
  total: number
): Record<ReagentKey, number> {
  if (total <= 0) {
    return { r1: 0, r2: 0, r3: 0, sample: 0 };
  }
  return {
    r1: roundPercentage((volumes.r1 / total) * 100),
    r2: roundPercentage((volumes.r2 / total) * 100),
    r3: roundPercentage((volumes.r3 / total) * 100),
    sample: roundPercentage((volumes.sample / total) * 100),
  };
}

function roundPercentage(value: number): number {
  return Math.round(value * 10) / 10;
}

function calculateDilutionFactor(
  volumes: Record<ReagentKey, number>,
  precision: PrecisionConfig = { decimals: 2, rounding: 'standard' }
): number {
  const sampleVol = volumes.sample;
  const reagentSum = volumes.r1 + volumes.r2 + volumes.r3;
  if (sampleVol <= 0) return 0;
  return roundValue((sampleVol + reagentSum) / sampleVol, precision);
}

// FREE MODE: Independent volume inputs, auto-calc totals
export function calculateFree(input: CalculationInput): CalculationResult {
  const volumes = { ...input.volumes };
  const total = volumes.r1 + volumes.r2 + volumes.r3 + volumes.sample;
  const reagentSum = volumes.r1 + volumes.r2 + volumes.r3;

  return {
    volumes: { ...volumes, total },
    percentages: calculatePercentages(volumes, total),
    dilutionFactor: calculateDilutionFactor(volumes, input.precision),
    reagentSum,
  };
}

// SCALE MODE: Proportional scale from reference reagent
export function calculateScale(input: CalculationInput): CalculationResult {
  const volumes = { ...input.volumes };
  const driver = input.driverField;

  if (!driver) {
    return calculateFree(input);
  }

  let scaleFactor = 1;
  if (driver.field === 'total') {
    const baseTotal = volumes.r1 + volumes.r2 + volumes.r3 + volumes.sample;
    if (baseTotal > 0) scaleFactor = driver.value / baseTotal;
  } else {
    const baseValue = volumes[driver.field];
    if (baseValue > 0) scaleFactor = driver.value / baseValue;
  }

  const scaled: Record<ReagentKey, number> = {
    r1: volumes.r1 * scaleFactor,
    r2: volumes.r2 * scaleFactor,
    r3: volumes.r3 * scaleFactor,
    sample: volumes.sample * scaleFactor,
  };

  const total = scaled.r1 + scaled.r2 + scaled.r3 + scaled.sample;
  const reagentSum = scaled.r1 + scaled.r2 + scaled.r3;

  return {
    volumes: { ...scaled, total },
    percentages: calculatePercentages(scaled, total),
    dilutionFactor: calculateDilutionFactor(scaled, input.precision),
    reagentSum,
  };
}

// RATIO MODE: Locked R1:R2:R3:S proportions, scale by total or driver
export function calculateRatio(input: CalculationInput): CalculationResult {
  const ratio = input.ratio ?? { r1: 1, r2: 1, r3: 1, sample: 1 };
  const driver = input.driverField;

  const ratioSum = ratio.r1 + ratio.r2 + ratio.r3 + ratio.sample;
  if (ratioSum <= 0) {
    return {
      volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 },
      percentages: { r1: 0, r2: 0, r3: 0, sample: 0 },
      dilutionFactor: 0,
      reagentSum: 0,
    };
  }

  let scaleFactor = 1;
  if (driver?.field === 'total') {
    scaleFactor = driver.value / ratioSum;
  } else if (driver && driver.field in ratio) {
    const ratioValue = ratio[driver.field as ReagentKey];
    if (ratioValue > 0) scaleFactor = driver.value / ratioValue;
  } else {
    // Default: scale by ratio sum = 1 unit total
    scaleFactor = 1;
  }

  const volumes: Record<ReagentKey, number> = {
    r1: ratio.r1 * scaleFactor,
    r2: ratio.r2 * scaleFactor,
    r3: ratio.r3 * scaleFactor,
    sample: ratio.sample * scaleFactor,
  };

  const total = volumes.r1 + volumes.r2 + volumes.r3 + volumes.sample;
  const reagentSum = volumes.r1 + volumes.r2 + volumes.r3;

  return {
    volumes: { ...volumes, total },
    percentages: calculatePercentages(volumes, total),
    dilutionFactor: calculateDilutionFactor(volumes, input.precision),
    reagentSum,
  };
}

// CONCENTRATION MODE: Target final concentration + stock concentration → volumes
export function calculateConcentration(input: CalculationInput): CalculationResult {
  const target = input.targetConcentration ?? 0;
  const stock = input.stockConcentration ?? 0;
  const driver = input.driverField;

  if (stock <= 0 || target <= 0 || target >= stock) {
    return {
      volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 },
      percentages: { r1: 0, r2: 0, r3: 0, sample: 0 },
      dilutionFactor: 0,
      reagentSum: 0,
    };
  }

  // dilutionFactor = stock / target
  const dilutionFactor = stock / target;
  const sampleFrac = 1 / dilutionFactor;
  const solventFrac = 1 - sampleFrac;

  // Determine total volume from driver or default
  let total = 1;
  if (driver?.field === 'total') {
    total = driver.value;
  } else if (driver && driver.field !== 'sample') {
    // Driver is a solvent reagent (r1/r2/r3) → scale by its fraction
    const matched = driver.field as ReagentKey;
    const frac = matched === 'sample' ? sampleFrac : solventFrac / 3; // distribute solvents equally
    if (frac > 0) {
      total = driver.value / frac;
    }
  }

  const sampleVol = total * sampleFrac;
  const solventVol = total * solventFrac;
  const perSolvent = solventVol / 3;

  const volumes: Record<ReagentKey, number> = {
    r1: perSolvent,
    r2: perSolvent,
    r3: perSolvent,
    sample: sampleVol,
  };

  return {
    volumes: { ...volumes, total },
    percentages: calculatePercentages(volumes, total),
    dilutionFactor: roundValue(dilutionFactor, { decimals: 2, rounding: 'standard' }),
    reagentSum: volumes.r1 + volumes.r2 + volumes.r3,
  };
}

export function calculate(input: CalculationInput): CalculationResult {
  switch (input.mode) {
    case 'free':
      return calculateFree(input);
    case 'scale':
      return calculateScale(input);
    case 'ratio':
      return calculateRatio(input);
    case 'concentration':
      return calculateConcentration(input);
    default:
      return calculateFree(input);
  }
}

export { REAGENT_KEYS };
export type { ReagentRatio, ReagentKey };

// Re-export from types for convenience
export { createDefaultInput, DEFAULT_PRECISION, DEFAULT_RATIO, DEFAULT_VOLUMES, REAGENT_LABELS, REAGENT_COLORS } from '../types';