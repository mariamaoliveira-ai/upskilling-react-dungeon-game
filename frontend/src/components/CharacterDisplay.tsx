export default function CharacterDisplay({ name }: { name: string }) {
  return (
    <div
      role="region"
      aria-label={`${name}-visuals`}
      className="relative flex flex-col items-center justify-end"
    >
      <div className="absolute bottom-4 h-20 w-40 rounded-full bg-black/50 blur-xl" />

      <img
        src={`/characters/${name.toLowerCase()}.png`}
        alt={name}
        className="relative z-10 h-56 w-56 object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,0.7)] sm:h-64 sm:w-64 lg:h-72 lg:w-72"
      />

      <h2 className="relative z-10 -mt-3 rounded-full border border-amber-200/20 bg-slate-950/90 px-4 py-1 text-sm font-black uppercase tracking-[0.2em] text-amber-100 sm:text-base">
        {name}
      </h2>
    </div>
  );
}