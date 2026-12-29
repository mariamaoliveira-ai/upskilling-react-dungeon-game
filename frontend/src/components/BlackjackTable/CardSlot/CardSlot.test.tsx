import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';
import CardSlot from './CardSlot';

describe('CardSlot', () => {
  it('shows a placeholder when no card is provided', () => {
  render(<CardSlot card={null} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('♠');
    expect(slot).toHaveClass('border-dashed');
  });

  it('shows the rank and suit for a dealt card', () => {
    render(<CardSlot card={{ suit: 'spades', rank: 'A' }} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('A');
    expect(slot).toHaveTextContent('♠');
    expect(slot).toHaveStyle({ color: '#263b31' });
  });

  it('shows back of the card', () => {
    render(<CardSlot isTurned={false} card={null} />);

    const slot = screen.getByLabelText('Card slot');
    expect(slot).toHaveTextContent('♜');
  });
});
