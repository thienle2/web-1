interface SelectionToolbarProps {
  rect: DOMRect;
  container: HTMLElement;
  onMakePrivate: () => void;
  onShare?: () => void;
  onClose: () => void;
}

export default function SelectionToolbar({
  rect,
  container,
  onMakePrivate,
  onShare,
  onClose,
}: SelectionToolbarProps) {
  const containerRect = container.getBoundingClientRect();

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40 cursor-default"
        aria-label="Close selection toolbar"
        onClick={onClose}
      />
      <div
        className="absolute z-50 flex items-center gap-1 rounded-lg border border-[#ffbc2d] bg-white p-1 shadow-lg"
        style={{
          top: rect.bottom - containerRect.top + 6,
          left: Math.min(
            rect.left - containerRect.left,
            containerRect.width - 200,
          ),
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onMakePrivate}
          className="rounded-md bg-[#000045] px-2.5 py-1.5 text-[10px] text-white"
        >
          Make private
        </button>
        {onShare && (
          <button
            type="button"
            onClick={onShare}
            className="rounded-md border border-[#000045] px-2.5 py-1.5 text-[10px] text-[#000014]"
          >
            Share with ParaAI
          </button>
        )}
      </div>
    </>
  );
}
