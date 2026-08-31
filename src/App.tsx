import { useCalculatorStore } from './store/CalculatorContext';
import { useKeyboard } from './hooks/useKeyboard';
import { Layout } from './components/Layout';
import { ModeSelector } from './components/ModeSelector';
import { VolumeInputs } from './components/VolumeInputs';
import { RatioEditor } from './components/RatioEditor';
import { ConcentrationPanel } from './components/ConcentrationPanel';
import { PrecisionControls } from './components/PrecisionControls';
import { SummarySidebar } from './components/SummarySidebar';
import { PresetManager } from './components/PresetManager';
import { HistoryPanel } from './components/HistoryPanel';
import { ExportButtons } from './components/ExportButtons';

function Header() {
  return (
    <header className="mb-10 animate-fade-down">
      <div className="pill inline-flex items-center gap-2 bg-[var(--color-accent-dim)] border-[var(--color-accent-border)] rounded-full px-4 py-1.5 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse-subtle" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)]">
          SmartDilute
        </span>
      </div>
      <h1 className="font-mono text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-2">
        Reagent <em>Calculator</em>
      </h1>
      <p className="sub text-[var(--color-muted)] text-base">
        Professional dilution calculator for laboratory workflows
      </p>
    </header>
  );
}

function MainContent() {
  const { state, dispatch } = useCalculatorStore();
  const { currentInput: input } = state;
  const { mode } = input;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 lg:gap-8">
      <div className="space-y-4">
        <ModeSelector mode={mode} onChange={m => dispatch({ type: 'SET_MODE', payload: m })} />

        <VolumeInputs />

        {mode === 'ratio' && <RatioEditor />}

        {mode === 'concentration' && <ConcentrationPanel />}

        <PrecisionControls />
      </div>

      <div className="space-y-4 lg:sticky lg:top-4">
        <SummarySidebar />
        <PresetManager />
        <HistoryPanel />
        <ExportButtons />
      </div>
    </div>
  );
}

export default function App() {
  useKeyboard();
  return (
    <Layout>
      <Header />
      <MainContent />
    </Layout>
  );
}