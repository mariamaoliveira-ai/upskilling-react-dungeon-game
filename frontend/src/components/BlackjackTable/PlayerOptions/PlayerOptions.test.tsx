import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import PlayerOptions from './PlayerOptions';

describe('PlayerOptions', () => {
  it('displays a button for each option', () => {
    render(<PlayerOptions label={['Hit', 'Stand', 'Double down']} />);

    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Hit' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Stand' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Double down' })).toBeVisible();
  });
});