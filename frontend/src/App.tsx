import React from 'react';
import { HealthBar } from './components/HealthBar';
import CharacterDisplay from './components/CharacterDisplay';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-5 text-slate-100 sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.12),transparent_40%)]" />

      <main className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col gap-6">
        <header className="flex items-center justify-between border-b border-amber-200/10 pb-4">
          <h1 className="text-2xl font-black tracking-[0.2em] text-amber-100 sm:text-4xl">
            Dungeon Game
          </h1>

          <span className="rounded-full border border-amber-300/20 bg-amber-300/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-200">
            Floor 1
          </span>
        </header>

        <section className="relative grid flex-1 items-end gap-6 rounded-3xl border border-amber-100/10 bg-slate-900/50 p-4 shadow-2xl shadow-black/40 sm:p-8 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col items-center gap-4">
            <CharacterDisplay name="Player" />

            <div className="w-full max-w-xs">
              <HealthBar
                name="Player"
                hp={50}
                hp_max={50}
                block={0}
                energy={3}
                energy_max={3}
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <CharacterDisplay name="Goblin" />

            <div className="w-full max-w-xs">
              <HealthBar
                name="Goblin"
                hp={10}
                hp_max={10}
                block={0}
                energy={0}
                energy_max={0}
              />
            </div>
          </div>

          
        </section>

        <section
          aria-label="Player hand"
          className="min-h-28 rounded-2xl border border-dashed border-slate-700 bg-slate-900/70 p-4"
        >
          {/* Hand component goes here */}
        </section>
      </main>
    </div>
  );
}
