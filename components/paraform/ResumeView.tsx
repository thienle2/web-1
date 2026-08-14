"use client";

import { useState } from "react";
import Icon from "@/components/paraform/Icon";
import ParaAIExtractionPanel from "@/components/paraform/ParaAIExtractionPanel";
import SkillChipList from "@/components/paraform/SkillChipList";
import EditableSummary from "@/components/paraform/EditableSummary";
import { resumeData } from "@/data/resume";
import { assets } from "@/lib/paraform/assets";

function ExtractionField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[13px] font-medium text-[#000014]">{label}</p>
      {children}
    </div>
  );
}

export default function ResumeView() {
  const [fileRemoved, setFileRemoved] = useState(false);
  const [panelDismissed, setPanelDismissed] = useState(false);

  const workExperienceText = `${resumeData.workExperience.title}\n${resumeData.workExperience.company} (${resumeData.workExperience.dates})\n${resumeData.workExperience.bullets.map((bullet) => `• ${bullet}`).join("\n")}`;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[14px] border border-[#ddd] bg-[#fdfdfd] p-4">
        <div className="mb-3 flex flex-col gap-1">
          <h2 className="text-[17px] font-semibold text-[#000014]">Resume</h2>
          <p className="text-[11px] font-medium text-[#6c6c6c]">
            Uploaded {resumeData.uploadedDate}
          </p>
        </div>

        {!fileRemoved ? (
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1 rounded-lg border border-[rgba(59,59,141,0.15)] bg-white px-3 py-3">
              <div className="flex items-center gap-2.5">
                <Icon name="file" size={38} />
                <a
                  href="#"
                  className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#3b3b8d] underline"
                  onClick={(event) => event.preventDefault()}
                >
                  {resumeData.fileName}
                </a>
                <button
                  type="button"
                  aria-label="Remove file from list"
                  className="shrink-0"
                  onClick={() => setFileRemoved(true)}
                >
                  <Icon name="close" size={17} />
                </button>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" aria-label="Replace resume" className="p-0.5">
                <Icon name="refresh" size={23} />
              </button>
              <button type="button" aria-label="Download resume" className="p-0.5">
                <Icon name="download" size={23} />
              </button>
              <button
                type="button"
                aria-label="Delete resume"
                className="p-0.5"
                onClick={() => setFileRemoved(true)}
              >
                <Icon name="trash" size={23} />
              </button>
            </div>
          </div>
        ) : (
          <p className="text-[13px] text-[#606069]">No resume uploaded.</p>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="shrink-0 bg-[#b1b1b1] p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assets.resumePreview}
            alt="Resume preview"
            className="h-[505px] w-[358px] max-w-full object-cover"
          />
        </div>

        {!panelDismissed ? (
          <div className="min-w-0 flex-1">
            <ParaAIExtractionPanel
              action={
                <button
                  type="button"
                  onClick={() => setPanelDismissed(true)}
                  className="shrink-0 rounded-full border border-[#000045] px-4 py-1.5 text-[13px] text-[#000014]"
                >
                  Done
                </button>
              }
            >
              <div className="flex flex-col gap-3">
                <ExtractionField label="Summary">
                  <EditableSummary
                    initialValue={resumeData.summary}
                    storageKey="paraform-summary-michael-anderson-resume"
                  />
                </ExtractionField>

                <ExtractionField label="Skills">
                  <SkillChipList skills={[...resumeData.skills]} removable />
                </ExtractionField>

                <ExtractionField label="Work experience">
                  <div className="rounded-2xl border border-[rgba(59,59,141,0.15)] px-3.5 py-3">
                    <textarea
                      defaultValue={workExperienceText}
                      aria-label="Work experience"
                      className="min-h-[120px] w-full resize-y whitespace-pre-wrap bg-transparent text-[13px] leading-[18px] text-[#606069] outline-none"
                    />
                  </div>
                </ExtractionField>

                <ExtractionField label="Education">
                  <div className="rounded-2xl border border-[rgba(59,59,141,0.15)] px-3.5 py-3">
                    <textarea
                      defaultValue={resumeData.education}
                      aria-label="Education"
                      className="min-h-[60px] w-full resize-y whitespace-pre-wrap bg-transparent text-[13px] leading-[18px] text-[#606069] outline-none"
                    />
                  </div>
                </ExtractionField>
              </div>
            </ParaAIExtractionPanel>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-[17px] border border-dashed border-[#ddd] bg-[#fdfdfd] p-10">
            <p className="text-[13px] text-[#606069]">
              ParaAI extraction review complete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
