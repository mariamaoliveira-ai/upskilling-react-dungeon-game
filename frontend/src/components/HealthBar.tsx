export function HealthBar({
  name,
  hp,
  hp_max,
  block,
  energy,
  energy_max,
}: {
  name: string;
  hp: number;
  hp_max: number;
  block: number;
  energy: number;
  energy_max: number;
}) {
  return (
    <section
      className="w-full rounded-xl border border-slate-700 bg-slate-950/90 p-3 shadow-xl shadow-black/40 backdrop-blur"
      aria-label={name}
    >
      <div className="mb-3 text-center text-sm font-black uppercase tracking-[0.2em] text-amber-100">
        {name}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center justify-between rounded-lg bg-red-950/40 px-3 py-2">
          <span className="text-sm font-bold text-red-100">
            HP: {hp}/{hp_max}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-blue-950/40 px-3 py-2">
          <span className="text-sm font-bold text-blue-100">
            Block: {block}
          </span>
        </div>

        {energy_max > 0 && (
          <div className="col-span-2 flex items-center justify-between rounded-lg bg-amber-950/40 px-3 py-2">
            <span className="text-sm font-bold text-amber-100">
              Energy: {energy}/{energy_max}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}