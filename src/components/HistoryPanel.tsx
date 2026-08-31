import { useCalculatorStore } from '../store/CalculatorContext';
import { RotateCcw, RotateCw, Trash2 } from 'lucide-react';
import { formatValue } from '../engine/precision';

export function HistoryPanel() {
  const { state, dispatch } = useCalculatorStore();
  const { history, historyIndex } = state;

  const handleRestore = (entry: { input: any; result: any }) => {
    dispatch({ type: 'LOAD_PRESET', payload: { ...entry.input } });
  };

  const handleUndo = () => dispatch({ type: 'UNDO' });
  const handleRedo = () => dispatch({ type: 'REDO' });
  const handleClear = () => {
    if (confirm('Clear all history?')) dispatch({ type: 'CLEAR_HISTORY' });
  };

  const visibleHistory = history.slice().reverse(); // newest first
  const canUndo = historyIndex >= 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          History
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleUndo}
            disabled={!canUndo}
            className="p-1.5 rounded-[var(--radius-sm)] bg-[var(--color-surface2)] text-[var(--color-muted)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Undo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo}
            className="p-1.5 rounded-[var(--radius-sm)] bg-[var(--color-surface2)] text-[var(--color-muted)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Redo"
          >
            <RotateCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleClear}
            disabled={history.length === 0}
            className="p-1.5 rounded-[var(--radius-sm)] bg-[var(--color-surface2)] text-[var(--color-muted)] hover:text-[var(--color-red)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Clear history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="text-xs text-[var(--color-muted)] text-center py-4">No calculations yet</p>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto scrollbar-thin">
          {visibleHistory.map((entry, idx) => {
            const realIdx = history.length - 1 - idx;
            const isCurrent = realIdx === historyIndex;
            return (
              <div
                key={entry.id}
                className={`p-3 rounded-[var(--radius-sm)] transition-colors ${
                  isCurrent ? 'bg-[var(--color-accent-dim)] border border-[var(--color-accent)]' : 'bg-[var(--color-surface2)]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-[var(--color-accent)]">{entry.input.mode}</span>
                  <span className="text-xs text-[var(--color-muted)]">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-sm text-[var(--color-text)]">
                  Total: <span className="font-mono">{entry.result ? formatValue(entry.result.volumes.total, entry.input.precision) : '—'}</span>
                </div>
                <button
                  onClick={() => handleRestore(entry)}
                  disabled={isCurrent}
                  className="mt-2 text-xs text-[var(--color-accent)] hover:underline disabled:opacity-50 disabled:cursor-default"
                >
                  {isCurrent ? 'Current' : 'Restore this calculation'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}