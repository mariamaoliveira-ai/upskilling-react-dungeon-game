import type { Card } from './types';

class Deck{
  cards: Card[] = [];

  constructor() {
    this.reset();
  }

  reset() {
    this.cards = [];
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
    const card = this.cards.pop();
    if (!card) {
      throw new Error("Cannot draw from an empty deck");
    }
    return card;
  }
}

export default Deck;