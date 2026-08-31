import { useEffect, useState } from 'react';
import { useCalculator } from '../store/CalculatorContext';
import type { ReagentKey } from '../types';
import { Beaker, X } from 'lucide-react';

const REAGENT_LABELS: Record<ReagentKey | 'total', string> = {
  r1: 'Reagent 1',
  r2: 'Reagent 2',
  r3: 'Reagent 3',
  sample: 'Sample',
  total: 'Total',
};

export function DriverField() {
  const { state, actions } = useCalculator();
  const { currentInput } = state;
  const isDriverMode = currentInput.mode === 'scale' || currentInput.mode === 'ratio' || currentInput.mode === 'concentration';

  const [selectedField, setSelectedField] = useState<ReagentKey | 'total' | ''>(
    currentInput.driverField?.field ?? ''
  );
  const [driverValue, setDriverValue] = useState<number | ''>(
    currentInput.driverField?.value ?? ''
  );

  useEffect(() => {
    setSelectedField(currentInput.driverField?.field ?? '');
    setDriverValue(currentInput.driverField?.value ?? '');
  }, [currentInput.driverField]);

  if (!isDriverMode) {
    return null;
  }

  const handleFieldChange = (field: ReagentKey | 'total' | '') => {
    setSelectedField(field);
    if (!field) {
      actions.setDriver(null);
    } else if (typeof driverValue === 'number' && driverValue > 0) {
      actions.setDriver({ field, value: driverValue });
    }
  };

  const handleValueChange = (value: number) => {
    setDriverValue(value);
    if (selectedField && value > 0) {
      actions.setDriver({ field: selectedField as ReagentKey | 'total', value });
    }
  };

  const clearDriver = () => {
    setSelectedField('');
    setDriverValue('');
    actions.setDriver(null);
  };

  return (
    <div className="card card-hover animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-[var(--color-text)] flex items-center gap-2">
          <Beaker size={16} className="text-[var(--color-accent)]" />
          Driver Field
        </h3>
        {currentInput.driverField && (
          <button
            onClick={clearDriver}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-danger)] transition-colors"
            aria-label="Clear driver field"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <p className="text-xs text-[var(--color-text-muted)] mb-3">
        Set any field as the driver — all others scale proportionally.
      </p>

      <div className="flex gap-2">
        <select
          value={selectedField}
          onChange={(e) => handleFieldChange(e.target.value as ReagentKey | 'total' | '')}
          className="input-field flex-1"
          aria-label="Driver field"
        >
          <option value="">Select field…</option>
          {currentInput.mode === 'concentration' ? (
            <>
              <option value="total">Total</option>
              <option value="sample">Sample</option>
              <option value="r1">Reagent 1</option>
            </>
          ) : (
            <>
              <option value="total">Total</option>
              <option value="r1">Reagent 1</option>
              <option value="r2">Reagent 2</option>
              <option value="r3">Reagent 3</option>
              <option value="sample">Sample</option>
            </>
          )}
        </select>

        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="0.001"
          value={driverValue === '' ? '' : driverValue}
          disabled={!selectedField}
          onChange={(e) => handleValueChange(parseFloat(e.target.value) || 0)}
          placeholder="Value"
          className="input-field w-28"
          aria-label="Driver value"
        />
      </div>

      {currentInput.driverField && (
        <div className="mt-3 p-2 bg-[var(--color-accent-dim)] rounded-lg">
          <span className="text-xs text-[var(--color-accent)] font-mono">
            {REAGENT_LABELS[currentInput.driverField.field]} = {currentInput.driverField.value}
          </span>
        </div>
      )}
    </div>
  );
}