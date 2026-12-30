import type { PlayerAction } from '../../../game/types';

export interface ButtonOption {
  action: PlayerAction;
  label: string;
  details: string;
}

export default function PlayerOptions({
  buttonDescription,
  onAction,
}: {
  buttonDescription: ButtonOption[];
  onAction: (action: PlayerAction) => void;
}) {
  return (
    <div className="flex gap-[10px] justify-center pt-[2px] ">
      {buttonDescription.map((button) => (
        <button 
        aria-label={button.label}
        onClick={() => onAction(button.action)}
        className="hover:bg-[#e5c780] border border-[#d8b66a30] inline-flex flex-col min-w-[105px] items-center justify-center rounded px-[22px] py-[13px] font-semibold text-xs text-[#f1e8d2] hover:text-[#1b241c]"
        key={button.action} title={button.details}>{button.label}
        <small className="text-[10px]  opacity-80">{button.details}</small>
        </button>
      ))}
    </div>
  );
}