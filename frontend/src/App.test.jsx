import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App Smoke Tests', () => {
  it('renders Dungeon Deck title', () => {
    render(<App />);
    const titleElement = screen.getByRole('heading', { name: /Dungeon Deck/i });
    expect(titleElement).toBeInTheDocument();
  });
});
