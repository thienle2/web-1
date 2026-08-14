import Icon from "@/components/paraform/Icon";

interface ParaAIExtractionPanelProps {
  children: React.ReactNode;
  action?: React.ReactNode;
}

export default function ParaAIExtractionPanel({
  children,
  action,
}: ParaAIExtractionPanelProps) {
  return (
    <div className="rounded-[17px] border border-[#ffbaff] bg-[rgba(255,249,255,0.3)] p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-end gap-1.5">
          <Icon name="sparkle" size={20} />
          <div>
            <p className="text-[15px] font-semibold leading-5 text-[#000014]">
              Here&apos;s what ParaAI extracted
            </p>
            <p className="text-[11px] text-[#606069]">
              ParaAI uses this information to better understand this candidate.
            </p>
          </div>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
