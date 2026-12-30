import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import BlackjackTable from './BlackjackTable';
import { GameState } from '../../game/types';

describe('BlackjackTable', () => {
  it('shows two empty card slots for each hand before the game begins', () => {
    render(<BlackjackTable gameState={GameState.Initial} playerHand={[]} dealerHand={[]} />);

    expect(screen.getByText('Beat the dealer. Stay at 21 or below.')).toBeVisible();
    expect(screen.getByText('Place your bet to begin.')).toBeVisible();
    expect(screen.getByText('Dealer')).toBeVisible();
    expect(screen.getByText('Your hand')).toBeVisible();
    
    const scores = screen.getAllByText('—');
    expect(scores).toHaveLength(2);
    for (const score of scores) {
      expect(score).toBeVisible();
    }
    
    const hands = screen.getAllByLabelText('Cards');
    expect(hands).toHaveLength(2);

    for (const hand of hands) {
      const slots = within(hand).getAllByLabelText('Card slot');

      expect(slots).toHaveLength(2);
      expect(slots[0]).toHaveTextContent('♠');
      expect(slots[1]).toHaveTextContent('♠');
    }
  });

  it('shows player actions and keeps one dealer card face down during the player turn', () => {
    render(
      <BlackjackTable
        gameState={GameState.PlayerTurn}
        playerHand={[
          { suit: 'hearts', rank: 'Q', turned: true }, 
          { suit: 'diamonds', rank: '5', turned: true }
        ]}
        dealerHand={[
          { suit: 'clubs', rank: '8', turned: true },
          { suit: 'spades', rank: 'A', turned: false },
        ]}
      />,
    );

    expect(screen.getByText('Your turn.')).toBeVisible();
    expect(screen.getByText('Beat the dealer. Stay at 21 or below.')).toBeVisible();
    expect(screen.getByText('Dealer')).toBeVisible();
    expect(screen.getByText('8 + ?')).toBeVisible();
    expect(screen.getByText('Your hand')).toBeVisible();
    expect(screen.getByText('15')).toBeVisible();

    expect(screen.getByRole('button', { name: 'Hit' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Stand' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Double down' })).toBeVisible();

    const [dealerCards] = screen.getAllByLabelText('Cards');
    expect(within(dealerCards).getByText('♜')).toBeVisible();
  });

  it('opens the result dialog when the player clicks Hit', async () => {
    render(
      <BlackjackTable
        gameState={GameState.PlayerTurn}
        playerHand={[]}
        dealerHand={[]}
      />,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Hit' }));

    expect(screen.getByRole('dialog')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Push.' })).toBeVisible();
  });

  it('reveals all dealer cards and hides player actions during the dealer turn', () => {
    render(
      <BlackjackTable
        gameState={GameState.DealerTurn}
        playerHand={[
          { suit: 'hearts', rank: 'Q', turned: true }, 
          { suit: 'diamonds', rank: '5', turned: true }
        ]}
        dealerHand={[
          { suit: 'clubs', rank: '8', turned: true },
          { suit: 'spades', rank: '10', turned: true },
        ]}
      />,
    );

    expect(screen.getByText('Dealer draws to 17.')).toBeVisible();
    expect(screen.getByText('Beat the dealer. Stay at 21 or below.')).toBeVisible();
    expect(screen.getByText('Dealer')).toBeVisible();
    expect(screen.getByText('18')).toBeVisible();
    expect(screen.getByText('Your hand')).toBeVisible();
    expect(screen.getByText('15')).toBeVisible();

    expect(screen.queryByRole('button', { name: 'Hit' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Stand' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Double down' })).not.toBeInTheDocument();

    const [dealerCards] = screen.getAllByLabelText('Cards');
    const dealerSlots = within(dealerCards).getAllByLabelText('Card slot');
    expect(dealerSlots).toHaveLength(2);
    expect(dealerSlots[0]).toHaveTextContent('8');
    expect(dealerSlots[0]).toHaveTextContent('♣');
    expect(dealerSlots[1]).toHaveTextContent('10');
    expect(dealerSlots[1]).toHaveTextContent('♠');
    expect(within(dealerCards).queryByText('♜')).not.toBeInTheDocument();
  });
});