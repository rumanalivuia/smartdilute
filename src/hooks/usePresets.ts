import { useCallback, useEffect, useState } from 'react';
import { loadPresets, savePresets, generateId, Preset, CalculationInput } from '../utils/storage';

export function usePresets() {
  const [presets, setPresets] = useState<Preset[]>(() => loadPresets());

  useEffect(() => {
    savePresets(presets);
  }, [presets]);

  const savePreset = useCallback((name: string, input: CalculationInput) => {
    const newPreset: Preset = {
      id: generateId(),
      name,
      input: { ...input },
      createdAt: Date.now(),
    };
    setPresets(prev => [newPreset, ...prev]);
    return newPreset;
  }, []);

  const loadPreset = useCallback((id: string): Preset | undefined => {
    return presets.find(p => p.id === id);
  }, [presets]);

  const deletePreset = useCallback((id: string) => {
    setPresets(prev => prev.filter(p => p.id !== id));
  }, []);

  return { presets, savePreset, loadPreset, deletePreset };
}