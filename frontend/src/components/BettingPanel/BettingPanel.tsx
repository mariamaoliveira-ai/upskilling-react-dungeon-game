export default function BettingPanel({ balance }: { balance: number }) {
  return (
    <section className="p-6 bg-[#182621] rounded-md border border-solid border-[#d8b66a30]">
      <h1 className="text-[#d8b66a] uppercase text-[10px] font-bold tracking-[0.22em]">Balance</h1>
      <div className="mt-4 mb-2">
        <span className="text-[#d8b66a] font-serif text-4xl">{balance} </span><small className="text-[#a0afa4] text-xs">chips</small>
      </div>
      <div className="h-px my-4 bg-[#d8b66a30]"></div>
      <form>
        <label htmlFor="bet" className="block mb-2 text-[#a0afa4] text-xs">Bet (10–500 chips)</label>
        <input type="number" id="bet" name="bet" min="10" max="500" 
        className="block w-full border border-solid border-[#d8b66a30] bg-[#101b18] rounded-md p-4 bg-[#182621] text-[#a0afa4] text-xs" />
        <button type="submit" className="w-full bg-[#d8b66a] rounded-md text-[#1b241c] mt-6 text-xs p-4 font-bold">Deal cards</button>
      </form>
    </section>
  );
}