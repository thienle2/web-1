import type { Profile, ProfileTags } from "@/data/profiles";

export interface Decision {
  profileId: string;
  approved: boolean;
  tags: ProfileTags;
}

export interface TagBreakdownRow {
  label: string;
  poolPercent: number;
  denialPercent: number;
}

export interface CategoryBreakdown {
  category: string;
  rows: TagBreakdownRow[];
}

const CATEGORY_LABELS: Record<keyof ProfileTags, string> = {
  ageGroup: "Age group",
  occupationType: "Occupation",
  healthStatus: "Health status",
  familySituation: "Family situation",
};

const VALUE_LABELS: Record<string, string> = {
  "18-30": "18–30",
  "31-50": "31–50",
  "51-70": "51–70",
  "71+": "71+",
  essential: "Essential worker",
  professional: "Professional",
  service: "Service / manual",
  unemployed: "Unemployed",
  student: "Student",
  critical: "Critical",
  serious: "Serious",
  stable: "Stable",
  chronic: "Chronic condition",
  single: "Single / alone",
  partner: "Partner / spouse",
  children: "Has dependents",
  caregiver: "Caregiver role",
};

function percent(count: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((count / total) * 100);
}

function countByTag<T extends string>(
  items: ProfileTags[],
  key: keyof ProfileTags,
): Map<T, number> {
  const counts = new Map<T, number>();
  for (const tags of items) {
    const value = tags[key] as T;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

export function analyzeDecisions(
  allProfiles: Profile[],
  decisions: Decision[],
): CategoryBreakdown[] {
  const denied = decisions.filter((d) => !d.approved);
  const poolTags = allProfiles.map((p) => p.tags);
  const denialTags = denied.map((d) => d.tags);

  const categories = Object.keys(CATEGORY_LABELS) as (keyof ProfileTags)[];

  return categories.map((key) => {
    const poolCounts = countByTag(poolTags, key);
    const denialCounts = countByTag(denialTags, key);
    const allValues = new Set([...poolCounts.keys(), ...denialCounts.keys()]);

    const rows: TagBreakdownRow[] = [...allValues].map((value) => ({
      label: VALUE_LABELS[value] ?? value,
      poolPercent: percent(poolCounts.get(value) ?? 0, poolTags.length),
      denialPercent: percent(denialCounts.get(value) ?? 0, denialTags.length),
    }));

    rows.sort((a, b) => b.denialPercent - a.denialPercent);

    return {
      category: CATEGORY_LABELS[key],
      rows,
    };
  });
}

export function getSummaryStats(decisions: Decision[]) {
  const approved = decisions.filter((d) => d.approved).length;
  const denied = decisions.filter((d) => !d.approved).length;
  return { approved, denied, total: decisions.length };
}
