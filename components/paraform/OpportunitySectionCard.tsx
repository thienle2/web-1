"use client";

import { useState } from "react";
import Icon from "@/components/paraform/Icon";
import type {
  ActionType,
  OpportunityRow,
  OpportunitySection,
  OwnerTag,
} from "@/data/opportunities";

function OwnerBadge({ tag }: { tag: OwnerTag }) {
  if (tag === "you") {
    return (
      <span className="w-fit rounded-full border border-[#000045] bg-[rgba(59,59,141,0.1)] px-2.5 py-1 text-xs text-[#000014]">
        You
      </span>
    );
  }
  if (tag === "conflict") {
    return (
      <span className="w-fit rounded-full border border-[#ea4135] bg-[#fef3f2] px-2.5 py-1 text-xs text-[#d1291d]">
        Conflict
      </span>
    );
  }
  return (
    <span className="flex w-fit items-center gap-2 rounded-full border border-[#6f00d6] bg-[rgba(111,0,214,0.13)] px-2.5 py-1 text-xs text-[#6f00d6]">
      <Icon name="sparklePurple" size={13} />
      ParaAI
    </span>
  );
}

function OpenPill() {
  return (
    <span className="w-fit self-end rounded-lg border border-[#dbdbdb] px-2 py-0.5 text-xs text-[#575757]">
      Open
    </span>
  );
}

function ActionButtons({
  action,
  badgeOnly = false,
}: {
  action: ActionType;
  badgeOnly?: boolean;
}) {
  if (action.kind === "none") {
    return (
      <div
        className={`flex h-full w-full flex-col ${badgeOnly ? "justify-end" : ""}`}
      >
        <span className="w-fit rounded-full border border-[#000045] bg-[rgba(59,59,141,0.1)] px-2.5 py-1 text-xs text-[#000014]">
          {action.label}
        </span>
      </div>
    );
  }

  if (action.kind === "send") {
    return (
      <div className="flex w-full flex-col gap-1">
        <p className="text-lg text-[#575757]">Send email to hiring manager</p>
        <button
          type="button"
          className="w-full rounded-lg border border-[rgba(59,59,141,0.15)] bg-[#000045] p-2 text-xs text-white"
        >
          {action.primary}
        </button>
        <button
          type="button"
          className="flex w-full items-center justify-center gap-1 rounded-lg border border-[#000045] p-2 text-xs text-[#000014]"
        >
          <Icon name="pencil" size={12} />
          {action.secondary}
        </button>
        {action.tertiary && (
          <button
            type="button"
            className="w-full p-2 text-xs font-medium text-[#000014]"
          >
            {action.tertiary}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-lg text-[#575757]">
        Review — approving submits Michael
      </p>
      <div className="flex w-full flex-col gap-1">
        <button
          type="button"
          className="w-full rounded-lg border border-[rgba(59,59,141,0.15)] bg-[#000045] p-2 text-xs text-white"
        >
          {action.primary}
        </button>
        <button
          type="button"
          className="w-full rounded-lg border border-[#000045] p-2 text-xs text-[#000014]"
        >
          {action.secondary}
        </button>
      </div>
    </div>
  );
}

function OpportunityCell({ row }: { row: OpportunityRow }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-lg font-medium text-[#1d1d1d]">{row.company}</p>
        <p className="text-lg text-[#575757]">{row.title}</p>
        <p className="text-sm text-[#575757]">{row.ago}</p>
      </div>
      <OpenPill />
    </div>
  );
}

function StageCell({ row }: { row: OpportunityRow }) {
  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <p className="text-lg text-[#575757]">{row.stage ?? "N/A"}</p>
      {row.stageDate && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <Icon name="calendar" size={15} />
            <span className="text-[10px] font-medium text-[#6c6c6c]">
              {row.stageDate}
            </span>
          </div>
          {row.stagePlatform && (
            <div className="flex items-center gap-1">
              <Icon name="zoom" size={18} />
              <span className="text-[10px] font-medium text-[#6c6c6c]">
                {row.stagePlatform}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TableRow({
  row,
  showStage,
}: {
  row: OpportunityRow;
  showStage: boolean;
}) {
  const gridClass = showStage
    ? "grid-cols-[1.1fr_0.7fr_1.2fr_0.9fr_1fr_0.9fr]"
    : "grid-cols-[1.1fr_0.7fr_1.3fr_1fr_0.9fr]";

  return (
    <div
      className={`grid w-full min-w-[900px] items-stretch border border-t-0 border-[#dedede] bg-white ${gridClass}`}
    >
      <div className="border-r border-[#dbdbdb] p-3">
        <OpportunityCell row={row} />
      </div>
      <div className="border-r border-[#dbdbdb] p-3">
        <div className="flex flex-col gap-2">
          {row.owners.map((tag) => (
            <OwnerBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
      <div className="border-r border-[#dbdbdb] p-3">
        <p className="text-lg text-[#575757]">{row.insight}</p>
      </div>
      {showStage && (
        <div className="border-r border-[#dbdbdb] p-3">
          <StageCell row={row} />
        </div>
      )}
      <div className="border-r border-[#dbdbdb] p-3">
        <p className="text-lg text-[#575757]">{row.details}</p>
      </div>
      <div className="flex h-full flex-col p-3">
        <ActionButtons
          action={row.action}
          badgeOnly={showStage && row.action.kind === "none"}
        />
      </div>
    </div>
  );
}

interface OpportunitySectionCardProps {
  section: OpportunitySection;
}

export default function OpportunitySectionCard({
  section,
}: OpportunitySectionCardProps) {
  const [open, setOpen] = useState(section.defaultOpen);
  const showStage = section.columns === "full";
  const hasRows = section.rows.length > 0;

  const headers = showStage
    ? ["Opportunity", "Owner", "ParaAI Insight", "Stage", "Details", "Action"]
    : ["Opportunity", "Owner", "ParaAI Insight", "Details", "Action"];

  const gridClass = showStage
    ? "grid-cols-[1.1fr_0.7fr_1.2fr_0.9fr_1fr_0.9fr]"
    : "grid-cols-[1.1fr_0.7fr_1.3fr_1fr_0.9fr]";

  return (
    <section className="flex flex-col gap-3.5 rounded-2xl border border-[#dedede] bg-white p-[18px]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`flex w-full items-center justify-between rounded-[10px] p-3 ${section.headerBg}`}
      >
        <div className="flex items-center gap-1">
          <span className="text-base font-medium text-[#323232]">
            {section.title}
          </span>
          <span
            className={`flex min-w-4 items-center justify-center rounded-sm px-2 py-0.5 text-lg font-bold ${section.countBg} ${section.countText}`}
          >
            {section.count}
          </span>
        </div>
        <Icon name={open ? "chevronUp" : "chevronDown"} size={24} />
      </button>

      {open && hasRows && (
        <>
          <p className="text-right text-xs text-[#7b7b7b]">Sorted by date</p>
          <div className="overflow-x-auto rounded-xl border border-[#dedede]">
            <div
              className={`grid min-w-[900px] bg-[#f9f9f9] ${gridClass}`}
            >
              {headers.map((label, index) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 border-b border-[#dedede] p-3 ${
                    index < headers.length - 1
                      ? "border-r border-[#dbdbdb]"
                      : ""
                  } ${label === "Action" ? "justify-between" : ""}`}
                >
                  {label === "ParaAI Insight" && (
                    <Icon name="sparkle" size={21} />
                  )}
                  <span className="text-base text-[#6b6b6b]">{label}</span>
                  {label === "Action" && section.showActionRequiredHeader && (
                    <span className="rounded-md bg-[#ffe5e5] px-2 py-0.5 text-[10px] font-bold text-[#d90000]">
                      Action required
                    </span>
                  )}
                </div>
              ))}
            </div>
            {section.rows.map((row) => (
              <TableRow key={row.id} row={row} showStage={showStage} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
