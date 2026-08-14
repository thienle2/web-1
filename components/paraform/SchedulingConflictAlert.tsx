"use client";

import { useState } from "react";
import Icon from "@/components/paraform/Icon";
import { schedulingConflict } from "@/data/opportunities";

export default function SchedulingConflictAlert() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="max-w-[368px] rounded-[17px] border border-[#c30000] bg-[rgba(255,242,242,0.41)] px-7 py-5">
      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <Icon name="alertCircle" size={17} className="mt-0.5" />
          <div className="flex flex-col text-[#c30000]">
            <p className="text-sm font-medium leading-[18px]">
              {schedulingConflict.title}
            </p>
            <p className="text-xs leading-[17px]">
              {schedulingConflict.description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {schedulingConflict.events.map((event) => (
            <div
              key={event.company}
              className="flex flex-col gap-0.5 rounded-[9px] border border-[#dbdbdb] bg-white p-2.5 text-xs text-black"
            >
              <p className="font-semibold">{event.company}</p>
              <p>{event.time}</p>
              <p>{event.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-[5px] border border-[#000045] bg-[#000045] px-3 py-2.5 text-[10px] text-white"
          >
            <Icon name="pencil" size={14} />
            Draft email to resolve
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="rounded-[5px] border border-[#000045] bg-white px-3 py-2.5 text-[10px] text-[#000014]"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
