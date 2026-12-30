import CardSlot from "../CardSlot/CardSlot";
import type { Card } from "../types";
import CalculateScore from "../calculateScore";

export default function HandSection({ playerTitle, cards }: { playerTitle: string, cards: Card[] }) {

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

    const handClass = "text-center my-[23px]"
    const handLabelClass = "flex justify-center items-center gap-[12px] mb-[14px] text-[#c7d4c8] text-[10px] tracking-[.16em] uppercase"
    const scoreClass = "text-[12px] text-[#f1e8d2] font-medium tracking-normal border border-[#ffffff22] rounded-[3px] py-[3px] px-[8px]"
    const cardsContainerClass = "flex justify-center items-center gap-[10px] min-h-[137px]"

    return (
        <div>
            <div className={handClass}>
                <div className={handLabelClass}>
                    {playerTitle}<span className={scoreClass}>{CalculateScore.calculate(cards)}{cards.length == 1 ? ' + ?' : ''}</span>
                </div>
            </div>
            <div aria-label="Cards" className={cardsContainerClass}>
                {buildCards()}
            </div>
        </div>
    );
}