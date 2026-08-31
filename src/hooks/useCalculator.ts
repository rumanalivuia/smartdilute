import { useCallback } from 'react';
import { useCalculator as useCalculatorContext } from '../store/CalculatorContext';
import type { CalculationInput } from '../types';
import { calculate } from '../engine';

export function useCalculator() {
  const { state, actions } = useCalculatorContext();

  const setMode = useCallback((mode: CalculationInput['mode']) => {
    actions.setMode(mode);
  }, [actions]);

  const setVolume = useCallback((key: keyof CalculationInput['volumes'], value: number) => {
    actions.setVolume(key, Math.max(0, value));
  }, [actions]);

  const setRatio = useCallback((ratio: Partial<CalculationInput['ratio']>) => {
    actions.setRatio(ratio);
  }, [actions]);

  const setPrecision = useCallback((precision: Partial<CalculationInput['precision']>) => {
    actions.setPrecision(precision);
  }, [actions]);

  const setDriver = useCallback((field: CalculationInput['driverField'] | null | undefined) => {
    actions.setDriver(field);
  }, [actions]);

  const clearDriver = useCallback(() => {
    actions.setDriver(null);
  }, [actions]);

  const setConcentration = useCallback((target?: number, stock?: number) => {
    actions.setConcentration(target, stock);
  }, [actions]);

  const recalculate = useCallback(() => {
    actions.recalculate();
  }, [actions]);

  const loadPreset = useCallback((input: CalculationInput) => {
    actions.loadPreset(input);
  }, [actions]);

  const savePreset = useCallback((name: string) => {
    actions.addPreset(name, state.currentInput);
  }, [actions, state.currentInput]);

  const deletePreset = useCallback((id: string) => {
    actions.deletePreset(id);
  }, [actions]);

  const undo = useCallback(() => {
    actions.undo();
  }, [actions]);

  const redo = useCallback(() => {
    actions.redo();
  }, [actions]);

  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1 && state.history.length > 0;

  const computedResult = calculate(state.currentInput);

  return {
    input: state.currentInput,
    result: state.currentResult,
    computedResult,
    history: state.history,
    historyIndex: state.historyIndex,
    presets: state.presets,
    ui: state.ui,
    canUndo,
    canRedo,
    setMode,
    setVolume,
    setRatio,
    setPrecision,
    setDriver,
    clearDriver,
    setConcentration,
    recalculate,
    loadPreset,
    savePreset,
    deletePreset,
    undo,
    redo,
    toggleSidebar: actions.toggleSidebar,
    setActiveTab: actions.setActiveTab,
  };
}