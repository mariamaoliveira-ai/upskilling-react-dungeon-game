import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import GamePage from './GamePage';

describe('GamePage', () => {
  describe('initial state (before betting)', () => {
    it('shows the table prompting the player to place a bet', () => {
      render(<GamePage />);

      expect(screen.getByText('Place your bet to begin.')).toBeVisible();
      expect(screen.getByText('Dealer')).toBeVisible();
      expect(screen.getByText('Your hand')).toBeVisible();
    });

    it('shows the balance and a deal button, without player actions', () => {
      render(<GamePage />);

      expect(screen.getByText('500')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Deal cards' })).toBeEnabled();
      expect(screen.queryByRole('button', { name: 'Hit' })).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Stand' })).not.toBeInTheDocument();
    });

    it('disables dealing when the bet is below the minimum', async () => {
      render(<GamePage />);

      const input = screen.getByLabelText(/Bet/);
      await userEvent.clear(input);
      await userEvent.type(input, '5');

      expect(screen.getByText('Bet must be at least 10 chips.')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Deal cards' })).toBeDisabled();
    });

    it('disables dealing when the bet exceeds the balance', async () => {
      render(<GamePage />);

      const input = screen.getByLabelText(/Bet/);
      await userEvent.clear(input);
      await userEvent.type(input, '501');

      expect(screen.getByText('Bet exceeds available balance.')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Deal cards' })).toBeDisabled();
    });
  });

  describe('start the game and play the player turn', () => {
    it('deals two cards each and shows Hit/Stand/Double down after a valid bet (playerTurn)', async () => {
      render(<GamePage />);

      const betInput = screen.getByRole('spinbutton', { name: /bet/i });
      await userEvent.clear(betInput);
      await userEvent.type(betInput, '50');
      await userEvent.click(screen.getByRole('button', { name: /deal cards/i }));

      expect(screen.getByText('450')).toBeVisible();
      expect(screen.getByText('Your turn.')).toBeVisible();
      expect(screen.queryByText('Place your bet to begin.')).not.toBeInTheDocument();

      const [dealerCards, playerCards] = screen.getAllByLabelText('Cards');
      const dealerSlots = within(dealerCards).getAllByLabelText('Card slot');
      const playerSlots = within(playerCards).getAllByLabelText('Card slot');
      expect(dealerSlots).toHaveLength(2);
      expect(playerSlots).toHaveLength(2);
      expect(within(dealerCards).getByText('♜')).toBeVisible();
      expect(within(playerCards).queryByText('♜')).not.toBeInTheDocument();

      expect(screen.getByRole('button', { name: 'Hit' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Stand' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Double down' })).toBeVisible();
    });
  });

  // GamePage currently hardcodes gameState="initial"; enable these once state is wired up.
  describe('later states', () => {

    it.todo('reveals the dealer hand and hides player actions after Stand (dealerTurn)');
    it.todo('shows the outcome and lets the player start a new round (gameOver)');
    it.todo('deducts the bet from the balance when cards are dealt');
  });
});
