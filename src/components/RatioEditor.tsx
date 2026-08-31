import { useCalculatorStore } from '../store/CalculatorContext';
import { REAGENT_KEYS, REAGENT_LABELS } from '../types';

export function RatioEditor() {
  const { state, dispatch } = useCalculatorStore();
  const { currentInput: input } = state;
  const ratio = input.ratio ?? { r1: 1, r2: 1, r3: 1, sample: 1 };

  const handleChange = (key: 'r1' | 'r2' | 'r3' | 'sample', value: string) => {
    const num = parseFloat(value);
    if (isNaN(num) || num < 0) return;
    dispatch({
      type: 'SET_RATIO',
      payload: { ...ratio, [key]: num },
    });
  };

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Ratio (R1 : R2 : R3 : S)
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        {REAGENT_KEYS.map(key => (
          <div key={key}>
            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-1.5 text-center">
              {key.toUpperCase()}
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="w-full py-2 px-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface2)] text-[var(--color-text)] font-mono text-base text-center"
              value={ratio[key]}
              onChange={e => handleChange(key, e.target.value)}
              aria-label={`Ratio ${REAGENT_LABELS[key]}`}
            />
          </div>
        ))}
      </div>

      <p className="text-xs text-[var(--color-muted)] mt-2">
        Enter proportions. Click a volume field or the total in the Volumes panel to set it as the driver.
      </p>
    </div>
  );
}