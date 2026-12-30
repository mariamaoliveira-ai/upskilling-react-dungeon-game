import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';
import HandSection from './HandSection';
import type { Card } from '../../../game/types';

describe('HandSection', () => {
    it('shows the player details, an two empty slots', () => {
        render(<HandSection playerTitle="Alex" cards={[]} isDealer={false} />);

        expect(screen.getByText('Alex')).toBeVisible();
        expect(screen.getByText('—')).toBeVisible();

        const cards = screen.getByLabelText('Cards');
        const slots = within(cards).getAllByLabelText('Card slot');

        expect(slots).toHaveLength(2);

        const [emptySlot, emptySlot2] = slots;
        expect(emptySlot).toHaveTextContent('♠');  
        expect(emptySlot2).toHaveTextContent('♠');  
    });

    it('shows the player details and one not dealt slot and one dealt card', () => {
        const card1: Card = { suit: 'hearts', rank: 'Q', turned: true };
        const card2: Card = { suit: 'spades', rank: 'A', turned: false };

        render(<HandSection playerTitle="Alex" cards={[card1, card2]} isDealer={false} />);

        expect(screen.getByText('Alex')).toBeVisible();
        expect(screen.getByText('10')).toBeVisible();

        const cards = screen.getByLabelText('Cards');
        const slots = within(cards).getAllByLabelText('Card slot');

        expect(slots).toHaveLength(2);

        const [dealtCard, emptySlot] = slots;
        expect(emptySlot).toHaveTextContent('♜');  
        
        expect(dealtCard).toHaveTextContent('Q');
        expect(dealtCard).toHaveTextContent('♥');
        expect(dealtCard).toHaveStyle({ color: '#a34739' });
    });

    it('shows a question mark for the dealer when a card is face down', () => {
        render(
            <HandSection
                playerTitle="Dealer"
                isDealer={true}
                cards={[
                    { suit: 'hearts', rank: 'Q', turned: true },
                    { suit: 'spades', rank: 'A', turned: false },
                ]}
            />,
        );

        expect(screen.getByText('10 + ?')).toBeVisible();
    });

    it('shows two dealt cards', () => {
        render(
            <HandSection
                playerTitle="Alex"
                isDealer={false}
                cards={[
                    { suit: 'hearts', rank: 'Q', turned: true },
                    { suit: 'spades', rank: '8', turned: true },
                ]}
            />,
        );

        expect(screen.getByText('Alex')).toBeVisible();
        expect(screen.getByText('18')).toBeVisible();

        const cards = within(screen.getByLabelText('Cards')).getAllByLabelText('Card slot');
        expect(cards).toHaveLength(2);
        expect(cards[0]).toHaveTextContent('Q');
        expect(cards[0]).toHaveTextContent('♥');
        expect(cards[1]).toHaveTextContent('8');
        expect(cards[1]).toHaveTextContent('♠');
    });
});