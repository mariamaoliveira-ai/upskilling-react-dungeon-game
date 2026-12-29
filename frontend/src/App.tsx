import React from 'react';
import Navbar from './components/Navbar/Navbar';
import BlackjackTable from './components/BlackjackTable/BlackjackTable';
import BettingPanel from './components/BettingPanel/BettingPanel';


export default function App() {
  return (
    <div className="text-white font-sans bg-[#111815] min-h-screen">
      <Navbar />
      <main className="px-6 py-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <BlackjackTable />
          </div>
          <div className="lg:col-span-4">
            <BettingPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
