import type { TranscriptLine } from "@/data/calls";

export interface PrivateRange {
  id: string;
  lineIndex: number;
  start: number;
  end: number;
}

export interface StyledChunk {
  text: string;
  style: "plain" | "yellow" | "private";
  highlightId?: string;
  privateId?: string;
}

export function linePlainText(line: TranscriptLine): string {
  return line.segments.map((segment) => segment.content).join("");
}

export function extractInitialPrivateRanges(
  lines: TranscriptLine[],
): PrivateRange[] {
  const ranges: PrivateRange[] = [];

  lines.forEach((line, lineIndex) => {
    let offset = 0;
    for (const segment of line.segments) {
      if (segment.type === "highlight" && segment.variant === "private" && segment.id) {
        ranges.push({
          id: segment.id,
          lineIndex,
          start: offset,
          end: offset + segment.content.length,
        });
      }
      offset += segment.content.length;
    }
  });

  return ranges;
}

export function buildLineChunks(
  line: TranscriptLine,
  lineIndex: number,
  privateRanges: PrivateRange[],
): StyledChunk[] {
  const plain = linePlainText(line);
  const yellowRanges: Array<{ start: number; end: number; id: string }> = [];
  let offset = 0;

  for (const segment of line.segments) {
    if (segment.type === "highlight" && segment.variant === "yellow" && segment.id) {
      yellowRanges.push({
        start: offset,
        end: offset + segment.content.length,
        id: segment.id,
      });
    }
    offset += segment.content.length;
  }

  const privates = privateRanges.filter((range) => range.lineIndex === lineIndex);
  const breakpoints = new Set<number>([0, plain.length]);

  for (const range of yellowRanges) {
    breakpoints.add(range.start);
    breakpoints.add(range.end);
  }
  for (const range of privates) {
    breakpoints.add(range.start);
    breakpoints.add(range.end);
  }

  const sorted = [...breakpoints].sort((a, b) => a - b);
  const chunks: StyledChunk[] = [];

  for (let index = 0; index < sorted.length - 1; index += 1) {
    const start = sorted[index];
    const end = sorted[index + 1];
    if (start === end) continue;

    const text = plain.slice(start, end);
    const privateRange = privates.find(
      (range) => range.start <= start && range.end >= end,
    );

    if (privateRange) {
      chunks.push({ text, style: "private", privateId: privateRange.id });
      continue;
    }

    const yellowRange = yellowRanges.find(
      (range) => range.start <= start && range.end >= end,
    );

    if (yellowRange) {
      chunks.push({ text, style: "yellow", highlightId: yellowRange.id });
      continue;
    }

    chunks.push({ text, style: "plain" });
  }

  return chunks;
}

export interface TextSelectionInTranscript {
  lineIndex: number;
  start: number;
  end: number;
  text: string;
  rect: DOMRect;
}

export function getTextSelectionInTranscript(
  container: HTMLElement,
): TextSelectionInTranscript | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
    return null;
  }

  const range = selection.getRangeAt(0);
  if (!container.contains(range.commonAncestorContainer)) {
    return null;
  }

  const text = selection.toString().trim();
  if (!text) return null;

  const startLine = findLineIndex(range.startContainer, container);
  const endLine = findLineIndex(range.endContainer, container);
  if (startLine === null || endLine === null || startLine !== endLine) {
    return null;
  }

  const lineElement = container.querySelector<HTMLElement>(
    `[data-line-index="${startLine}"]`,
  );
  if (!lineElement) return null;

  const start = offsetWithinLine(range.startContainer, range.startOffset, lineElement);
  const end = offsetWithinLine(range.endContainer, range.endOffset, lineElement);
  if (start === null || end === null) return null;

  const [normalizedStart, normalizedEnd] =
    start <= end ? [start, end] : [end, start];

  if (normalizedStart === normalizedEnd) return null;

  return {
    lineIndex: startLine,
    start: normalizedStart,
    end: normalizedEnd,
    text,
    rect: range.getBoundingClientRect(),
  };
}

function findLineIndex(node: Node, container: HTMLElement): number | null {
  let current: Node | null = node;
  while (current && current !== container) {
    if (current instanceof HTMLElement && current.dataset.lineIndex) {
      return Number(current.dataset.lineIndex);
    }
    current = current.parentNode;
  }
  return null;
}

function offsetWithinLine(
  node: Node,
  offset: number,
  lineElement: HTMLElement,
): number | null {
  const marker = document.createElement("span");
  marker.dataset.measure = "true";

  try {
    const range = document.createRange();
    range.setStart(node, offset);
    range.collapse(true);
    range.insertNode(marker);

    const preRange = document.createRange();
    preRange.selectNodeContents(lineElement);
    preRange.setEnd(marker, 0);
    const measured = preRange.toString().length;
    marker.remove();
    return measured;
  } catch {
    marker.remove();
    return null;
  }
}

export function rangeOverlapsPrivate(
  lineIndex: number,
  start: number,
  end: number,
  privateRanges: PrivateRange[],
): boolean {
  return privateRanges.some(
    (range) =>
      range.lineIndex === lineIndex &&
      range.start < end &&
      range.end > start,
  );
}

export function createPrivateRangeId(): string {
  return `private-${crypto.randomUUID()}`;
}

export function mergePrivateRanges(
  ranges: PrivateRange[],
  next: PrivateRange,
): PrivateRange[] {
  const sameLine = ranges.filter((range) => range.lineIndex === next.lineIndex);
  const otherLines = ranges.filter((range) => range.lineIndex !== next.lineIndex);

  const merged = [...sameLine, next].sort((a, b) => a.start - b.start);
  const combined: PrivateRange[] = [];

  for (const range of merged) {
    const last = combined[combined.length - 1];
    if (!last || last.end < range.start) {
      combined.push({ ...range });
      continue;
    }

    last.end = Math.max(last.end, range.end);
    last.id = last.id;
  }

  return [...otherLines, ...combined];
}
