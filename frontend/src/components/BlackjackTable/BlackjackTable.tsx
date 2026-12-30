import HandSection from "./HandSection/HandSection";
import PlayerOption from "./PlayerOptions/PlayerOptions";
import type { Card, GameState } from "../../game/types";


export default function BlackjackTable({ gameState, playerHand, dealerHand }: { gameState: GameState, playerHand: Card[], dealerHand: Card[] }) {


  function playerInstructions(gameState: GameState) {
    if (gameState === "initial") {
      return "Place your bet to begin.";
    }
    if (gameState === "playerTurn") {
      return "Your turn.";
    }
    if (gameState === "dealerTurn") {
      return "Dealer draws to 17.";
    }
  }

  const tableClass = "bg-[radial-gradient(ellipse_at_center,#2e5743_0,#203e30_45%,#172c24_100%)] border border-[#d8b66a55] rounded-[110px_110px_12px_12px] px-[30px] pt-[26px] pb-[22px] shadow-[inset_0_0_0_7px_#0d211966,inset_0_0_0_8px_#d8b66a15]";
  const tableTextMiddleClass = "border-y border-[#ffffff15] py-3 text-center text-[#a0afa4] text-xs";
  const tableTextBottomClass = "text-center text-[#afc5b5] text-[10px] mt-[15px]";

  return (
    <section className={tableClass}>
      <HandSection playerTitle="Dealer" cards={dealerHand} isDealer={true} />

      <div className={tableTextMiddleClass}>Beat the dealer. Stay at 21 or below.</div>

      <HandSection playerTitle="Your hand" cards={playerHand} isDealer={false} />

      <p className={tableTextBottomClass}>{playerInstructions(gameState)}</p>

      {gameState === "playerTurn" && <PlayerOption label={['Hit', 'Stand', 'Double down']} />}
    </section>

  );
}