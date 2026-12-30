import React from 'react';
import Navbar from './components/Navbar/Navbar';
import BlackjackTable from './components/BlackjackTable/BlackjackTable';
import BettingPanel from './components/BettingPanel/BettingPanel';
import type { Card } from './components/BlackjackTable/types';

const handDealer: Card[] = [];
const handPlayer: Card[] = [{ suit: "spades", rank: "A", turned: true } as Card, { suit: "hearts", rank: "K", turned: true } as Card, { suit: "diamonds", rank: "5", turned: true } as Card ];

export default function App() {
  return (
    <div className="text-white font-sans bg-[#111815] min-h-screen px-12">
      <Navbar />
      <main className=" py-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <BlackjackTable gameState="initial" playerHand={handPlayer} dealerHand={handDealer} />
          </div>
          <div className="lg:col-span-4">
            <BettingPanel balance={500} />
          </div>
        </div>
      </main>
    </div>
  );
}
