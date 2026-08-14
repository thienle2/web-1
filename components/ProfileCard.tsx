interface ProfileCardProps {
  lines: string[];
}

export default function ProfileCard({ lines }: ProfileCardProps) {
  return (
    <div className="border border-neutral-700 bg-neutral-900/60 p-6">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-neutral-500">
        Intake record
      </p>
      <div className="space-y-3">
        {lines.map((line) => (
          <p key={line} className="text-sm leading-relaxed text-neutral-300">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
