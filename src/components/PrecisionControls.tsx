import { useCalculatorStore } from '../store/CalculatorContext';

export function PrecisionControls() {
  const { state, dispatch } = useCalculatorStore();
  const { precision } = state.currentInput;

  const handleDecimals = (decimals: 2 | 3 | 4) => {
    dispatch({ type: 'SET_PRECISION', payload: { ...precision, decimals } });
  };

  const handleRounding = (rounding: 'standard' | 'up') => {
    dispatch({ type: 'SET_PRECISION', payload: { ...precision, rounding } });
  };

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Precision
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--color-muted)]">Decimals:</span>
          <div className="flex gap-1">
            {[2, 3, 4].map(d => (
              <button
                key={d}
                onClick={() => handleDecimals(d as 2 | 3 | 4)}
                className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-xs font-mono transition-all ${
                  precision.decimals === d
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)]'
                    : 'bg-[var(--color-surface2)] text-[var(--color-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--color-muted)]">Rounding:</span>
          <div className="flex gap-1">
            {(['standard', 'up'] as const).map(r => (
              <button
                key={r}
                onClick={() => handleRounding(r)}
                className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-xs font-mono transition-all ${
                  precision.rounding === r
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)]'
                    : 'bg-[var(--color-surface2)] text-[var(--color-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {r === 'standard' ? 'Std' : 'Up'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}