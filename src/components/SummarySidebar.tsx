import { useCalculatorStore } from '../store/CalculatorContext';
import { REAGENT_KEYS, REAGENT_LABELS, REAGENT_COLORS } from '../types';
import { formatValue } from '../engine/precision';

export function SummarySidebar() {
  const { state } = useCalculatorStore();
  const { currentResult: result, currentInput: input } = state;

  if (!result) return null;

  const { volumes, percentages, dilutionFactor, reagentSum } = result;
  const { precision } = input;

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6 sticky top-4 animate-fade-up">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Live Summary
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-muted)]">Total Volume</span>
          <span className="font-mono font-bold text-[var(--color-text)]">{formatValue(volumes.total, precision)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-muted)]">Reagent Sum</span>
          <span className="font-mono font-bold text-[var(--color-text)]">{formatValue(reagentSum, precision)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-[var(--color-muted)]">Dilution Factor</span>
          <span className="font-mono font-bold text-[var(--color-accent)]">{dilutionFactor.toFixed(2)}×</span>
        </div>

        <div className="pt-3 border-t border-[var(--color-border)]">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-2">
            Composition
          </div>
          <div className="space-y-2">
            {REAGENT_KEYS.map(key => {
              const vol = volumes[key];
              const pct = percentages[key];
              const color = REAGENT_COLORS[key];
              if (vol <= 0 && pct <= 0) return null;
              return (
                <div key={key} className="flex items-center gap-2">
                  <span className="w-24 text-xs font-mono text-[var(--color-muted)]">{REAGENT_LABELS[key]}</span>
                  <div className="flex-1 h-3 bg-[var(--color-surface2)] rounded-full overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.max(0, Math.min(100, pct))}%`, background: color }}
                    />
                  </div>
                  <span className="w-20 text-right text-xs font-mono text-[var(--color-text)]">
                    {formatValue(vol, precision)} ({pct.toFixed(1)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}