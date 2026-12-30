import type { Card } from './types';

class Deck{
  cards: Card[] = [];

  constructor() {
    const suits = ["spades", "hearts", "diamonds", "clubs"];
    const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    for (const suit of suits) {
      for (const rank of ranks) {
        this.cards.push({ suit, rank, turned: true } as Card);
      }
    }
  }

  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  draw() {
    return this.cards.pop();
  }
}

export default Deck;