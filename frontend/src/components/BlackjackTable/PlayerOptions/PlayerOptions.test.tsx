import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import PlayerOptions, { ButtonOption } from './PlayerOptions';

const BUTTONS_OPTIONS: ButtonOption[] = [
  { action: 'hit', label: 'Hit', details: 'Take a card' },
  { action: 'stand', label: 'Stand', details: 'Keep your hand' },
  { action: 'doubleDown', label: 'Double down', details: '2× bet · 1 card' }
];

describe('PlayerOptions', () => {
  it('displays a button for each option', () => {
    render(<PlayerOptions buttonDescription={BUTTONS_OPTIONS} onAction={() => {}} />);

    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Hit' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Stand' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Double down' })).toBeVisible();
  });
});