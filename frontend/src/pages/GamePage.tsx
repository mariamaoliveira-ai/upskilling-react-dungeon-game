import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import BlackjackTable from '../components/BlackjackTable/BlackjackTable';
import BettingPanel from '../components/BettingPanel/BettingPanel';
import { GameState, type Card, type PlayerAction } from '../game/types';
import Deck from '../game/deck';
import { useBlackjack } from '../game/useBlackjack';

const INITIAL_BALANCE = 500;

export default function GamePage() {

    const deck = new Deck();

    const { gameState, startRound, stand, viewResult } = useBlackjack();
    const [playerHand, setPlayerHand] = useState<Card[]>([]);
    const [dealerHand, setDealerHand] = useState<Card[]>([]);
    const [bet, setBet] = useState<number>(10);
    const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
    const handlePlaceBet = (bet: number) => {
        setBet(bet);
        setBalance((prevBalance) => prevBalance - bet);
        const playerCards = [deck.draw(), deck.draw()];
        const dealerCards = [deck.draw(), deck.draw()];
        dealerCards[1] = { ...dealerCards[1], turned: false };
        setPlayerHand((prevHand) => [...prevHand, ...playerCards]);
        setDealerHand((prevHand) => [...prevHand, ...dealerCards]);
        startRound();
    };

    const handleViewResult = () => {
        viewResult();
    };

    const handlePlayerAction = (action: PlayerAction) => {
        if (action === 'hit') {
            setPlayerHand((prevHand) => [...prevHand, deck.draw()]);
        }

        if (action === 'doubleDown') {
            setPlayerHand((prevHand) => [...prevHand, deck.draw()]);
            setBalance((prevBalance) => prevBalance - bet);
            setBet((prevBet) => prevBet * 2);
            stand();
        }

        if (action === 'stand') {
            stand();
        }
    };

    return (
        <div className="text-white font-sans bg-[#111815] min-h-screen px-12">
            <Navbar />
            <main className=" py-8 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8">
                        <BlackjackTable
                            gameState={gameState}
                            playerHand={playerHand}
                            dealerHand={dealerHand}
                            onPlayerAction={handlePlayerAction}
                        />
                    </div>
                    <div className="lg:col-span-4">
                        <BettingPanel
                            bet={bet}
                            gameState={gameState}
                            balance={balance}
                            onPlaceBet={handlePlaceBet}
                            onViewResult={handleViewResult}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}