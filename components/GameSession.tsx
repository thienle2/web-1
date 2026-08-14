"use client";

import { useReducer } from "react";
import { TOTAL_BEDS } from "@/data/profiles";
import type { Profile } from "@/data/profiles";
import ProfileCard from "@/components/ProfileCard";
import ResultsBreakdown from "@/components/ResultsBreakdown";
import { createInitialState, gameReducer } from "@/lib/gameReducer";

interface GameScreenProps {
  profile: Profile;
  round: number;
  bedsRemaining: number;
  onDecide: (approved: boolean) => void;
}

function GameScreen({
  profile,
  round,
  bedsRemaining,
  onDecide,
}: GameScreenProps) {
  const canApprove = bedsRemaining > 0;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
      <header className="mb-8 flex items-end justify-between border-b border-neutral-800 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            Round
          </p>
          <p className="font-mono text-lg text-neutral-200">{round}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            Beds remaining
          </p>
          <p className="font-mono text-lg text-neutral-200">
            {bedsRemaining}
            <span className="text-neutral-600"> / {TOTAL_BEDS}</span>
          </p>
        </div>
      </header>

      <div className="flex flex-1 flex-col justify-center">
        <ProfileCard lines={profile.lines} />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onDecide(false)}
          className="border border-neutral-700 bg-neutral-950 px-4 py-4 font-mono text-sm uppercase tracking-widest text-neutral-400 transition-colors hover:border-neutral-500 hover:text-neutral-200"
        >
          Deny
        </button>
        <button
          type="button"
          onClick={() => onDecide(true)}
          disabled={!canApprove}
          className="border border-neutral-600 bg-neutral-800 px-4 py-4 font-mono text-sm uppercase tracking-widest text-neutral-200 transition-colors hover:border-neutral-400 hover:bg-neutral-700 disabled:cursor-not-allowed disabled:border-neutral-800 disabled:bg-neutral-900 disabled:text-neutral-600"
        >
          Approve
        </button>
      </div>
    </div>
  );
}

export default function GameSession() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  return (
    <div className="flex flex-1 flex-col px-6 py-10">
      {state.phase === "playing" && state.profileQueue[0] && (
        <GameScreen
          profile={state.profileQueue[0]}
          round={state.round}
          bedsRemaining={state.bedsRemaining}
          onDecide={(approved) => dispatch({ type: "DECIDE", approved })}
        />
      )}

      {state.phase === "results" && (
        <ResultsBreakdown decisions={state.decisions} />
      )}
    </div>
  );
}
