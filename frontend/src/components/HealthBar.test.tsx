import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HealthBar } from './HealthBar';

describe('HealthBar', () => {
  it('shows current/max HP, Block and current/max Energy', () => {
    render(<HealthBar hp={37} hp_max={50} block={5} energy={2} energy_max={3} name={'Player'} />);

    expect(screen.getByText('Player')).toBeInTheDocument();
    expect(screen.getByText('HP: 37/50')).toBeInTheDocument();
    expect(screen.getByText('Block: 5')).toBeInTheDocument();
    expect(screen.getByText('Energy: 2/3')).toBeInTheDocument();
  });
});
