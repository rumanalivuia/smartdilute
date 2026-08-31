import { useCalculator } from '../store/CalculatorContext';
import { FlaskConical, Zap } from 'lucide-react';

export function ConcentrationInputs() {
  const { state, actions } = useCalculator();
  const { currentInput } = state;

  if (currentInput.mode !== 'concentration') {
    return null;
  }

  return (
    <div className="card card-hover animate-fade-in">
      <h3 className="text-sm font-semibold text-[var(--color-text)] flex items-center gap-2 mb-3">
        <FlaskConical size={16} className="text-[var(--color-accent)]" />
        Concentration Mode
      </h3>
      <p className="text-xs text-[var(--color-text-muted)] mb-3">
        C₁V₁ = C₂V₂ — Calculate volumes from target and stock concentrations.
      </p>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-[var(--color-text-muted)] mb-1.5 block flex items-center gap-1">
            <Zap size={12} className="text-[var(--color-warning)]" />
            Target Concentration (C₂)
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.001"
            value={currentInput.targetConcentration ?? ''}
            onChange={(e) => actions.setConcentration(parseFloat(e.target.value) || 0)}
            className="input-field"
            placeholder="e.g., 0.1"
            aria-label="Target concentration"
          />
        </div>

        <div>
          <label className="text-xs text-[var(--color-text-muted)] mb-1.5 block flex items-center gap-1">
            <FlaskConical size={12} className="text-[var(--color-accent)]" />
            Stock Concentration (C₁)
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.001"
            value={currentInput.stockConcentration ?? ''}
            onChange={(e) => actions.setConcentration(undefined, parseFloat(e.target.value) || 0)}
            className="input-field"
            placeholder="e.g., 1.0"
            aria-label="Stock concentration"
          />
        </div>

        {currentInput.targetConcentration && currentInput.stockConcentration && currentInput.stockConcentration > currentInput.targetConcentration && (
          <div className="p-3 bg-[var(--color-accent-dim)] rounded-lg border border-[var(--color-accent)]/30">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--color-text)] flex items-center gap-1">
                <Zap size={14} className="text-[var(--color-accent)]" />
                Calculated Dilution Factor
              </span>
              <span className="font-mono text-lg text-[var(--color-accent)] font-semibold">
                {(currentInput.stockConcentration / currentInput.targetConcentration).toFixed(currentInput.precision.decimals)}×
              </span>
            </div>
          </div>
        )}

        {currentInput.targetConcentration && currentInput.stockConcentration && currentInput.stockConcentration <= currentInput.targetConcentration && (
          <div className="p-3 bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/30 rounded-lg">
            <span className="text-sm text-[var(--color-danger)]">
              Stock concentration must be greater than target concentration.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}