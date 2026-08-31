import { useCallback, useEffect, useState } from 'react';
import { loadHistory, saveHistory, generateId, HistoryEntry, CalculationInput, CalculationResult } from '../utils/storage';

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const push = useCallback((input: CalculationInput, result: CalculationResult) => {
    const entry: HistoryEntry = {
      id: generateId(),
      input: { ...input },
      result: { ...result },
      timestamp: Date.now(),
    };
    setHistory(prev => {
      const next = prev.slice(0, index + 1);
      next.push(entry);
      if (next.length > 100) next.shift();
      return next;
    });
    setIndex(i => i + 1);
  }, [index]);

  const undo = useCallback(() => {
    setIndex(prev => Math.max(-1, prev - 1));
  }, []);

  const redo = useCallback(() => {
    setIndex(prev => Math.min(history.length - 1, prev + 1));
  }, [history.length]);

  const canUndo = index >= 0;
  const canRedo = index < history.length - 1;
  const currentEntry = index >= 0 ? history[index] : null;

  const clear = useCallback(() => {
    setHistory([]);
    setIndex(-1);
  }, []);

  return {
    history,
    index,
    push,
    undo,
    redo,
    canUndo,
    canRedo,
    currentEntry,
    clear,
  };
}