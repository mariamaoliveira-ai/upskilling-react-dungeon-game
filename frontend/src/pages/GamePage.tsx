import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import BlackjackTable from '../components/BlackjackTable/BlackjackTable';
import BettingPanel from '../components/BettingPanel/BettingPanel';
import EndGameModal from '../components/Modals/EndGameModal';
import { GameState, type Card, type PlayerAction } from '../game/types';
import Deck from '../game/deck';
import { useBlackjack } from '../game/useBlackjack';
import CalculateScore from '../game/calculateScore';

const INITIAL_BALANCE = 500;

export default function GamePage() {

    const [deck] = useState(() => new Deck());


    const { gameState, startRound, stand, endRound, resetRound } = useBlackjack();
    const [playerHand, setPlayerHand] = useState<Card[]>([]);
    const [dealerHand, setDealerHand] = useState<Card[]>([]);
    const [bet, setBet] = useState<number>(10);
    const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
    const [modalResult, setModalResult] = useState({
        isOpen: false,
        title: '',
        chips: 0,
        playerScore: 0,
        dealerScore: 0,
        balance: INITIAL_BALANCE,
    });

    useEffect(() => {
        if (gameState !== GameState.DealerTurn) {
            return;
        }

        const timeoutId = setTimeout(handleDealerTurn, 2000);

        return () => clearTimeout(timeoutId);
    }, [dealerHand, gameState]);

    const handlePlaceBet = (bet: number) => {
        setBet(bet);
        setBalance((prevBalance) => prevBalance - bet);
        deck.reset();
        deck.shuffle();
        const playerCards = [deck.draw(), deck.draw()];
        const dealerCards = [deck.draw(), deck.draw()];
        dealerCards[1] = { ...dealerCards[1], turned: false };
        setPlayerHand((prevHand) => [...prevHand, ...playerCards]);
        setDealerHand((prevHand) => [...prevHand, ...dealerCards]);
        startRound();
    };

    const handleViewResult = () => {
        const scorePlayer = CalculateScore.calculate(playerHand);
        const scoreDealer = CalculateScore.calculate(dealerHand);

        const playerHasBlackjack = (scorePlayer === 21 && playerHand.length === 2);
        const dealerHasBlackjack = (scoreDealer === 21 && dealerHand.length === 2);
        let title = '';
        let chips = 0;
        let nextBalance = balance;

        if (dealerHasBlackjack && !playerHasBlackjack) {
            title = 'Dealer Blackjack.';
            chips = -bet;
        } else if (playerHasBlackjack && !dealerHasBlackjack) {
            title = 'Blackjack!';
            chips = bet * 1.5;
            nextBalance = balance + bet * 2.5;
        } else if (playerHasBlackjack && dealerHasBlackjack) {
            title = 'Push.';
            chips = 0;
            nextBalance = balance + bet;
        } else if (scorePlayer > 21) {
            title = 'Bust.';
            chips = -bet;
        } else if (scoreDealer > 21) {
            title = 'You win.';
            chips = bet;
            nextBalance = balance + bet * 2;
        } else if (scoreDealer > scorePlayer) {
            title = 'Dealer wins.';
            chips = -bet;
        } else if (scorePlayer > scoreDealer) {
            title = 'You win.';
            chips = bet;
            nextBalance = balance + bet * 2;
        } else {
            title = 'Push.';
            chips = 0;
            nextBalance = balance + bet;
        }

        setBalance(nextBalance);
        setModalResult({
            isOpen: true,
            title,
            chips,
            playerScore: scorePlayer,
            dealerScore: scoreDealer,
            balance: nextBalance,
        });
    };

    const handlePlayerAction = (action: PlayerAction) => {
        if (action === 'hit') {
            setPlayerHand((prevHand) => {
                const nextHand = [...prevHand, deck.draw()];
                if (CalculateScore.calculate(nextHand) > 21) {
                    stand();
                }
                return nextHand;
            });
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

    const handleCloseModal = () => {
        setModalResult((prevResult) => ({ ...prevResult, isOpen: false }));
        setPlayerHand([]);
        setDealerHand([]);
        setBet(10);
        resetRound();
    };

    const handleDealerTurn = () => {
        setDealerHand((prevHand) => {
            const nextHand = prevHand.map((card) => ({ ...card, turned: true }));
            if (CalculateScore.calculate(nextHand) >= 17) {
                endRound();
                return nextHand;
            }

            const drawnCard = { ...deck.draw(), turned: false };
            return [...nextHand, drawnCard];
        });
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
            <EndGameModal
                isOpen={modalResult.isOpen}
                onClose={handleCloseModal}
                title={modalResult.title}
                chips={modalResult.chips}
                playerScore={modalResult.playerScore}
                dealerScore={modalResult.dealerScore}
                balance={modalResult.balance}
            />
        </div>
    );
}