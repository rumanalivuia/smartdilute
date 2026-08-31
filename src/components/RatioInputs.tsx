import { useCalculator } from '../store/CalculatorContext';
import type { ReagentKey } from '../types';
import { Sliders } from 'lucide-react';

const REAGENT_LABELS: Record<ReagentKey, string> = {
  r1: 'Reagent 1',
  r2: 'Reagent 2',
  r3: 'Reagent 3',
  sample: 'Sample',
};

export function RatioInputs() {
  const { state, actions } = useCalculator();
  const { currentInput } = state;
  const ratio = currentInput.ratio ?? { r1: 1, r2: 1, r3: 1, sample: 1 };

  if (currentInput.mode !== 'ratio') {
    return null;
  }

  return (
    <div className="card card-hover animate-fade-in">
      <h3 className="text-sm font-semibold text-[var(--color-text)] flex items-center gap-2 mb-3">
        <Sliders size={16} className="text-[var(--color-accent)]" />
        Ratio Proportions
      </h3>
      <p className="text-xs text-[var(--color-text-muted)] mb-3">
        Set the relative proportions. Lock a driver to scale the mix.
      </p>

      <div className="space-y-2">
        {(Object.keys(REAGENT_LABELS) as ReagentKey[]).map((key) => (
          <div key={key} className="flex items-center justify-between">
            <label htmlFor={`ratio-${key}`} className="text-sm text-[var(--color-text-muted)]">
              {REAGENT_LABELS[key]}
            </label>
            <div className="flex items-center gap-2 flex-1 ml-4">
              <input
                id={`ratio-${key}`}
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                value={ratio[key] || ''}
                onChange={(e) => actions.setRatio({ [key]: parseFloat(e.target.value) || 0 } as Partial<typeof ratio>)}
                className="input-field w-24"
                aria-label={`${REAGENT_LABELS[key]} ratio`}
              />
              <div className="flex-1 h-1 bg-[var(--color-bg)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-accent)]"
                  style={{
                    width: `${(ratio[key] / Math.max(...Object.values(ratio))) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-text-muted)]">Ratio Sum</span>
          <span className="font-mono text-[var(--color-accent)]">
            {(ratio.r1 + ratio.r2 + ratio.r3 + ratio.sample).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}