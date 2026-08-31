import { useCalculator } from '../store/CalculatorContext';
import type { PrecisionConfig } from '../types';
import { Settings2 } from 'lucide-react';

const DECIMALS: PrecisionConfig['decimals'][] = [2, 3, 4];
const ROUNDING: PrecisionConfig['rounding'][] = ['standard', 'up'];

export function PrecisionControl() {
  const { state, actions } = useCalculator();
  const { precision } = state.currentInput;

  return (
    <div className="card card-hover">
      <h3 className="text-sm font-semibold text-[var(--color-text)] flex items-center gap-2 mb-3">
        <Settings2 size={16} className="text-[var(--color-accent)]" />
        Precision
      </h3>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-[var(--color-text-muted)] mb-1.5 block">
            Decimal Places
          </label>
          <div className="flex gap-1.5">
            {DECIMALS.map((decimals) => (
              <button
                key={decimals}
                onClick={() => actions.setPrecision({ decimals })}
                className={`
                  flex-1 px-3 py-1.5 rounded-md text-sm font-mono transition-all duration-150
                  ${precision.decimals === decimals
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)] font-semibold'
                    : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]'
                  }
                `}
              >
                {decimals}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-[var(--color-text-muted)] mb-1.5 block">
            Rounding Mode
          </label>
          <div className="flex gap-1.5">
            {ROUNDING.map((mode) => (
              <button
                key={mode}
                onClick={() => actions.setPrecision({ rounding: mode })}
                className={`
                  flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150
                  ${precision.rounding === mode
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)]'
                    : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]'
                  }
                `}
              >
                {mode === 'standard' ? 'Standard' : 'Always Up'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}