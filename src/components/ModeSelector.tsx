import { CalculationMode } from '../types';

interface ModeSelectorProps {
  mode: CalculationMode;
  onChange: (mode: CalculationMode) => void;
}

const MODES: { key: CalculationMode; label: string; icon: string }[] = [
  { key: 'free', label: 'Free', icon: '✨' },
  { key: 'scale', label: 'Scale', icon: '⚖️' },
  { key: 'ratio', label: 'Ratio', icon: '📐' },
  { key: 'concentration', label: 'Concentration', icon: '🧪' },
];

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="mode-wrap flex gap-2">
      {MODES.map(m => (
        <button
          key={m.key}
          className={`mode-btn flex-1 py-2.5 px-3 rounded-[var(--radius-sm)] border text-xs font-bold uppercase tracking-wide transition-all ${
            mode === m.key
              ? 'border-[var(--color-accent)] bg-[var(--color-accent-dim)] text-[var(--color-accent)]'
              : 'border-[var(--color-border-hi)] bg-[var(--color-surface2)] text-[var(--color-muted)] hover:border-[var(--color-border-hi)]'
          }`}
          onClick={() => onChange(m.key)}
          role="tab"
          aria-selected={mode === m.key}
        >
          <span className="mr-1">{m.icon}</span>
          {m.label}
        </button>
      ))}
    </div>
  );
}