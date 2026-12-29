import { useState } from 'react';

export default function BettingPanel({ balance }: { balance: number }) {

  const [error, setError] = useState('');
  
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const bet = Number(formData.get('bet'));
  }

  function handleBetChange(event: React.ChangeEvent<HTMLInputElement>) {
    const bet = Number(event.currentTarget.value);
    if (bet < 10) {
      setError('Bet must be at least 10 chips.');
      return;
    }
    if (bet > balance) {
      setError('Bet exceeds available balance.');
      return;
    }
    setError('');
  }


  
  
  return (
    <section className="text-[#d8b66a] p-6 bg-[#182621] rounded-md border border-solid border-[#d8b66a30]">
      <h1 className=" uppercase text-[10px] font-bold tracking-[0.22em]">Balance</h1>
      <div className="mt-4 mb-2">
        <span className="font-serif text-4xl">{balance} </span><small className="text-[#a0afa4] text-xs">chips</small>
      </div>
      <div className="h-px my-8 bg-[#d8b66a30]"></div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="bet" className="block mb-2 text-[#a0afa4] text-xs">Bet (10–500 chips)</label>
        <input onChange={handleBetChange} defaultValue={10} type="number" id="bet" name="bet"
        className="block w-full border border-solid border-[#d8b66a30] bg-[#101b18] rounded-md p-4 bg-[#182621] font-bold" />
        <div className="h-6 my-2">
          {error && <p className="text-red-500 text-xs">{error}</p>}
        </div>
        <button type="submit" className="w-full bg-[#d8b66a] rounded-md text-[#1b241c] text-xs p-4 font-bold disabled:bg-[#d8b66a30] disabled:text-[#a0afa4] disabled:cursor-not-allowed" disabled={!!error}>Deal cards</button>
      </form>
    </section>
  );
}