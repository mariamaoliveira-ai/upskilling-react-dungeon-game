import CardSlot from "../CardSlot/CardSlot";
import type { Card } from "../../../game/types";
import CalculateScore from "../../../game/calculateScore";

export default function HandSection({ playerTitle, cards, isDealer }: { playerTitle: string, cards: Card[], isDealer: boolean }) {

    function buildCards() {
        if (cards.length === 0) {
            return (
                <>
                    <CardSlot card={null} />
                    <CardSlot card={null} />
                </>
            );
        }
        return (
            cards.map(card => <CardSlot key={card.suit + card.rank} card={card} />)
        );
    }

    function showScore(cards: Card[]) {
        if (cards.length === 0) {
            return '—';
        }

        const hasHiddenDealerCard = isDealer && cards.some(card => !card.turned);
        return CalculateScore.calculate(cards) + (hasHiddenDealerCard ? ' + ?' : '');
    }

    const handClass = "text-center my-[23px]"
    const handLabelClass = "flex justify-center items-center gap-[12px] mb-[14px] text-[#c7d4c8] text-[10px] tracking-[.16em] uppercase"
    const scoreClass = "text-[12px] text-[#f1e8d2] font-medium tracking-normal border border-[#ffffff22] rounded-[3px] py-[3px] px-[8px]"
    const cardsContainerClass = "flex justify-center items-center gap-[10px] min-h-[137px]"
    const hasHiddenDealerCard = isDealer && cards.some(card => !card.turned)

    return (
        <div className={handClass}>

            <div className={handLabelClass}>
                {playerTitle}<span className={scoreClass}>{showScore(cards)}</span>
            </div>

            <div aria-label="Cards" className={cardsContainerClass}>
                {buildCards()}
            </div>
        </div>
    );
}