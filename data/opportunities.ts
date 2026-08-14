export type OwnerTag = "you" | "conflict" | "paraai";

export type ActionType =
  | { kind: "send"; primary: string; secondary?: string; tertiary?: string }
  | { kind: "approve"; primary: string; secondary: string }
  | { kind: "none"; label: string };

export interface OpportunityRow {
  id: string;
  company: string;
  title: string;
  ago: string;
  owners: OwnerTag[];
  insight: string;
  stage?: string;
  stageDate?: string;
  stagePlatform?: string;
  details: string;
  action: ActionType;
}

export interface OpportunitySection {
  id: string;
  title: string;
  count: number;
  headerBg: string;
  countBg: string;
  countText: string;
  defaultOpen: boolean;
  columns: "full" | "compact";
  showActionRequiredHeader?: boolean;
  rows: OpportunityRow[];
}

export const opportunitySections: OpportunitySection[] = [
  {
    id: "attention",
    title: "Needs Attention",
    count: 4,
    headerBg: "bg-[#fee]",
    countBg: "bg-[#ffc7c3]",
    countText: "text-[#a80000]",
    defaultOpen: true,
    columns: "full",
    showActionRequiredHeader: true,
    rows: [
      {
        id: "jpmorgan",
        company: "JPMorgan Chase",
        title: "Senior Software Developer",
        ago: "3d ago",
        owners: ["you", "conflict"],
        insight: "No hiring manager response after 5 business days",
        stage: "Technical assessment",
        stageDate: "July 15, 2026 @ 2:00 PM",
        stagePlatform: "Zoom",
        details: "Additional context will be provided upon request",
        action: {
          kind: "send",
          primary: "Send",
          secondary: "View draft",
          tertiary: "Dismiss",
        },
      },
      {
        id: "cursor-attention",
        company: "Cursor",
        title: "Principal Product Engineer",
        ago: "2d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        stage: "N/A",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
      {
        id: "starbucks-attention",
        company: "Starbucks",
        title: "Staff Engineer",
        ago: "2d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        stage: "N/A",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
      {
        id: "oda-attention",
        company: "Oda Health",
        title: "Lead Product Engineer",
        ago: "3d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        stage: "N/A",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
    ],
  },
  {
    id: "recommended",
    title: "Recommended",
    count: 3,
    headerBg: "bg-[#f7fbff]",
    countBg: "bg-[#e5f1ff]",
    countText: "text-[#0091d9]",
    defaultOpen: true,
    columns: "compact",
    rows: [
      {
        id: "cursor-rec",
        company: "Cursor",
        title: "Principal Product Engineer",
        ago: "2d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
      {
        id: "starbucks-rec",
        company: "Starbucks",
        title: "Staff Engineer",
        ago: "2d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
      {
        id: "oda-rec",
        company: "Oda Health",
        title: "Lead Product Engineer",
        ago: "3d ago",
        owners: ["you"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        details: "Related details would appear here",
        action: {
          kind: "approve",
          primary: "Approve",
          secondary: "Dismiss",
        },
      },
    ],
  },
  {
    id: "submitted",
    title: "Submitted",
    count: 1,
    headerBg: "bg-[#eaffef]",
    countBg: "bg-[rgba(196,255,210,0.68)]",
    countText: "text-[#228000]",
    defaultOpen: true,
    columns: "compact",
    rows: [
      {
        id: "cursor-sub",
        company: "Cursor",
        title: "Principal Product Engineer",
        ago: "2d ago",
        owners: ["paraai"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        details: "Related details would appear here",
        action: { kind: "none", label: "No Action required" },
      },
    ],
  },
  {
    id: "in-process",
    title: "In Process",
    count: 4,
    headerBg: "bg-[#fcf3ff]",
    countBg: "bg-[#f0c2ff]",
    countText: "text-[#a3009d]",
    defaultOpen: true,
    columns: "full",
    showActionRequiredHeader: true,
    rows: [
      {
        id: "jpmorgan-process",
        company: "JPMorgan Chase",
        title: "Senior Software Developer",
        ago: "3d ago",
        owners: ["you", "conflict"],
        insight: "No hiring manager response after 5 business days",
        stage: "Technical assessment",
        stageDate: "July 15, 2026 @ 2:00 PM",
        stagePlatform: "Zoom",
        details: "Additional context will be provided upon request",
        action: {
          kind: "send",
          primary: "Send",
          secondary: "View draft",
          tertiary: "Ignore",
        },
      },
      {
        id: "google-process",
        company: "Google",
        title: "Product Developer",
        ago: "1d ago",
        owners: ["paraai"],
        insight:
          "Creative background in user-centered design with emphasis on mobile applications and accessibility",
        stage: "Portfolio review",
        stageDate: "July 20, 2026 @ 11:00 AM",
        stagePlatform: "Microsoft Teams",
        details: "Further insights into design philosophy available",
        action: { kind: "none", label: "No Action required" },
      },
      {
        id: "cursor-process",
        company: "Cursor",
        title: "Principal Product Engineer",
        ago: "6d ago",
        owners: ["paraai"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        stage: "Systems design interview",
        stageDate: "July 13, 2026 @ 10:30 AM",
        stagePlatform: "Google Meet",
        details: "Related details would appear here",
        action: { kind: "none", label: "No Action required" },
      },
      {
        id: "scale-process",
        company: "Scale AI",
        title: "Principal Product Engineer",
        ago: "6d ago",
        owners: ["paraai"],
        insight:
          "Strong match based on recent conversations about AI infrastructure and technical product ownership",
        stage: "Systems design interview",
        stageDate: "July 13, 2026 @ 10:30 AM",
        stagePlatform: "Google Meet",
        details: "Related details would appear here",
        action: { kind: "none", label: "No Action required" },
      },
    ],
  },
  {
    id: "closed",
    title: "Closed",
    count: 1,
    headerBg: "bg-[#fcffe7]",
    countBg: "bg-[#fff97f]",
    countText: "text-[#727400]",
    defaultOpen: false,
    columns: "compact",
    rows: [],
  },
];

export const schedulingConflict = {
  title: "Scheduling conflict",
  description:
    "Two interviews were booked independently and overlap by 30 minutes.",
  events: [
    {
      company: "Cursor",
      time: "10:30AM- 11:15AM",
      label: "Systems design interview",
    },
    {
      company: "Ramp",
      time: "10:00AM- 11:00AM",
      label: "Hiring Manager call",
    },
  ],
};
