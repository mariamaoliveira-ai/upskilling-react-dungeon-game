import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function EndGameModal({ isOpen, onClose, title, chips, playerScore, dealerScore, balance }: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  chips: number;
  playerScore: number;
  dealerScore: number;
  balance: number;
}) {

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose, isOpen]);

  if (!isOpen) return null;

  const btnClass = "hover:bg-[#e5c780] border border-[#d8b66a30] inline-flex flex-col min-w-[105px] items-center justify-center rounded px-[22px] py-[13px] font-semibold text-xs text-[#f1e8d2] hover:text-[#1b241c]";

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
        className="w-[min(440px,100%)] max-h-[calc(100vh-32px)] overflow-auto p-[35px] text-[#f1e8d2] bg-[#182621] border border-[#d8b66a80] rounded-[9px] text-center shadow-[0_25px_100px_#0008]"
      >
        <h2 className = "text-[38px] mt-[14px] mb-[12px] font-serif">{title}</h2>
        <div className="text-[#d8b66a] text-[35px] mt-[20px] mb-[5px] font-serif">{chips} chips</div>
        <div className="bg-[#101b18] py-[12px] px-[18px] rounded-[4px] my-[24px]">
          <div className="flex justify-between gap-[12px] my-[12px] text-xs text-[#a0afa4]">
            <span>You / Dealer</span><strong>{playerScore} / {dealerScore}</strong></div>
          <div className="flex justify-between gap-[12px] my-[12px] text-xs text-[#a0afa4]">
            <span>Balance</span><strong>{balance}</strong>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-[12px] flex-wrap">
          <button aria-label="New Round" onClick={onClose}
          className={btnClass}
          >New Round</button>
          <button aria-label="Close" onClick={onClose}
          className={btnClass}
          >Close</button>
        </div>
      </div>
    </div>
  , document.body
  );

}