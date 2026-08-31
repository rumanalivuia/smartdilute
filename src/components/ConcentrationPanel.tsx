import { useCalculatorStore } from '../store/CalculatorContext';

export function ConcentrationPanel() {
  const { state, dispatch } = useCalculatorStore();
  const { currentInput: input } = state;
  const target = input.targetConcentration ?? 0;
  const stock = input.stockConcentration ?? 0;

  const handleTarget = (value: string) => {
    const num = parseFloat(value);
    dispatch({
      type: 'SET_CONCENTRATION',
      payload: { target: isNaN(num) ? 0 : num, stock },
    });
  };

  const handleStock = (value: string) => {
    const num = parseFloat(value);
    dispatch({
      type: 'SET_CONCENTRATION',
      payload: { target, stock: isNaN(num) ? 0 : num },
    });
  };

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Concentration (C₁V₁ = C₂V₂)
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-1.5">
            Target Final (C₂)
          </label>
          <input
            type="number"
            min="0"
            step="0.001"
            className="w-full py-2.5 px-3 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface2)] text-[var(--color-text)] font-mono text-base"
            value={target}
            onChange={e => handleTarget(e.target.value)}
            placeholder="e.g. 0.1"
            aria-label="Target final concentration"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-1.5">
            Stock (C₁)
          </label>
          <input
            type="number"
            min="0"
            step="0.001"
            className="w-full py-2.5 px-3 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface2)] text-[var(--color-text)] font-mono text-base"
            value={stock}
            onChange={e => handleStock(e.target.value)}
            placeholder="e.g. 1.0"
            aria-label="Stock concentration"
          />
        </div>
      </div>

      <p className="text-xs text-[var(--color-muted)] mt-3">
        Solvents (R1, R2, R3) distributed equally in remaining volume. Sample fraction = C₂/C₁.
      </p>
    </div>
  );
}