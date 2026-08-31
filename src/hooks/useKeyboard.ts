import { useEffect } from 'react';
import { useCalculatorStore } from '../store/CalculatorContext';

export function useKeyboard() {
  const { state, actions } = useCalculatorStore();
  const { history, historyIndex } = state;
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Mode switching with 1-4 keys
      if (!e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            actions.setMode('free');
            break;
          case '2':
            e.preventDefault();
            actions.setMode('scale');
            break;
          case '3':
            e.preventDefault();
            actions.setMode('ratio');
            break;
          case '4':
            e.preventDefault();
            actions.setMode('concentration');
            break;
        }
      }

      // Undo/Redo with Cmd+Z / Cmd+Shift+Z
      if ((e.metaKey || e.ctrlKey) && !e.altKey) {
        if (e.key === 'z') {
          if (e.shiftKey) {
            e.preventDefault();
            if (canRedo) actions.redo();
          } else {
            e.preventDefault();
            if (canUndo) actions.undo();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [actions, canUndo, canRedo]);
}