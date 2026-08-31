import { expect, vi } from 'vitest';
import '@testing-library/jest-dom';

vi.mock('jspdf', () => ({
  default: class MockJsPDF {
    save = vi.fn();
    text = vi.fn();
    setFont = vi.fn();
    setFontSize = vi.fn();
    setTextColor = vi.fn();
    internal = { pageSize: { getWidth: () => 210 } };
  },
}));