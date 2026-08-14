export interface LinkedInExperience {
  title: string;
  company: string;
  dateRange: string;
  duration: string;
}

export interface LinkedInInsight {
  label: string;
  body: string;
}

export const linkedInData = {
  syncedDate: "7/12/2026",
  profileUrl: "linkedin.com/in/michael-anderson-dev",
  profile: {
    name: "Michael Anderson",
    headline: "Software Engineer II at Stripe",
    location: "San Francisco, California, United States",
    connections: "500+ connections",
  },
  experience: [
    {
      title: "Software Engineer II",
      company: "Stripe",
      dateRange: "Mar 2022 – Present",
      duration: "2 yr 5 mo",
    },
    {
      title: "Software Engineer",
      company: "Salesforce",
      dateRange: "Jan 2020 – Feb 2022",
      duration: "2 yr 2 mo",
    },
    {
      title: "Junior Software Engineer",
      company: "Zendesk",
      dateRange: "Jul 2018 – Dec 2019",
      duration: "1 yr 6 mo",
    },
  ] satisfies LinkedInExperience[],
  skills: [
    "React",
    "Next.js",
    "JavaScript",
    "MongoDB",
    "TypeScript",
    "HTML/CSS",
    "Express",
    "REST/GraphQL APIs",
    "Node.js",
  ],
  education: {
    school: "University of Washington",
    degree: "B.S. Computer Science",
    dates: "2014 – 2018",
  },
  insights: [
    {
      label: "Tenure pattern",
      body: "Roughly 2-year steps with increasing scope each move — consistent, not a red flag on stability",
    },
    {
      label: "Trajectory",
      body: "Junior → mid → current level, each step at a company with a materially larger user base",
    },
    {
      label: "Endorsed for",
      body: "Mentorship shows up here but not on the resume — worth asking about directly.",
    },
  ] satisfies LinkedInInsight[],
} as const;
