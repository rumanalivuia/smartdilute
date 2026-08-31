import { useState } from 'react';
import { useCalculatorStore } from '../store/CalculatorContext';
import { Plus, Trash2 } from 'lucide-react';

export function PresetManager() {
  const { state, dispatch } = useCalculatorStore();
  const { presets, currentInput: input } = state;
  const [newPresetName, setNewPresetName] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);

  const handleSave = () => {
    const name = newPresetName.trim();
    if (!name) return;
    dispatch({ type: 'ADD_PRESET', payload: { name, input } });
    setNewPresetName('');
  };

  const handleLoad = (id: string) => {
    const preset = presets.find(p => p.id === id);
    if (preset) {
      setSavingId(id);
      dispatch({ type: 'LOAD_PRESET', payload: preset.input });
      setTimeout(() => setSavingId(null), 300);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this preset?')) {
      dispatch({ type: 'DELETE_PRESET', payload: id });
    }
  };

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Presets
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newPresetName}
          onChange={e => setNewPresetName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          placeholder="Preset name"
          className="flex-1 py-2 px-3 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface2)] text-[var(--color-text)] text-sm"
          aria-label="Preset name"
        />
        <button
          onClick={handleSave}
          disabled={!newPresetName.trim()}
          className="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {presets.length === 0 ? (
        <p className="text-xs text-[var(--color-muted)] text-center py-4">No presets saved yet</p>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
          {presets.map(preset => (
            <div key={preset.id} className="flex items-center justify-between p-2 rounded-[var(--radius-sm)] bg-[var(--color-surface2)]">
              <button
                onClick={() => handleLoad(preset.id)}
                className="flex-1 text-left text-sm truncate hover:text-[var(--color-accent)] transition-colors"
                disabled={savingId === preset.id}
              >
                {preset.name}
              </button>
              <button
                onClick={() => handleDelete(preset.id)}
                className="p-1 text-[var(--color-muted)] hover:text-[var(--color-red)] transition-colors"
                aria-label="Delete preset"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}