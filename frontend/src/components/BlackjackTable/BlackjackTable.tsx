import HandSection from "./HandSection/HandSection";
import PlayerOptions, { ButtonOption } from "./PlayerOptions/PlayerOptions";
import { GameState, type Card } from "../../game/types";
import { useState } from "react";
import EndGameModal from "../Modals/EndGameModal";




export default function BlackjackTable({ gameState, playerHand, dealerHand }: { gameState: GameState, playerHand: Card[], dealerHand: Card[] }) {

  const handleHit = () => {
    // Implement hit logic here

  };

  function playerInstructions(gameState: GameState) {
    if (gameState === GameState.Initial) {
      return "Place your bet to begin.";
    }
    if (gameState === GameState.PlayerTurn) {
      return "Your turn.";
    }
    if (gameState === GameState.DealerTurn) {
      return "Dealer draws to 17.";
    }
  }

  const BUTTONS_OPTIONS: ButtonOption[] = [
    { label: 'Hit', details: 'Take a card', function: handleHit },
    { label: 'Stand', details: 'Keep your hand', function: () => {} },
    { label: 'Double down', details: '2× bet · 1 card', function: () => {} }
  ];

  const tableClass = "bg-[radial-gradient(ellipse_at_center,#2e5743_0,#203e30_45%,#172c24_100%)] border border-[#d8b66a55] rounded-[110px_110px_12px_12px] px-[30px] pt-[26px] pb-[22px] shadow-[inset_0_0_0_7px_#0d211966,inset_0_0_0_8px_#d8b66a15]";
  const tableTextMiddleClass = "border-y border-[#ffffff15] py-3 text-center text-[#a0afa4] text-xs";
  const tableTextBottomClass = "text-center text-[#afc5b5] text-[10px] mt-[15px]";

  return (
    <section className={tableClass}>
      <HandSection playerTitle="Dealer" cards={dealerHand} isDealer={true} />

      <div className={tableTextMiddleClass}>Beat the dealer. Stay at 21 or below.</div>

      <HandSection playerTitle="Your hand" cards={playerHand} isDealer={false} />

      {gameState === GameState.PlayerTurn && <PlayerOptions buttonDescription={BUTTONS_OPTIONS} />}
      
      <p className={tableTextBottomClass}>{playerInstructions(gameState)}</p>

    </section>

  );
}