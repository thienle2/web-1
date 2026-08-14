import ParaformHeader from "@/components/paraform/ParaformHeader";
import CandidateProfile from "@/components/paraform/CandidateProfile";
import SchedulingConflictAlert from "@/components/paraform/SchedulingConflictAlert";
import OpportunitySectionCard from "@/components/paraform/OpportunitySectionCard";
import { opportunitySections } from "@/data/opportunities";

export default function OpportunitiesPage() {
  return (
    <div className="min-h-full bg-white text-[#000014]">
      <ParaformHeader />
      <main className="mx-auto max-w-[1177px] px-[180px] py-8 max-xl:px-10 max-md:px-6">
        <div className="flex flex-col gap-8">
          <CandidateProfile />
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
        </div>
      </main>
    </div>
  );
}
