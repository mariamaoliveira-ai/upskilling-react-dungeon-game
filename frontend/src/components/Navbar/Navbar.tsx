import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Play', href: '/play' },
  { label: 'Rules', href: '/rules' },
  { label: 'Leaderboard', href: '/leaderboard' },
  { label: 'History', href: '/history' },
  { label: 'Log in', href: '/login' },
  { label: 'Screen previews', href: '/screen-previews' },
] as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleOpenMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  return (
    <>
      <header className="min-h-[96px] flex items-center justify-between gap-[30px] border-b border-[#d8b66a30]">
        <a href="/" className="flex items-center gap-[12px]" aria-label="Dungeon Blackjack">
          <span className='text-3xl text-[#d8b66a]'>♠</span><span className="font-serif text-lg text-[#f1e8d2]">Dungeon Blackjack</span>
        </a>
        <button onClick={handleOpenMenu} aria-label="Menu" className="font-serif text-2xl text-[#d8b66a]">☰</button>
      </header>
      {isMenuOpen && (
        <aside
          className={`fixed top-0 right-0 h-full w-64 bg-[#141e19] border-l border-white/10 p-6 z-50 shadow-[-12px_0_32px_rgba(0,0,0,0.55)] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <nav aria-label="Navigation menu">
            <div className="flex justify-end">
              <button onClick={handleOpenMenu} aria-label="Close menu" className="font-serif text-2xl text-[#d8b66a] mb-4">×</button>
            </div> 
            <ul className="divide-y divide-[#d8b66a30]">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href} className="p-2">
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </>
  );
}