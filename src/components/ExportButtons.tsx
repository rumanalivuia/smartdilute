import { useCalculatorStore } from '../store/CalculatorContext';
import { Download, FileText } from 'lucide-react';
import { formatValue } from '../engine/precision';
import { REAGENT_KEYS } from '../types';
import { jsPDF } from 'jspdf';

export function ExportButtons() {
  const { state } = useCalculatorStore();
  const { currentResult: result, currentInput: input } = state;

  const exportCSV = () => {
    if (!result) return;

    const headers = ['Mode', 'Reagent', 'Volume', 'Percentage', 'Precision', 'Rounding'];
    const rows = REAGENT_KEYS.map(key => [
      input.mode,
      key.toUpperCase(),
      formatValue(result.volumes[key], input.precision),
      `${result.percentages[key].toFixed(1)}%`,
      input.precision.decimals.toString(),
      input.precision.rounding,
    ]);

    rows.push([
      input.mode,
      'TOTAL',
      formatValue(result.volumes.total, input.precision),
      '100%',
      input.precision.decimals.toString(),
      input.precision.rounding,
    ]);

    rows.push([
      input.mode,
      'DILUTION_FACTOR',
      result.dilutionFactor.toFixed(2) + 'x',
      '',
      '',
      '',
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadBlob(csv, 'text/csv', `smartdilute-${input.mode}-${Date.now()}.csv`);
  };

  const exportPDF = () => {
    if (!result) return;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 20;

    // Title
    doc.setFont('courier', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(0, 229, 195);
    doc.text('SmartDilute Protocol', pageWidth / 2, y, { align: 'center' });
    y += 10;

    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth / 2, y, { align: 'center' });
    y += 15;

    // Mode & Precision
    doc.setFont('courier', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Mode: ${input.mode.toUpperCase()}`, margin, y);
    y += 6;

    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    doc.text(`Precision: ${input.precision.decimals} decimals, ${input.precision.rounding} rounding`, margin, y);
    y += 6;

    if (input.mode === 'ratio' && input.ratio) {
      doc.text(
        `Ratio: ${input.ratio.r1}:${input.ratio.r2}:${input.ratio.r3}:${input.ratio.sample}`,
        margin,
        y
      );
      y += 6;
    }
    if (input.mode === 'concentration') {
      doc.text(
        `Target: ${input.targetConcentration ?? '—'}, Stock: ${input.stockConcentration ?? '—'}`,
        margin,
        y
      );
      y += 6;
    }
    y += 4;

    // Volumes table
    doc.setFont('courier', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(0);
    const colWidths = [35, 30, 30, 30, 35];
    const cols = ['Reagent', 'Volume', 'Percentage', 'Driver', ''];
    let x = margin;
    cols.forEach((col, i) => {
      doc.text(col, x + 2, y);
      x += colWidths[i];
    });
    y += 6;

    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    REAGENT_KEYS.forEach(key => {
      const vol = result.volumes[key];
      const pct = result.percentages[key];
      const isDriver = input.driverField?.field === key;
      x = margin;
      const vals = [
        key.toUpperCase(),
        formatValue(vol, input.precision),
        `${pct.toFixed(1)}%`,
        isDriver ? 'YES' : '',
        '',
      ];
      vals.forEach((v, i) => {
        doc.text(v, x + 2, y);
        x += colWidths[i];
      });
      y += 5;
    });

    // Total row
    x = margin;
    doc.setFont('courier', 'bold');
    const totalVals = ['TOTAL', formatValue(result.volumes.total, input.precision), '100.0%', '', ''];
    totalVals.forEach((v, i) => {
      doc.text(v, x + 2, y);
      x += colWidths[i];
    });
    y += 8;

    // Summary
    doc.setFont('courier', 'bold');
    doc.setFontSize(10);
    doc.text('Summary', margin, y);
    y += 6;
    doc.setFont('courier', 'normal');
    doc.setFontSize(9);
    doc.text(`Reagent Sum: ${formatValue(result.reagentSum, input.precision)}`, margin, y);
    y += 5;
    doc.text(`Dilution Factor: ${result.dilutionFactor.toFixed(2)}x`, margin, y);
    y += 5;
    doc.text(`Total Volume: ${formatValue(result.volumes.total, input.precision)}`, margin, y);
    y += 15;

    // Footer
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('SmartDilute — Professional Reagent Dilution Calculator', pageWidth / 2, y, { align: 'center' });

    doc.save(`smartdilute-${input.mode}-${Date.now()}.pdf`);
  };

  const downloadBlob = (content: string, mime: string, filename: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!result) return null;

  return (
    <div className="card bg-[var(--color-surface)] border-[var(--color-border)] rounded-[var(--radius)] p-6">
      <div className="ch flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div className="ct flex items-center gap-2 text-[var(--color-muted)] font-mono text-xs uppercase tracking-wide">
          <span style={{ width: 3, height: 14, borderRadius: 2, background: 'var(--color-accent)' }} />
          Export
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface2)] text-[var(--color-text)] text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export CSV
        </button>
        <button
          onClick={exportPDF}
          className="flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-sm hover:opacity-90 transition-opacity"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>
    </div>
  );
}