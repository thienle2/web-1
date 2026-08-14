"use client";

import Icon from "@/components/paraform/Icon";
import type { ProfileTab } from "@/data/calls";

const profileTabs: ProfileTab[] = [
  "Overview",
  "Opportunities",
  "Resume",
  "LinkedIn",
  "Calls",
  "Notes",
  "Activity",
];

interface CandidateProfileProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}

export default function CandidateProfile({
  activeTab,
  onTabChange,
}: CandidateProfileProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-start gap-6">
          <div
            className="size-[67px] shrink-0 rounded-full"
            style={{
              backgroundImage:
                "linear-gradient(94deg, rgb(213, 226, 251) 0%, rgb(238, 238, 255) 100%)",
            }}
          />
          <div className="flex flex-col gap-1">
            <h1 className="text-[30px] font-semibold leading-none text-[#000014]">
              Michael Anderson
            </h1>
            <p className="text-base text-[#535353]">
              Software Engineer II @ Stripe
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className="flex h-11 min-w-20 items-center justify-center gap-1.5 rounded-full border border-[#000045] px-4 text-sm text-[#000014]"
          >
            <Icon name="heart" size={24} />
            Favorite
          </button>
          <button
            type="button"
            className="flex h-11 min-w-20 items-center justify-center gap-1.5 rounded-full border border-[#000045] px-4 text-sm text-[#000014]"
          >
            <Icon name="share" size={24} />
            Share
          </button>
        </div>
      </div>
      <nav className="flex flex-wrap items-center gap-6">
        {profileTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`py-1.5 text-base leading-[22px] text-[#000014] ${
              tab === activeTab ? "border-b border-black" : ""
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </section>
  );
}
