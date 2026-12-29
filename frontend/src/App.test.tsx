import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App Smoke Tests', () => {
  it.todo('renders Dungeon Deck title');

  // it('renders Dungeon Deck title', () => {
  //   render(<App />);
  //   const titleElement = screen.getByRole('heading', { name: /Dungeon Game/i });
  //   expect(titleElement).toBeInTheDocument();
  // });

//   it('loads the player placeholder and goblin character visual', () => {
//     render(<App />);

//     const player = within(screen.getByRole('region', { name: /player-visuals/i }));
//     expect(player.getByRole('heading', { name: /player/i })).toBeInTheDocument();
//     expect(player.getByRole('img', { name: /player/i })).toHaveAttribute(
//       'src',
//       '/characters/player.png',
//     );

//     const goblin = within(screen.getByRole('region', { name: /goblin-visuals/i }));
//     expect(goblin.getByRole('heading', { name: /goblin/i })).toBeInTheDocument();
//     expect(goblin.getByRole('img', { name: /goblin/i })).toHaveAttribute(
//       'src',
//       '/characters/goblin.png',
//     );
//   });
// });

// describe('Battle screen - player stats', () => {
//   it('shows the player current/max HP, Block and Energy when a battle starts', () => {
//     render(<App />);


//     const player = within(screen.getByRole('region', { name: 'Player' }));
//     expect(player.getByText('Player')).toBeInTheDocument();
//     expect(player.getByText('HP: 50/50')).toBeInTheDocument();
//     expect(player.getByText('Block: 0')).toBeInTheDocument();
//     expect(player.getByText('Energy: 3/3')).toBeInTheDocument();
//   });

//   it('shows the monster HP and Block when a battle starts', () => {
//     render(<App />);

//     const monster = within(screen.getByRole('region', { name: 'Goblin' }));
//     expect(monster.getByText('Goblin')).toBeInTheDocument();
//     expect(monster.getByText('HP: 10/10')).toBeInTheDocument();
//     expect(monster.getByText('Block: 0')).toBeInTheDocument();
//   });
});
