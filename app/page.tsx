import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-full flex-1 flex-col bg-neutral-950 text-neutral-300">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-md space-y-8 text-center">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
              Resource allocation
            </p>
            <h1 className="font-mono text-3xl tracking-tight text-neutral-100">
              The Ledger
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-neutral-400">
            14 beds available. 25 intake records pending. Approve or deny each
            request until beds are allocated or the queue is closed.
          </p>

          <Link
            href="/game"
            className="block w-full border border-neutral-600 bg-neutral-900 px-6 py-3 font-mono text-sm uppercase tracking-widest text-neutral-200 transition-colors hover:border-neutral-400 hover:bg-neutral-800"
          >
            Begin
          </Link>
        </div>
      </div>
    </main>
  );
}
