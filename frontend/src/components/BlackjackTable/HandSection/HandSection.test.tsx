import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom';
import HandSection from './HandSection';

describe('HandSection', () => {
    it('shows the player details, an two empty slots', () => {
        render(<HandSection playerTitle="Alex"  cards={[]} />);

        expect(screen.getByText('Alex')).toBeVisible();
        expect(screen.getByText('0')).toBeVisible();

        const cards = screen.getByLabelText('Cards');
        const slots = within(cards).getAllByLabelText('Card slot');

        expect(slots).toHaveLength(2);

        const [emptySlot, emptySlot2] = slots;
        expect(emptySlot).toHaveTextContent('♠');  
        expect(emptySlot2).toHaveTextContent('♠');  
    });

    it('shows the player details and one not dealt slot and one dealt card', () => {
        render(<HandSection playerTitle="Alex"  cards={[{ suit: "hearts", rank: "Q" }]} />);

        expect(screen.getByText('Alex')).toBeVisible();
        expect(screen.getByText('10 + ?')).toBeVisible();

        const cards = screen.getByLabelText('Cards');
        const slots = within(cards).getAllByLabelText('Card slot');

        expect(slots).toHaveLength(2);

        const [dealtCard, emptySlot] = slots;
        expect(emptySlot).toHaveTextContent('♜');  
        
        expect(dealtCard).toHaveTextContent('Q');
        expect(dealtCard).toHaveTextContent('♥');
        expect(dealtCard).toHaveStyle({ color: '#a34739' });
    });

    it('shows two dealt cards', () => {
        render(
            <HandSection
                playerTitle="Alex"
                cards={[
                    { suit: 'hearts', rank: 'Q' },
                    { suit: 'spades', rank: '8' },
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