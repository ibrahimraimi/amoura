import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AmouraCoupleGame from '@/app/page';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe('AmouraCoupleGame Integration', () => {
  it('renders the application title', () => {
    render(<AmouraCoupleGame />);
    expect(screen.getByText('Amoura')).toBeDefined();
  });

  it('navigates through tabs', () => {
    render(<AmouraCoupleGame />);
    
    // Check if "Play Cards" is default
    expect(screen.getByText(/Customize Your Experience/i)).toBeDefined();

    // Navigate to Timeline
    const timelineButton = screen.getByRole('button', { name: /Timeline/i });
    if (timelineButton) {
      fireEvent.click(timelineButton);
      expect(screen.getByText(/Relationship Timeline/i)).toBeDefined();
    }
  });

  it('interacts with the card game', () => {
    render(<AmouraCoupleGame />);
    
    // Initial card setup
    const nextButton = screen.getByText('Next Card');
    fireEvent.click(nextButton);
    
    const startTimerButton = screen.getByText(/Start/i);
    fireEvent.click(startTimerButton);
  });
});
