export type RoundingMode = 'standard' | 'up';

export interface PrecisionConfig {
  decimals: 2 | 3 | 4;
  rounding: RoundingMode;
}

export function roundValue(value: number, precision: PrecisionConfig): number {
  const factor = Math.pow(10, precision.decimals);
  const shifted = value * factor;

  let rounded: number;
  if (precision.rounding === 'up') {
    rounded = Math.ceil(shifted);
  } else {
    rounded = Math.round(shifted);
  }

  return rounded / factor;
}

export function applyPrecision(
  volumes: Record<string, number>,
  precision: PrecisionConfig
): Record<string, number> {
  const result: Record<string, number> = {};
  for (const [key, value] of Object.entries(volumes)) {
    result[key] = roundValue(value, precision);
  }
  return result;
}

export function formatValue(value: number, precision: PrecisionConfig): string {
  const rounded = roundValue(value, precision);
  return rounded.toFixed(precision.decimals);
}