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

  const viewResult = () => {
    setGameState(GameState.GameOver);
  };

  return { gameState, startRound, stand, viewResult };
}