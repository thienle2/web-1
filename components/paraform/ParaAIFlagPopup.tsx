"use client";

import Icon from "@/components/paraform/Icon";
import type { HighlightPopup } from "@/data/calls";

interface ParaAIFlagPopupProps {
  popup: HighlightPopup;
  onMakePrivate: () => void;
  onShare: () => void;
  onClose: () => void;
}

export default function ParaAIFlagPopup({
  popup,
  onMakePrivate,
  onShare,
  onClose,
}: ParaAIFlagPopupProps) {
  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40 cursor-default"
        aria-label="Close popup"
        onClick={onClose}
      />
      <div
        className="absolute z-50 w-64 rounded-[18px] border border-[#ffbc2d] bg-white px-4 py-3.5 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-2.5 flex items-start gap-1.5">
          <Icon name="sparkle" size={17} />
          <p className="text-[11px] font-medium leading-4 text-[#000014]">
            {popup.title}
          </p>
        </div>
        <p className="mb-3 text-[10px] leading-normal text-[#606069]">
          {popup.body}
        </p>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onMakePrivate}
            className="flex-1 rounded-md border border-[rgba(59,59,141,0.15)] bg-[#000045] px-2.5 py-2 text-[10px] text-white"
          >
            Make private
          </button>
          <button
            type="button"
            onClick={onShare}
            className="flex-1 rounded-md border border-[#000045] bg-white px-2.5 py-2 text-[10px] text-[#000014]"
          >
            Share with ParaAI
          </button>
        </div>
      </div>
    </>
  );
}
