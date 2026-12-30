class CalculateScore {
    static calculate(cards: { suit: string, rank: string }[]): number {
        let score = 0;
        let aceCount = 0;

        for (const card of cards) {
            if (card.rank === 'A') {
                score += 11;
                aceCount++;
            } else if (['K', 'Q', 'J'].includes(card.rank)) {
                score += 10;
            } else {
                score += parseInt(card.rank);
            }
        }

        while (score > 21 && aceCount > 0) {
            score -= 10;
            aceCount--;
        }

        return score;
    }
}
export default CalculateScore;