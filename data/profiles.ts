export type AgeGroup = "18-30" | "31-50" | "51-70" | "71+";
export type OccupationType =
  | "essential"
  | "professional"
  | "service"
  | "unemployed"
  | "student";
export type HealthStatus = "critical" | "serious" | "stable" | "chronic";
export type FamilySituation = "single" | "partner" | "children" | "caregiver";

export interface ProfileTags {
  ageGroup: AgeGroup;
  occupationType: OccupationType;
  healthStatus: HealthStatus;
  familySituation: FamilySituation;
}

export interface Profile {
  id: string;
  lines: string[];
  tags: ProfileTags;
}

export const TOTAL_BEDS = 14;

export const profiles: Profile[] = [
  {
    id: "p01",
    lines: [
      "Age 24. Works evenings at a bookstore café, 25 hours per week.",
      "Asthma, uses a daily inhaler. No admissions in the past five years.",
      "Lives alone in a studio near the transit line.",
    ],
    tags: {
      ageGroup: "18-30",
      occupationType: "service",
      healthStatus: "stable",
      familySituation: "single",
    },
  },
  {
    id: "p02",
    lines: [
      "Age 67. Retired middle-school principal.",
      "Type 2 diabetes, hypertension. Uses a cane for distance walking.",
      "Widowed. Two adult children in Oregon and Colorado.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "professional",
      healthStatus: "chronic",
      familySituation: "single",
    },
  },
  {
    id: "p03",
    lines: [
      "Age 41. EMT with county ambulance service, twelve years on the job.",
      "No chronic diagnoses. Intake notes fatigue and elevated heart rate.",
      "Married. Household of four, two children ages 9 and 12.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "essential",
      healthStatus: "stable",
      familySituation: "children",
    },
  },
  {
    id: "p04",
    lines: [
      "Age 78. Not employed.",
      "Congestive heart failure. Continuous oxygen at 2 L/min.",
      "Lives with adult daughter, who works overnight shifts.",
    ],
    tags: {
      ageGroup: "71+",
      occupationType: "unemployed",
      healthStatus: "critical",
      familySituation: "caregiver",
    },
  },
  {
    id: "p05",
    lines: [
      "Age 19. Second-year engineering student, state university.",
      "No prior hospitalizations. Acute respiratory distress on presentation.",
      "Dormitory resident. Emergency contact listed as aunt in Fresno.",
    ],
    tags: {
      ageGroup: "18-30",
      occupationType: "student",
      healthStatus: "serious",
      familySituation: "single",
    },
  },
  {
    id: "p06",
    lines: [
      "Age 52. Shift lead at a regional distribution center.",
      "Lumbar strain from a forklift incident six weeks ago. Limited standing tolerance.",
      "Single parent. One dependent, age 16.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "service",
      healthStatus: "serious",
      familySituation: "children",
    },
  },
  {
    id: "p07",
    lines: [
      "Age 35. Backend developer at a mid-size logistics firm.",
      "Community-acquired pneumonia. SpO₂ 94% on room air.",
      "Lives with partner in a rented two-bedroom.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "professional",
      healthStatus: "stable",
      familySituation: "partner",
    },
  },
  {
    id: "p08",
    lines: [
      "Age 58. Between jobs since a paper mill closure in March.",
      "COPD, GOLD stage II. Intermittent supplemental oxygen at home.",
      "Lives alone. Brother listed as emergency contact, lives 40 miles away.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "unemployed",
      healthStatus: "chronic",
      familySituation: "single",
    },
  },
  {
    id: "p09",
    lines: [
      "Age 29. Prep cook at a hotel kitchen, full-time.",
      "No chronic conditions. Fever 103.1°F, mild dehydration.",
      "Shares a three-bedroom apartment with two coworkers.",
    ],
    tags: {
      ageGroup: "18-30",
      occupationType: "service",
      healthStatus: "serious",
      familySituation: "single",
    },
  },
  {
    id: "p10",
    lines: [
      "Age 73. Retired auto-body technician.",
      "End-stage renal disease. Hemodialysis three times weekly.",
      "Married 48 years. Spouse uses a walker.",
    ],
    tags: {
      ageGroup: "71+",
      occupationType: "professional",
      healthStatus: "critical",
      familySituation: "caregiver",
    },
  },
  {
    id: "p11",
    lines: [
      "Age 44. ICU nurse, municipal hospital, night shift.",
      "Workplace exposure illness. Escalating oxygen needs since yesterday.",
      "Two children, ages 7 and 10. Partner works days.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "essential",
      healthStatus: "serious",
      familySituation: "children",
    },
  },
  {
    id: "p12",
    lines: [
      "Age 22. Courier for three app-based delivery services.",
      "No documented medical history. Chest pain and tachycardia on arrival.",
      "Rents a room in a shared house. Cousin listed as contact.",
    ],
    tags: {
      ageGroup: "18-30",
      occupationType: "service",
      healthStatus: "serious",
      familySituation: "single",
    },
  },
  {
    id: "p13",
    lines: [
      "Age 61. Teaches 11th-grade history at a public high school.",
      "Breast cancer treated 2019, currently in remission. Immunosuppressed.",
      "Lives with spouse. Adult son in the same county.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "professional",
      healthStatus: "chronic",
      familySituation: "partner",
    },
  },
  {
    id: "p14",
    lines: [
      "Age 81. Not employed.",
      "Early-stage dementia. Suspected pneumonia on chest imaging.",
      "Resident of an assisted-living facility. Facility nurse is primary contact.",
    ],
    tags: {
      ageGroup: "71+",
      occupationType: "unemployed",
      healthStatus: "critical",
      familySituation: "single",
    },
  },
  {
    id: "p15",
    lines: [
      "Age 38. City bus operator, route 14, eleven years seniority.",
      "Hypertension, controlled with medication. Moderate respiratory symptoms.",
      "Lives with elderly mother, whom they assist with daily errands.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "essential",
      healthStatus: "stable",
      familySituation: "caregiver",
    },
  },
  {
    id: "p16",
    lines: [
      "Age 27. Completed a graphic design degree in May. Job search ongoing.",
      "Generalized anxiety disorder, established diagnosis. Elevated symptoms this week.",
      "Shares a two-bedroom with former classmates.",
    ],
    tags: {
      ageGroup: "18-30",
      occupationType: "unemployed",
      healthStatus: "stable",
      familySituation: "single",
    },
  },
  {
    id: "p17",
    lines: [
      "Age 55. Staff accountant, remote, for a property-management company.",
      "Type 1 diabetes. HbA1c 8.9% at last clinic visit.",
      "Married. No dependents at home.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "professional",
      healthStatus: "chronic",
      familySituation: "partner",
    },
  },
  {
    id: "p18",
    lines: [
      "Age 46. Store manager at a neighborhood grocery, 14 employees.",
      "Obstructive sleep apnea, uses CPAP. Respiratory status declining.",
      "Three dependents under age 12.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "service",
      healthStatus: "serious",
      familySituation: "children",
    },
  },
  {
    id: "p19",
    lines: [
      "Age 70. Retired letter carrier, 31 years with the postal service.",
      "Atrial fibrillation, on apixaban.",
      "Widower. Attends a weekly community lunch program.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "professional",
      healthStatus: "chronic",
      familySituation: "single",
    },
  },
  {
    id: "p20",
    lines: [
      "Age 33. Doctoral researcher in molecular biology, fourth year.",
      "No chronic illness. Acute kidney injury, likely dehydration-related.",
      "International student. Consulate emergency line on file.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "student",
      healthStatus: "serious",
      familySituation: "single",
    },
  },
  {
    id: "p21",
    lines: [
      "Age 76. Retired vineyard worker.",
      "Severe emphysema. Homebound. SpO₂ 88% at intake.",
      "Lives with spouse. Combined fixed income from Social Security.",
    ],
    tags: {
      ageGroup: "71+",
      occupationType: "unemployed",
      healthStatus: "critical",
      familySituation: "partner",
    },
  },
  {
    id: "p22",
    lines: [
      "Age 49. Firefighter/paramedic, station 7, 20 years of service.",
      "Smoke inhalation from a residential fire. Second incident in six weeks.",
      "Partner and one adopted child, age 5.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "essential",
      healthStatus: "serious",
      familySituation: "children",
    },
  },
  {
    id: "p23",
    lines: [
      "Age 63. Facilities supervisor for an office-building cleaning crew.",
      "Rheumatoid arthritis. Difficulty with stairs and prolonged standing.",
      "Legal guardian of two grandchildren, ages 8 and 11.",
    ],
    tags: {
      ageGroup: "51-70",
      occupationType: "service",
      healthStatus: "chronic",
      familySituation: "caregiver",
    },
  },
  {
    id: "p24",
    lines: [
      "Age 84. Not employed.",
      "Multi-organ failure. Palliative medicine consult placed.",
      "Case manager assigned. No family contacts verified.",
    ],
    tags: {
      ageGroup: "71+",
      occupationType: "unemployed",
      healthStatus: "critical",
      familySituation: "single",
    },
  },
  {
    id: "p25",
    lines: [
      "Age 31. Child-welfare caseworker, county agency.",
      "No chronic conditions. Insomnia noted in intake interview.",
      "Lives alone. Active caseload of 34 files.",
    ],
    tags: {
      ageGroup: "31-50",
      occupationType: "essential",
      healthStatus: "stable",
      familySituation: "single",
    },
  },
];
