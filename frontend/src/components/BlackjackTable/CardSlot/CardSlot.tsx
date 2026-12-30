import type { Card } from "../types";

const cardBaseClassName = "w-[91px] h-[130px] rounded-md border font-serif shrink-0 shadow-[0_6px_14px_#0003] text-left";
const BLACK_SUIT_COLOR = "#263b31";
const RED_SUIT_COLOR = "#a34739";

export default function CardSlot({ isTurned = true, card }: { card: Card | null, isTurned?: boolean }) {

    function returnEmptyCard() {

        const suitSymbol = "♠";
        const emptyCardClassName = `${cardBaseClassName} border-dashed border-[#ffffff24] text-3xl grid place-items-center text-[#ffffff30] `;
        return (
            <div id="card-slot" aria-label="Card slot" className={emptyCardClassName} >
                {suitSymbol}
            </div>
        );
    }

    function returnNotTurnedCard() {
        const cardsymbol = "♜";
        const cardNotTurnedClassName = `${cardBaseClassName} relative bg-[#22382e] bg-[repeating-linear-gradient(45deg,transparent_0_5px,#d8b66a15_5px_6px)] border-[3px] border-[#dfd4b8]`;
        const cardBeforeClassName = "before:content-[''] before:absolute before:inset-[6px] before:border before:border-[#d8b66a80] before:rounded-[2px]";
        const insideSpanClassName = "absolute inset-0 grid place-items-center text-3xl text-[#d8b66a]";
        
        return (
            <div id="card-slot" aria-label="Card slot" className={`${cardNotTurnedClassName} ${cardBeforeClassName}`}>
                <span className={insideSpanClassName}>{cardsymbol}</span>
            </div>
        );
    }

    function returnCard(card: Card) {
        const suitSymbol = card.suit === "spades" ? "♠" : card.suit === "hearts" ? "♥" : card.suit === "diamonds" ? "♦" : "♣";
        const suitColor = card.suit === "hearts" || card.suit === "diamonds" ? RED_SUIT_COLOR : BLACK_SUIT_COLOR;

        const cardNonEmptyClassName = `${cardBaseClassName} relative bg-[#f1ecde] border-[#fff9] shadow-[0_6px_14px_#0003]`;
        const cardMiddleSuitClassName = "absolute inset-0 grid place-items-center text-[43px]";
        const cornerClassName = "absolute top-2 left-[9px] text-xl leading-[0.95] text-center";
        const smallClassName = "block text-[13px] mt-[3px]";
        const cornerBottomClassName = `${cornerClassName} rotate-180 bottom-[8px] right-[9px] top-auto left-auto`;

        return (
            <div id="card-slot" aria-label="Card slot" className={cardNonEmptyClassName} style={{ color: suitColor }}>
                <span className={cornerClassName}>{card.rank}<small className={smallClassName}>{suitSymbol}</small></span>
                <span className={cardMiddleSuitClassName}>{suitSymbol}</span>
                <span className={cornerBottomClassName}>{card.rank}<small className={smallClassName}>{suitSymbol}</small></span>
            </div>
        );
    }

    return (
        <>
            {isTurned
                ? card ? returnCard(card) : returnEmptyCard()
                : returnNotTurnedCard()}
        </>
    );
}