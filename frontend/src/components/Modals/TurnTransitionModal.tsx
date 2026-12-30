import { createPortal } from 'react-dom';

export default function TurnTransitionModal({
  isOpen,
  title,
  description,
  onContinue,
}: {
  isOpen: boolean;
  title: string;
  description: string;
  onContinue: () => void;
}) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="turn-transition-title"
        className="w-[min(440px,100%)] max-h-[calc(100vh-32px)] overflow-auto p-[35px] text-[#f1e8d2] bg-[#182621] border border-[#d8b66a80] rounded-[9px] text-center shadow-[0_25px_100px_#0008]"
      >
        <h2 id="turn-transition-title" className="text-[38px] mt-[14px] mb-[12px] font-serif">
          {title}
        </h2>
        <p className="text-xs text-[#a0afa4] my-[24px]">
          {description}
        </p>
        <button
          aria-label="Continue"
          onClick={onContinue}
          className="hover:bg-[#e5c780] border border-[#d8b66a30] inline-flex flex-col min-w-[105px] items-center justify-center rounded px-[22px] py-[13px] font-semibold text-xs text-[#f1e8d2] hover:text-[#1b241c]"
        >
          Continue
        </button>
      </div>
    </div>,
    document.body,
  );
}
