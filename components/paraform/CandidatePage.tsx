"use client";

import { useState } from "react";
import ParaformHeader from "@/components/paraform/ParaformHeader";
import CandidateProfile from "@/components/paraform/CandidateProfile";
import SchedulingConflictAlert from "@/components/paraform/SchedulingConflictAlert";
import OpportunitySectionCard from "@/components/paraform/OpportunitySectionCard";
import CallsView from "@/components/paraform/CallsView";
import ResumeView from "@/components/paraform/ResumeView";
import LinkedInView from "@/components/paraform/LinkedInView";
import type { ProfileTab } from "@/data/calls";
import { opportunitySections } from "@/data/opportunities";

export default function CandidatePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("Opportunities");

  return (
    <div className="min-h-full bg-white text-[#000014]">
      <ParaformHeader />
      <main className="px-6 py-8">
        <div className="flex flex-col gap-8">
          <CandidateProfile activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === "Opportunities" && (
            <>
              <div className="flex flex-col gap-2">
                <h2 className="text-[29px] leading-[29px] text-[#000014]">
                  Opportunities
                </h2>
                <p className="text-[15px] text-[#575757]">
                  Monitor all of this candidate&apos;s opportunities here
                </p>
              </div>
              <SchedulingConflictAlert />
              <div className="flex flex-col gap-6">
                {opportunitySections.map((section) => (
                  <OpportunitySectionCard key={section.id} section={section} />
                ))}
              </div>
            </>
          )}

          {activeTab === "Calls" && <CallsView />}

          {activeTab === "Resume" && <ResumeView />}

          {activeTab === "LinkedIn" && <LinkedInView />}

          {activeTab !== "Opportunities" &&
            activeTab !== "Calls" &&
            activeTab !== "Resume" &&
            activeTab !== "LinkedIn" && (
            <div className="rounded-xl border border-[#dedede] bg-[#fdfdfd] px-6 py-10 text-center">
              <p className="text-sm text-[#575757]">
                {activeTab} view is not part of this prototype yet.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
