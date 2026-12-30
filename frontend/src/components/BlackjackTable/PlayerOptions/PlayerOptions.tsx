export interface ButtonOption {
  label: string;
  details: string;
  function: () => void;
}

export default function PlayerOptions(buttons: { buttonDescription: ButtonOption[] }) {
  return (
    <div className="flex gap-[10px] justify-center pt-[2px] ">
      {buttons.buttonDescription.map((button, index) => (
        <button 
        aria-label={button.label}
        onClick={button.function}
        className="hover:bg-[#e5c780] border border-[#d8b66a30] inline-flex flex-col min-w-[105px] items-center justify-center rounded px-[22px] py-[13px] font-semibold text-xs text-[#f1e8d2] hover:text-[#1b241c]"
        key={index} title={button.details}>{button.label}
        <small className="text-[10px]  opacity-80">{button.details}</small>
        </button>
      ))}
    </div>
  );
}