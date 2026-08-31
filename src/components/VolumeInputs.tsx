import { useCalculatorStore } from '../store/CalculatorContext';
import { REAGENT_KEYS, REAGENT_LABELS, REAGENT_COLORS } from '../types';
import { formatValue } from '../engine/precision';

export function VolumeInputs() {
  const { state, dispatch } = useCalculatorStore();
  const { currentInput: input, currentResult: result } = state;
  const { mode, volumes, precision, driverField } = input;

  const handleChange = (key: 'r1' | 'r2' | 'r3' | 'sample', value: string) => {
    const num = parseFloat(value);
    const isValid = !isNaN(num) && num >= 0;
    if (isValid || value === '' || value === '-') {
      dispatch({
        type: 'SET_VOLUME',
        payload: {
          key,
          value: isValid ? num : 0,
        },
      });
    }
  };

  const handleDriverClick = (key: 'r1' | 'r2' | 'r3' | 'sample' | 'total') => {
    const currentValue = key === 'total'
      ? (result?.volumes.total ?? volumes.r1 + volumes.r2 + volumes.r3 + volumes.sample)
      : volumes[key];

    if (currentValue <= 0) return;

    if (driverField?.field === key) {
      dispatch({ type: 'SET_DRIVER', payload: undefined });
    } else {
      dispatch({ type: 'SET_DRIVER', payload: { field: key, value: currentValue } });
    }
  };

  const isDriver = (key: 'r1' | 'r2' | 'r3' | 'sample' | 'total') =>
    driverField?.field === key;

  const showTotal = mode !== 'concentration';

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Volumes
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        {REAGENT_KEYS.map(key => (
          <div key={key} className="relative">
            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-1.5">
              {REAGENT_LABELS[key]}
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="0.1"
                className={`w-full py-2.5 px-3 rounded-[var(--radius-sm)] border bg-[var(--color-surface2)] text-[var(--color-text)] font-mono text-base ${
                  isDriver(key) ? 'border-[var(--color-accent)] bg-[var(--color-accent-dim)]' : 'border-[var(--color-border)]'
                }`}
                style={{
                  borderLeft: isDriver(key) ? `3px solid ${REAGENT_COLORS[key as 'r1'|'r2'|'r3'|'sample']}` : 'none',
                  paddingLeft: isDriver(key) ? 'calc(3px + 0.75rem)' : '0.75rem',
                }}
                value={formatValue(volumes[key], precision)}
                onChange={e => handleChange(key, e.target.value)}
                onFocus={() => !isDriver(key) && volumes[key] > 0 && handleDriverClick(key)}
                disabled={isDriver(key) && mode !== 'free'}
                aria-label={REAGENT_LABELS[key]}
              />
              {isDriver(key) && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-accent)] font-mono text-xs">
                  DRIVER
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {showTotal && (
        <div className="pt-3 border-t border-[var(--color-border)]">
          <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-muted)] mb-1.5">
            Total Volume
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="0.1"
              className={`w-full py-2.5 px-3 rounded-[var(--radius-sm)] border bg-[var(--color-surface2)] text-[var(--color-text)] font-mono text-base ${
                isDriver('total') ? 'border-[var(--color-accent)] bg-[var(--color-accent-dim)]' : 'border-[var(--color-border)]'
              }`}
              value={result ? formatValue(result.volumes.total, precision) : '0'}
              onChange={() => handleDriverClick('total')}
              onFocus={() => !isDriver('total') && handleDriverClick('total')}
              disabled={!isDriver('total')}
              aria-label="Total volume"
            />
            {isDriver('total') && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-accent)] font-mono text-xs">
                DRIVER
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}