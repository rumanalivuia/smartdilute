import { describe, it, expect } from 'vitest';
import { calculate, calculateFree, calculateScale, calculateRatio, calculateConcentration } from './index';
import type { CalculationInput, PrecisionConfig } from '../types';

const DEFAULT_PRECISION: PrecisionConfig = { decimals: 3, rounding: 'standard' };

function createInput(overrides: Partial<CalculationInput> = {}): CalculationInput {
  return {
    mode: 'free',
    volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 },
    precision: DEFAULT_PRECISION,
    ...overrides,
  };
}

describe('Calculator Engine', () => {
  describe('calculateFree', () => {
    it('calculates totals correctly', () => {
      const input = createInput({
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
      });
      const result = calculateFree(input);
      expect(result.volumes.total).toBe(100);
      expect(result.reagentSum).toBe(60);
      expect(result.dilutionFactor).toBe(2.5);
    });

    it('handles zero volumes', () => {
      const input = createInput({ volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 } });
      const result = calculateFree(input);
      expect(result.volumes.total).toBe(0);
      expect(result.dilutionFactor).toBe(0);
    });

    it('calculates percentages correctly', () => {
      const input = createInput({ volumes: { r1: 25, r2: 25, r3: 25, sample: 25, total: 100 } });
      const result = calculateFree(input);
      expect(result.percentages.r1).toBe(25);
      expect(result.percentages.r2).toBe(25);
      expect(result.percentages.r3).toBe(25);
      expect(result.percentages.sample).toBe(25);
    });
  });

  describe('calculateScale', () => {
    it('scales by total driver', () => {
      const input = createInput({
        mode: 'scale',
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
        driverField: { field: 'total', value: 200 },
      });
      const result = calculateScale(input);
      expect(result.volumes.total).toBeCloseTo(200);
      expect(result.volumes.r1).toBeCloseTo(20);
      expect(result.volumes.r2).toBeCloseTo(40);
      expect(result.volumes.r3).toBeCloseTo(60);
      expect(result.volumes.sample).toBeCloseTo(80);
    });

    it('scales by reagent driver', () => {
      const input = createInput({
        mode: 'scale',
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
        driverField: { field: 'r1', value: 50 },
      });
      const result = calculateScale(input);
      expect(result.volumes.r1).toBeCloseTo(50);
      expect(result.volumes.r2).toBeCloseTo(100);
      expect(result.volumes.r3).toBeCloseTo(150);
      expect(result.volumes.sample).toBeCloseTo(200);
    });

    it('returns free calculation when no driver', () => {
      const input = createInput({
        mode: 'scale',
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
      });
      const result = calculateScale(input);
      expect(result.volumes.total).toBe(100);
    });
  });

  describe('calculateRatio', () => {
    it('scales ratio by total driver', () => {
      const input = createInput({
        mode: 'ratio',
        ratio: { r1: 1, r2: 2, r3: 3, sample: 4 },
        driverField: { field: 'total', value: 100 },
      });
      const result = calculateRatio(input);
      expect(result.volumes.total).toBeCloseTo(100);
      expect(result.volumes.r1).toBeCloseTo(10);
      expect(result.volumes.r2).toBeCloseTo(20);
      expect(result.volumes.r3).toBeCloseTo(30);
      expect(result.volumes.sample).toBeCloseTo(40);
    });

    it('scales ratio by reagent driver', () => {
      const input = createInput({
        mode: 'ratio',
        ratio: { r1: 1, r2: 2, r3: 3, sample: 4 },
        driverField: { field: 'r2', value: 50 },
      });
      const result = calculateRatio(input);
      expect(result.volumes.r2).toBeCloseTo(50);
      expect(result.volumes.r1).toBeCloseTo(25);
      expect(result.volumes.r3).toBeCloseTo(75);
      expect(result.volumes.sample).toBeCloseTo(100);
    });

    it('handles zero ratio sum', () => {
      const input = createInput({
        mode: 'ratio',
        ratio: { r1: 0, r2: 0, r3: 0, sample: 0 },
      });
      const result = calculateRatio(input);
      expect(result.volumes.total).toBe(0);
    });
  });

  describe('calculateConcentration', () => {
    it('calculates dilution correctly', () => {
      const input = createInput({
        mode: 'concentration',
        targetConcentration: 0.1,
        stockConcentration: 1.0,
      });
      const result = calculateConcentration(input);
      expect(result.dilutionFactor).toBeCloseTo(10);
      expect(result.percentages.sample).toBeCloseTo(10);
    });

    it('scales by total driver', () => {
      const input = createInput({
        mode: 'concentration',
        targetConcentration: 0.1,
        stockConcentration: 1.0,
        driverField: { field: 'total', value: 500 },
      });
      const result = calculateConcentration(input);
      expect(result.volumes.total).toBeCloseTo(500);
      expect(result.volumes.sample).toBeCloseTo(50);
    });

    it('returns zeros for invalid inputs', () => {
      const input = createInput({
        mode: 'concentration',
        targetConcentration: 1.0,
        stockConcentration: 0.5,
      });
      const result = calculateConcentration(input);
      expect(result.volumes.total).toBe(0);
    });
  });

  describe('calculate (dispatcher)', () => {
    it('routes to correct mode function', () => {
      const freeInput = createInput({ mode: 'free', volumes: { r1: 10, r2: 0, r3: 0, sample: 0, total: 0 } });
      expect(calculate(freeInput).volumes.r1).toBe(10);

      const scaleInput = createInput({
        mode: 'scale',
        volumes: { r1: 10, r2: 0, r3: 0, sample: 0, total: 0 },
        driverField: { field: 'r1', value: 20 },
      });
      expect(calculate(scaleInput).volumes.r1).toBe(20);

      const ratioInput = createInput({
        mode: 'ratio',
        ratio: { r1: 1, r2: 1, r3: 1, sample: 1 },
        driverField: { field: 'total', value: 100 },
        volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 },
      });
      expect(calculate(ratioInput).volumes.total).toBeCloseTo(100);

      const concInput = createInput({
        mode: 'concentration',
        targetConcentration: 0.1,
        stockConcentration: 1.0,
        volumes: { r1: 0, r2: 0, r3: 0, sample: 0, total: 0 },
      });
      expect(calculate(concInput).dilutionFactor).toBeCloseTo(10);
    });
  });

  describe('precision rounding', () => {
    it('rounds standard correctly on calculated outputs', () => {
      const input = createInput({
        precision: { decimals: 2, rounding: 'standard' },
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
      });
      const result = calculateFree(input);
      // calculated output (total) should be rounded to 2 decimals
      expect(result.volumes.total).toBe(100);
    });

    it('rounds up correctly on calculated outputs', () => {
      const input = createInput({
        precision: { decimals: 2, rounding: 'up' },
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
      });
      const result = calculateFree(input);
      // calculated output should be rounded up
      expect(result.volumes.total).toBe(100);
    });

    it('applies precision to scaled results', () => {
      const input = createInput({
        mode: 'scale',
        precision: { decimals: 2, rounding: 'standard' },
        volumes: { r1: 10, r2: 20, r3: 30, sample: 40, total: 100 },
        driverField: { field: 'total', value: 100 },
      });
      const result = calculateScale(input);
      expect(result.volumes.total).toBeCloseTo(100, 2);
      expect(result.volumes.r1).toBeCloseTo(10, 2);
    });
  });
});