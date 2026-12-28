import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CharacterDisplay from './CharacterDisplay';

describe('CharacterDisplay', () => {
  it('shows the enemy name and image', () => {
    render(<CharacterDisplay name="Goblin" />);

    expect(screen.getByRole('region', { name: 'Goblin-visuals' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Goblin' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Goblin' })).toHaveAttribute(
      'src',
      '/characters/goblin.png',
    );
  });
});