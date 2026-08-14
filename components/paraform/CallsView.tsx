"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/paraform/Icon";
import ParaAIFlagPopup from "@/components/paraform/ParaAIFlagPopup";
import SelectionToolbar from "@/components/paraform/SelectionToolbar";
import EditableSummary from "@/components/paraform/EditableSummary";
import {
  highlightPopups,
  introductionCall,
  paraAiSummary,
} from "@/data/calls";
import {
  buildLineChunks,
  createPrivateRangeId,
  extractInitialPrivateRanges,
  getTextSelectionInTranscript,
  mergePrivateRanges,
  rangeOverlapsPrivate,
  type PrivateRange,
  type StyledChunk,
  type TextSelectionInTranscript,
} from "@/lib/paraform/transcriptPrivacy";

function MarkedPrivateBadge({ onUndo }: { onUndo: () => void }) {
  return (
    <span className="ml-1 inline-flex items-center gap-1 rounded-md border border-[#c5c5c5] bg-[#f2f2f2] px-1.5 py-1 align-middle">
      <Icon name="lock" size={10} />
      <span className="text-[8px] font-medium text-[#000014]">Marked Private</span>
      <button
        type="button"
        onClick={onUndo}
        className="rounded border border-[#000045] bg-white px-1 py-0.5 text-[8px] text-[#000014]"
      >
        Undo
      </button>
    </span>
  );
}

function TranscriptChunk({
  chunk,
  isShared,
  isActive,
  onSelectHighlight,
  onUndoPrivate,
}: {
  chunk: StyledChunk;
  isShared: boolean;
  isActive: boolean;
  onSelectHighlight: (id: string, element: HTMLElement) => void;
  onUndoPrivate: (id: string) => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  if (chunk.style === "private" && chunk.privateId) {
    return (
      <span className="inline">
        <span className="bg-[rgba(78,78,78,0.09)] text-[#adadad] line-through decoration-solid">
          {chunk.text}
        </span>
        <MarkedPrivateBadge onUndo={() => onUndoPrivate(chunk.privateId!)} />
      </span>
    );
  }

  if (chunk.style === "yellow" && chunk.highlightId) {
    const yellowClass = isShared
      ? "bg-[rgba(255,208,0,0.09)] text-[#606069]"
      : "bg-[rgba(255,208,0,0.09)] text-[#000014] cursor-pointer hover:bg-[rgba(255,208,0,0.18)]";

    return (
      <span
        ref={ref}
        role="button"
        tabIndex={0}
        className={`rounded-sm ${yellowClass} ${isActive ? "ring-1 ring-[#ffbc2d]" : ""}`}
        onClick={() => {
          if (ref.current) onSelectHighlight(chunk.highlightId!, ref.current);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (ref.current) onSelectHighlight(chunk.highlightId!, ref.current);
          }
        }}
      >
        {chunk.text}
      </span>
    );
  }

  return <span>{chunk.text}</span>;
}

export default function CallsView() {
  const [expanded, setExpanded] = useState(true);
  const [activePopupId, setActivePopupId] = useState<string | null>(null);
  const [popupAnchor, setPopupAnchor] = useState<{ top: number; left: number } | null>(
    null,
  );
  const [privateRanges, setPrivateRanges] = useState<PrivateRange[]>(() =>
    extractInitialPrivateRanges(introductionCall.transcript),
  );
  const [sharedIds, setSharedIds] = useState<Set<string>>(() => new Set());
  const [textSelection, setTextSelection] =
    useState<TextSelectionInTranscript | null>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  const clearBrowserSelection = useCallback(() => {
    window.getSelection()?.removeAllRanges();
  }, []);

  const closePopup = useCallback(() => {
    setActivePopupId(null);
    setPopupAnchor(null);
  }, []);

  const closeSelectionToolbar = useCallback(() => {
    setTextSelection(null);
    clearBrowserSelection();
  }, [clearBrowserSelection]);

  const handleTranscriptMouseUp = useCallback(() => {
    const container = transcriptRef.current;
    if (!container) return;

    const selection = getTextSelectionInTranscript(container);
    if (!selection) {
      return;
    }

    if (
      rangeOverlapsPrivate(
        selection.lineIndex,
        selection.start,
        selection.end,
        privateRanges,
      )
    ) {
      return;
    }

    closePopup();
    setTextSelection(selection);
  }, [closePopup, privateRanges]);

  const handleSelectHighlight = useCallback(
    (id: string, element: HTMLElement) => {
      const container = transcriptRef.current;
      if (!container) return;

      closeSelectionToolbar();

      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      setActivePopupId(id);
      setPopupAnchor({
        top: elementRect.bottom - containerRect.top + 8,
        left: Math.min(
          elementRect.left - containerRect.left,
          containerRect.width - 270,
        ),
      });
    },
    [closeSelectionToolbar],
  );

  const handleMakePrivateFromSelection = useCallback(() => {
    if (!textSelection) return;

    setPrivateRanges((prev) =>
      mergePrivateRanges(prev, {
        id: createPrivateRangeId(),
        lineIndex: textSelection.lineIndex,
        start: textSelection.start,
        end: textSelection.end,
      }),
    );
    closeSelectionToolbar();
    closePopup();
  }, [closePopup, closeSelectionToolbar, textSelection]);

  const handleMakePrivateFromPopup = useCallback(() => {
    if (!activePopupId) return;

    const lineIndex = introductionCall.transcript.findIndex((line) =>
      line.segments.some(
        (segment) => segment.type === "highlight" && segment.id === activePopupId,
      ),
    );
    if (lineIndex < 0) return;

    let offset = 0;
    let start = 0;
    let end = 0;
    for (const segment of introductionCall.transcript[lineIndex].segments) {
      if (segment.type === "highlight" && segment.id === activePopupId) {
        start = offset;
        end = offset + segment.content.length;
        break;
      }
      offset += segment.content.length;
    }

    setPrivateRanges((prev) =>
      mergePrivateRanges(prev, {
        id: activePopupId,
        lineIndex,
        start,
        end,
      }),
    );
    setSharedIds((prev) => {
      const next = new Set(prev);
      next.delete(activePopupId);
      return next;
    });
    closePopup();
  }, [activePopupId, closePopup]);

  const handleShare = useCallback(() => {
    if (!activePopupId) return;
    setSharedIds((prev) => new Set(prev).add(activePopupId));
    closePopup();
  }, [activePopupId, closePopup]);

  const handleUndoPrivate = useCallback((id: string) => {
    setPrivateRanges((prev) => prev.filter((range) => range.id !== id));
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
        closeSelectionToolbar();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closePopup, closeSelectionToolbar]);

  const activePopup = activePopupId ? highlightPopups[activePopupId] : null;

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-[14px] border border-[#badaff] bg-[rgba(186,218,255,0.23)] px-2.5 py-3.5">
        <p className="text-[11px] font-medium leading-4 text-[#0071ae]">
          Transcripts automatically appear here after your interviews on Google Meet
        </p>
      </div>

      <div className="rounded-[11px] border border-[#ddd] bg-[#fdfdfd] p-3">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="flex w-full items-start justify-between gap-4"
        >
          <div className="flex flex-col gap-1.5 text-left">
            <p className="text-sm font-semibold text-[#000014]">
              {introductionCall.title}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#6c6c6c]">
                <Icon name="calendar" size={15} />
                {introductionCall.date}
              </span>
              <span className="flex items-center gap-1 text-[10px] font-medium text-[#6c6c6c]">
                <Icon name="googleMeet" size={18} />
                {introductionCall.platform}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#6c6c6c]">
                <Icon name="clockRewind" size={15} />
                {introductionCall.duration}
              </span>
            </div>
          </div>
          <Icon name={expanded ? "chevronUp" : "chevronDown"} size={20} />
        </button>

        {expanded && (
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5">
                <p className="text-[11px] font-medium text-[#000014]">Transcript</p>
                <p className="text-[10px] leading-normal text-[#606069]">
                  Review highlighted lines to determine if you want ParaAI access that
                  information. Highlight any text to make it private, or click yellow
                  flags for ParaAI review.
                </p>
              </div>
              <div
                ref={transcriptRef}
                onMouseUp={handleTranscriptMouseUp}
                className="relative max-h-[520px] select-text overflow-y-auto rounded-[13px] border border-[rgba(59,59,141,0.15)] px-3 py-2.5"
              >
                {introductionCall.transcript.map((line, lineIndex) => {
                  const chunks = buildLineChunks(
                    line,
                    lineIndex,
                    privateRanges,
                  );

                  return (
                    <p
                      key={lineIndex}
                      data-line-index={lineIndex}
                      className="mb-2 text-[11px] leading-4 text-[#606069]"
                    >
                      <span className="font-medium text-[#000014]">
                        {line.speaker}:{" "}
                      </span>
                      {chunks.map((chunk, chunkIndex) => (
                        <TranscriptChunk
                          key={`${lineIndex}-${chunkIndex}-${chunk.privateId ?? chunk.highlightId ?? "plain"}`}
                          chunk={chunk}
                          isShared={
                            chunk.highlightId
                              ? sharedIds.has(chunk.highlightId)
                              : false
                          }
                          isActive={activePopupId === chunk.highlightId}
                          onSelectHighlight={handleSelectHighlight}
                          onUndoPrivate={handleUndoPrivate}
                        />
                      ))}
                    </p>
                  );
                })}

                {textSelection && transcriptRef.current && (
                  <SelectionToolbar
                    rect={textSelection.rect}
                    container={transcriptRef.current}
                    onMakePrivate={handleMakePrivateFromSelection}
                    onClose={closeSelectionToolbar}
                  />
                )}

                {activePopup && popupAnchor && (
                  <div
                    className="absolute"
                    style={{ top: popupAnchor.top, left: popupAnchor.left }}
                  >
                    <ParaAIFlagPopup
                      popup={activePopup}
                      onMakePrivate={handleMakePrivateFromPopup}
                      onShare={handleShare}
                      onClose={closePopup}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="w-full shrink-0 rounded-[14px] border border-[#ffbaff] bg-[rgba(255,249,255,0.3)] p-5 lg:w-[446px]">
              <div className="mb-5 flex items-end gap-1.5">
                <Icon name="sparkle" size={17} />
                <div>
                  <p className="text-[13px] font-semibold leading-4 text-[#000014]">
                    Here&apos;s what ParaAI extracted
                  </p>
                  <p className="text-[10px] text-[#606069]">
                    ParaAI uses this information to better understand this candidate.
                  </p>
                </div>
              </div>
              <div>
                <p className="mb-1 text-[9px] font-medium text-[#000014]">Summary</p>
                <EditableSummary
                  initialValue={paraAiSummary}
                  storageKey="paraform-summary-michael-anderson-introduction"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
