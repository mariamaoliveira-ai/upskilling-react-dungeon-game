import { GameState, type Card } from '../game/types';
import CalculateScore from '../game/calculateScore';

const INITIAL_BALANCE = 500;
const INITIAL_BET = 10;

export type GamePageState = {
  gameState: GameState;
  playerHand: Card[];
  dealerHand: Card[];
  bet: number;
  balance: number;
};

export type GameAction =
  | {
      type: 'PLACE_BET';
      payload: {
        bet: number;
        playerHand: Card[];
        dealerHand: Card[];
      };
    }
  | { type: 'PLAYER_HIT'; payload: Card }
  | { type: 'PLAYER_DOUBLE_DOWN'; payload: Card }
  | { type: 'PLAYER_STAND' }
  | { type: 'DEALER_DRAW'; payload?: { card?: Card } }
  | { type: 'SETTLE_ROUND'; payload: { balance: number } }
  | { type: 'RESET_ROUND' };

export function createInitialGameState(balance = INITIAL_BALANCE): GamePageState {
  return {
    gameState: GameState.Initial,
    playerHand: [],
    dealerHand: [],
    bet: INITIAL_BET,
    balance,
  };
}

export function gameReducer(state: GamePageState, action: GameAction): GamePageState {
  switch (action.type) {
    case 'PLACE_BET':
      return {
        ...state,
        gameState: GameState.PlayerTurn,
        playerHand: action.payload.playerHand,
        dealerHand: action.payload.dealerHand,
        bet: action.payload.bet,
        balance: state.balance - action.payload.bet,
      };
    case 'PLAYER_HIT': {
      const playerHand = [...state.playerHand, action.payload];

      return {
        ...state,
        playerHand,
        gameState:
          CalculateScore.calculate(playerHand) > 21
            ? GameState.DealerTurn
            : GameState.PlayerTurn,
      };
    }
    case 'PLAYER_DOUBLE_DOWN':
      return {
        ...state,
        gameState: GameState.DealerTurn,
        playerHand: [...state.playerHand, action.payload],
        bet: state.bet * 2,
        balance: state.balance - state.bet,
      };
    case 'PLAYER_STAND':
      return {
        ...state,
        gameState: GameState.DealerTurn,
      };
    case 'DEALER_DRAW': {
      const revealedHand = state.dealerHand.map((card) => ({
        ...card,
        turned: true,
      }));
      const dealerHand = action.payload?.card
        ? [
            ...revealedHand,
            { ...action.payload.card, turned: true },
          ]
        : revealedHand;

      return {
        ...state,
        dealerHand,
        gameState:
          CalculateScore.calculate(dealerHand) >= 17
            ? GameState.GameOver
            : GameState.DealerTurn,
      };
    }
    case 'SETTLE_ROUND':
      return {
        ...state,
        balance: action.payload.balance,
      };
    case 'RESET_ROUND':
      return createInitialGameState(state.balance);
    default:
      return state;
  }
}
