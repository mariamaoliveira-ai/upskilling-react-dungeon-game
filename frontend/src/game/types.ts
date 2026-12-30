export type Card = {
  suit: "spades" | "hearts" | "diamonds" | "clubs";
  rank: "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";
  turned: boolean;
};

export enum GameState {
  Initial = "initial",
  PlayerTurn = "playerTurn",
  DealerTurn = "dealerTurn",
  GameOver = "gameOver",
}

export type PlayerAction = "hit" | "stand" | "doubleDown";

export type TurnOutcome = "playerBlackjack" | "dealerBlackjack" | "push" | "playerWin" | "dealerWin" | "bust" | "ongoingPlayerTurn" | "ongoingDealerTurn";


