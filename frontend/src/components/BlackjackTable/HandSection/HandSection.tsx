import CardSlot from "../CardSlot/CardSlot";
import type { Card } from "../types";

export default function HandSection({ playerTitle, score, cards }: { playerTitle: string, score: number, cards: Card[] }) {

    function buildCards() {
        if (cards.length === 0) {
            return (
                <>
                    <CardSlot card={null} />
                    <CardSlot card={null} />
                </>
            );
        }
        if (cards.length === 1) {
            return (
                <>
                    <CardSlot card={cards[0]} />
                    <CardSlot card={null} isTurned={false} />
                </>
            );
        }
        if (cards.length >= 2) {
            return (
                cards.map(card => <CardSlot key={card.suit + card.rank} card={card} />)
            );
        }
    }

    return (
        <div>
            <div>{playerTitle}<span>Score: {score}</span></div>
            <div aria-label="Cards">
                {buildCards()}
            </div>
        </div>
    );
}