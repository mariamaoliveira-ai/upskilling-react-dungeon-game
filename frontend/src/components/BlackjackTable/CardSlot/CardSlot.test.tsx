import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';
import CardSlot from './CardSlot';
import type { Card } from '../../../game/types';

describe('CardSlot', () => {
  it('shows a placeholder when no card is provided', () => {
  render(<CardSlot card={null} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('♠');
    expect(slot).toHaveClass('border-dashed');
  });

  it('shows the rank and suit for a dealt card', () => {
    const cardTurned: Card = { suit: 'spades', rank: 'A', turned: true };
    render(<CardSlot card={cardTurned} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('A');
    expect(slot).toHaveTextContent('♠');
    expect(slot).toHaveStyle({ color: '#263b31' });
  });

  it('shows back of the card', () => {
    const notTurnedCard: Card = { suit: 'spades', rank: 'A', turned: false };
    render(<CardSlot card={notTurnedCard} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('♜');
  });
});
