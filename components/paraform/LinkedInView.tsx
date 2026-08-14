"use client";

import { useState } from "react";
import ParaAIExtractionPanel from "@/components/paraform/ParaAIExtractionPanel";
import SkillChipList from "@/components/paraform/SkillChipList";
import { linkedInData } from "@/data/linkedin";
import { assets } from "@/lib/paraform/assets";

function ExperienceCard({
  title,
  company,
  dateRange,
  duration,
}: {
  title: string;
  company: string;
  dateRange: string;
  duration: string;
}) {
  return (
    <div className="rounded-[19px] border border-[#eaeaea] bg-white px-3 py-4">
      <p className="text-[15px] font-semibold text-[#000014]">
        {title}, {company}
      </p>
      <p className="text-[11px] text-[#535353]">{dateRange}</p>
      <p className="text-[11px] text-[#535353]">{duration}</p>
    </div>
  );
}

export default function LinkedInView() {
  const [syncing, setSyncing] = useState(false);
  const [syncedDate, setSyncedDate] = useState<string>(linkedInData.syncedDate);

  const handleResync = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncedDate("8/14/2026");
      setSyncing(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[13px] border border-[#ddd] bg-[#fdfdfd] p-4">
        <div className="mb-3 flex flex-col gap-1">
          <h2 className="text-[17px] font-semibold text-[#000014]">LinkedIn</h2>
          <p className="text-[11px] font-medium text-[#6c6c6c]">
            Synced {syncedDate}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://${linkedInData.profileUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-[#6c6c6c] underline"
            >
              {linkedInData.profileUrl}
            </a>
            <button
              type="button"
              onClick={handleResync}
              disabled={syncing}
              className="rounded-lg border border-[#000045] px-2 py-1 text-[10px] text-[#000014] disabled:opacity-50"
            >
              {syncing ? "Syncing…" : "Resync"}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[19px] border border-[#eaeaea] bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className="size-10 shrink-0 rounded-full"
              style={{
                backgroundImage:
                  "linear-gradient(94deg, rgb(213, 226, 251) 0%, rgb(238, 238, 255) 100%)",
              }}
            />
            <div className="flex flex-col gap-1">
              <p className="text-[15px] font-semibold text-[#000014]">
                {linkedInData.profile.name}
              </p>
              <p className="text-[11px] text-[#535353]">
                {linkedInData.profile.headline}
              </p>
              <p className="text-[11px] text-[#535353]">
                {linkedInData.profile.location}
              </p>
              <p className="text-[11px] text-[#535353]">
                {linkedInData.profile.connections}
              </p>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assets.linkedIn} alt="LinkedIn" className="size-[33px] shrink-0" />
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="w-full shrink-0 rounded-[13px] border border-[#ddd] bg-[#fdfdfd] p-4 lg:w-[503px]">
          <div className="mb-6 flex flex-col gap-2">
            <p className="text-[15px] font-medium text-[#000014]">Experience</p>
            <div className="flex flex-col gap-2">
              {linkedInData.experience.map((role) => (
                <ExperienceCard key={`${role.company}-${role.title}`} {...role} />
              ))}
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-2">
            <p className="text-[15px] font-medium text-[#000014]">Skills</p>
            <SkillChipList skills={[...linkedInData.skills]} />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[15px] font-medium text-[#000014]">Education</p>
            <div className="rounded-[19px] border border-[#eaeaea] bg-white px-3 py-4">
              <p className="text-[15px] font-semibold text-[#000014]">
                {linkedInData.education.degree}
              </p>
              <p className="text-[11px] text-[#535353]">
                {linkedInData.education.school}
              </p>
              <p className="text-[11px] text-[#535353]">
                {linkedInData.education.dates}
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <ParaAIExtractionPanel>
            <div className="flex flex-col gap-3">
              {linkedInData.insights.map((insight) => (
                <div key={insight.label} className="flex flex-col gap-0">
                  <p className="text-[13px] font-medium text-[#000014]">
                    {insight.label}
                  </p>
                  <p className="text-[13px] leading-5 text-[#606069]">
                    {insight.body}
                  </p>
                </div>
              ))}
            </div>
          </ParaAIExtractionPanel>
        </div>
      </div>
    </div>
  );
}
