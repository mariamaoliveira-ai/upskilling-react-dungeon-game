import { useState } from 'react';
import { GameState } from './types';

export function useBlackjack() {
  const [gameState, setGameState] = useState(GameState.Initial);

  const startRound = () => {
    setGameState(GameState.PlayerTurn);
  };

  const stand = () => {
    setGameState(GameState.DealerTurn);
  };

  const endRound = () => {
    setGameState(GameState.GameOver);
  };

  const resetRound = () => {
    setGameState(GameState.Initial);
  };

  return { gameState, startRound, stand, endRound, resetRound };
}