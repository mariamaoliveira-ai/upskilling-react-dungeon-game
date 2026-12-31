import { describe, expect, it } from 'vitest';
import { GameState, type Card } from '../game/types';
import { createInitialGameState, gameReducer } from './GameActions';

const playerCards: Card[] = [
  { suit: 'spades', rank: '10', turned: true },
  { suit: 'hearts', rank: '7', turned: true },
];

const dealerCards: Card[] = [
  { suit: 'clubs', rank: '9', turned: true },
  { suit: 'diamonds', rank: '6', turned: false },
];

describe('gameReducer', () => {
  it('places a bet and deals a new round atomically', () => {
    const state = createInitialGameState();

    const nextState = gameReducer(state, {
      type: 'PLACE_BET',
      payload: {
        bet: 50,
        playerHand: playerCards,
        dealerHand: dealerCards,
      },
    });

    expect(nextState).toEqual({
      gameState: GameState.PlayerTurn,
      playerHand: playerCards,
      dealerHand: dealerCards,
      bet: 50,
      balance: 450,
    });
    expect(state).toEqual(createInitialGameState());
  });

  it('adds a card to the player hand and sends a bust to the dealer turn', () => {
    const state = {
      ...createInitialGameState(),
      gameState: GameState.PlayerTurn,
      playerHand: [
        { suit: 'spades', rank: '10', turned: true } as Card,
        { suit: 'hearts', rank: '8', turned: true } as Card,
      ],
    };

    const nextState = gameReducer(state, {
      type: 'PLAYER_HIT',
      payload: { suit: 'clubs', rank: '5', turned: true },
    });

    expect(nextState.playerHand).toHaveLength(3);
    expect(nextState.gameState).toBe(GameState.DealerTurn);
  });

  it('charges the second bet and ends the player turn after doubling down', () => {
    const state = {
      ...createInitialGameState(),
      gameState: GameState.PlayerTurn,
      playerHand: playerCards,
      bet: 40,
      balance: 460,
    };

    const nextState = gameReducer(state, {
      type: 'PLAYER_DOUBLE_DOWN',
      payload: { suit: 'clubs', rank: '4', turned: true },
    });

    expect(nextState).toMatchObject({
      gameState: GameState.DealerTurn,
      bet: 80,
      balance: 420,
    });
    expect(nextState.playerHand).toHaveLength(3);
  });

  it('moves from the player turn to the dealer turn on stand', () => {
    const state = {
      ...createInitialGameState(),
      gameState: GameState.PlayerTurn,
    };

    expect(gameReducer(state, { type: 'PLAYER_STAND' }).gameState).toBe(
      GameState.DealerTurn,
    );
  });

  it('reveals the dealer hand and ends the round at 17 or more', () => {
    const state = {
      ...createInitialGameState(),
      gameState: GameState.DealerTurn,
      dealerHand: dealerCards,
    };

    const nextState = gameReducer(state, {
      type: 'DEALER_DRAW',
      payload: { card: { suit: 'spades', rank: '2', turned: true } },
    });

    expect(nextState.dealerHand.every((card) => card.turned)).toBe(true);
    expect(nextState.dealerHand).toHaveLength(3);
    expect(nextState.gameState).toBe(GameState.GameOver);
  });

  it('settles the round and resets to the initial phase without losing winnings', () => {
    const state = {
      ...createInitialGameState(),
      gameState: GameState.GameOver,
      playerHand: playerCards,
      dealerHand: dealerCards,
      bet: 50,
      balance: 450,
    };

    const settledState = gameReducer(state, {
      type: 'SETTLE_ROUND',
      payload: { balance: 550 },
    });
    const resetState = gameReducer(settledState, { type: 'RESET_ROUND' });

    expect(settledState.balance).toBe(550);
    expect(resetState).toEqual(createInitialGameState(550));
  });
});
