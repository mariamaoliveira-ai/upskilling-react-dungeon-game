import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import Navbar from './Navbar';

describe('Navbar', () => {
  it('shows the Dungeon Deck title, spades symbol, and sandwich menu symbol', () => {
    render(<Navbar />);

    expect(screen.getByRole('link', { name: 'Dungeon Blackjack' })).toBeVisible();
    expect(screen.getByText('♠')).toBeVisible();
    expect(screen.getByText('Dungeon Blackjack')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveTextContent('☰');
  });

  it('shows a slide-out navigation drawer when the sandwich button is clicked', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    expect(screen.queryByRole('navigation', { name: 'Navigation menu' }))
      .not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Menu' }));

    const drawer = screen.getByRole('navigation', { name: 'Navigation menu' });
    expect(drawer).toBeVisible();

    expect(drawer).toContainElement(screen.getByRole('link', { name: 'Play' }));
    expect(drawer).toContainElement(screen.getByRole('link', { name: 'Rules' }));
    expect(drawer).toContainElement(screen.getByRole('link', { name: 'Leaderboard' }));
    expect(drawer).toContainElement(screen.getByRole('link', { name: 'History' }));
    expect(drawer).toContainElement(screen.getByRole('link', { name: 'Log in' }));
    expect(drawer).toContainElement(screen.getByRole('link', { name: 'Screen previews' }));
  });
});
