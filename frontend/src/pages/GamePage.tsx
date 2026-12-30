import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import BlackjackTable from '../components/BlackjackTable/BlackjackTable';
import BettingPanel from '../components/BettingPanel/BettingPanel';
import { GameState, type Card } from '../game/types';
import Deck from '../game/deck';

const INITIAL_BALANCE = 500;

export default function GamePage() {

    const deck = new Deck();

    const [gameState, setGameState] = useState<GameState>(GameState.Initial);
    const [playerHand, setPlayerHand] = useState<Card[]>([]);
    const [dealerHand, setDealerHand] = useState<Card[]>([]);
    const [bet, setBet] = useState<number>(10);
    const [balance, setBalance] = useState<number>(INITIAL_BALANCE);

    const handlePlaceBet = (bet: number) => {
        setBet(bet);
        setBalance((prevBalance) => prevBalance - bet);
        setGameState(GameState.PlayerTurn);
        const playerCards = [deck.draw(), deck.draw()];
        const dealerCards = [deck.draw(), deck.draw()];
        dealerCards[1] = { ...dealerCards[1], turned: false };
        setPlayerHand((prevHand) => [...prevHand, ...playerCards]);
        setDealerHand((prevHand) => [...prevHand, ...dealerCards]);
    };

    const handleViewResult = () => {
        setGameState(GameState.GameOver);
    };

    return (
        <div className="text-white font-sans bg-[#111815] min-h-screen px-12">
            <Navbar />
            <main className=" py-8 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8">
                        <BlackjackTable gameState={gameState} playerHand={playerHand} dealerHand={dealerHand} />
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