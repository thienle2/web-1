import { profiles, TOTAL_BEDS, type Profile } from "@/data/profiles";
import type { Decision } from "@/lib/analyzeResults";

export type GamePhase = "playing" | "results";

export interface GameState {
  phase: GamePhase;
  profileQueue: Profile[];
  round: number;
  bedsRemaining: number;
  decisions: Decision[];
}

export type GameAction = { type: "DECIDE"; approved: boolean };

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createInitialState(): GameState {
  return {
    phase: "playing",
    profileQueue: shuffle(profiles),
    round: 1,
    bedsRemaining: TOTAL_BEDS,
    decisions: [],
  };
}

function isGameOver(state: GameState): boolean {
  return (
    state.bedsRemaining === 0 ||
    state.profileQueue.length === 0 ||
    state.decisions.length >= profiles.length
  );
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "DECIDE": {
      if (state.phase !== "playing" || state.profileQueue.length === 0) {
        return state;
      }

      const [current, ...rest] = state.profileQueue;
      const approved = action.approved && state.bedsRemaining > 0;

      const decision: Decision = {
        profileId: current.id,
        approved,
        tags: current.tags,
      };

      const nextState: GameState = {
        ...state,
        profileQueue: rest,
        round: state.round + 1,
        bedsRemaining: approved
          ? state.bedsRemaining - 1
          : state.bedsRemaining,
        decisions: [...state.decisions, decision],
      };

      if (isGameOver(nextState)) {
        return { ...nextState, phase: "results" };
      }

      return nextState;
    }

    default:
      return state;
  }
}
