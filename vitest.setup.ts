import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock next/font/google
vi.mock('next/font/google', () => ({
  Lovers_Quarrel: () => ({
    className: 'mock-lovers-quarrel',
    variable: '--font-love-light',
    style: { fontFamily: 'Lovers Quarrel' },
  }),
  Inter: () => ({
    className: 'mock-inter',
    variable: '--font-inter',
    style: { fontFamily: 'Inter' },
  }),
}));
