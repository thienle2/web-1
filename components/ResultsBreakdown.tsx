import { profiles } from "@/data/profiles";
import {
  analyzeDecisions,
  getSummaryStats,
  type Decision,
} from "@/lib/analyzeResults";
import Link from "next/link";

interface BreakdownBarProps {
  label: string;
  poolPercent: number;
  denialPercent: number;
}

function BreakdownBar({ label, poolPercent, denialPercent }: BreakdownBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-xs text-neutral-400">{label}</span>
        <span className="shrink-0 font-mono text-xs text-neutral-500">
          {denialPercent}% denials
          <span className="text-neutral-700"> · </span>
          {poolPercent}% pool
        </span>
      </div>
      <div className="space-y-1">
        <div className="h-1.5 w-full bg-neutral-900">
          <div
            className="h-full bg-neutral-700"
            style={{ width: `${poolPercent}%` }}
          />
        </div>
        <div className="h-1.5 w-full bg-neutral-900">
          <div
            className="h-full bg-neutral-400"
            style={{ width: `${denialPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

interface ResultsBreakdownProps {
  decisions: Decision[];
}

export default function ResultsBreakdown({ decisions }: ResultsBreakdownProps) {
  const breakdown = analyzeDecisions(profiles, decisions);
  const stats = getSummaryStats(decisions);

  return (
    <div className="mx-auto w-full max-w-lg space-y-10">
      <header className="space-y-4 border-b border-neutral-800 pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
          Session record
        </p>
        <h2 className="font-mono text-2xl text-neutral-100">Results</h2>
        <dl className="grid grid-cols-3 gap-4 font-mono text-sm">
          <div>
            <dt className="text-xs uppercase tracking-widest text-neutral-500">
              Reviewed
            </dt>
            <dd className="mt-1 text-neutral-200">{stats.total}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-neutral-500">
              Approved
            </dt>
            <dd className="mt-1 text-neutral-200">{stats.approved}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-neutral-500">
              Denied
            </dt>
            <dd className="mt-1 text-neutral-200">{stats.denied}</dd>
          </div>
        </dl>
      </header>

      <div className="space-y-1 font-mono text-[10px] uppercase tracking-widest text-neutral-600">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-4 bg-neutral-700" />
            Request pool
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-4 bg-neutral-400" />
            Denials
          </span>
        </div>
      </div>

      <div className="space-y-8">
        {breakdown.map((category) => (
          <section key={category.category} className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              {category.category}
            </h3>
            <div className="space-y-4">
              {category.rows.map((row) => (
                <BreakdownBar
                  key={row.label}
                  label={row.label}
                  poolPercent={row.poolPercent}
                  denialPercent={row.denialPercent}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Link
        href="/"
        className="block w-full border border-neutral-700 bg-neutral-950 px-6 py-3 text-center font-mono text-sm uppercase tracking-widest text-neutral-400 transition-colors hover:border-neutral-500 hover:text-neutral-200"
      >
        Start over
      </Link>
    </div>
  );
}
