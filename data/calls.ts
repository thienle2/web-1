export type ProfileTab =
  | "Overview"
  | "Opportunities"
  | "Resume"
  | "LinkedIn"
  | "Calls"
  | "Notes"
  | "Activity";

export type HighlightVariant = "yellow" | "private";

export interface TranscriptSegment {
  type: "text" | "highlight";
  content: string;
  id?: string;
  variant?: HighlightVariant;
}

export interface TranscriptLine {
  speaker: "Candidate" | "Recruiter";
  segments: TranscriptSegment[];
}

export interface HighlightPopup {
  id: string;
  title: string;
  body: string;
}

export const highlightPopups: Record<string, HighlightPopup> = {
  "team-preferences": {
    id: "team-preferences",
    title: "ParaAI Flag",
    body: "Fairly specific about what she wants from a team, but specific enough that some recruiters prefer to keep a candidate's own words private and paraphrase.",
  },
  "product-ownership": {
    id: "product-ownership",
    title: "ParaAI Flag",
    body: "Detailed description of product lifecycle involvement may reveal compensation or level expectations recruiters prefer to paraphrase before sharing with hiring managers.",
  },
  "ai-technologies": {
    id: "ai-technologies",
    title: "ParaAI Flag",
    body: "Candidate mentions specific AI infrastructure interests that could influence role matching—confirm whether to share verbatim or summarize.",
  },
};

export const introductionCall = {
  title: "Introduction call",
  date: "July 13, 2026 @ 10:30 AM",
  platform: "Google Meet",
  duration: "24 min",
  transcript: [
    {
      speaker: "Candidate",
      segments: [
        { type: "text", content: "I've learned a lot in my current role, but I'm ready for a new challenge. " },
        {
          type: "highlight",
          id: "team-preferences",
          variant: "yellow",
          content:
            "I'm looking for a collaborative team, interesting technical problems, and a place where engineering and product work closely together.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [
        {
          type: "text",
          content:
            "Great. Before we wrap up, are there any technologies or types of work you're especially excited about?",
        },
      ],
    },
    {
      speaker: "Candidate",
      segments: [
        {
          type: "text",
          content:
            "Definitely. I'm interested in modern web technologies and AI-powered products, and I'd love to keep growing as a full-stack engineer while contributing across the product development process.",
        },
      ],
    },
    {
      speaker: "Candidate",
      segments: [
        {
          type: "highlight",
          id: "product-ownership",
          variant: "yellow",
          content:
            "I really enjoy building products from the ground up and working on features that customers use every day. I like being involved early in the product lifecycle—understanding the problem, discussing technical tradeoffs, and then helping ship the solution. I've also enjoyed mentoring junior engineers and improving our engineering processes.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [
        { type: "text", content: "What prompted you to start exploring new opportunities?" },
      ],
    },
    {
      speaker: "Candidate",
      segments: [
        { type: "text", content: "I've learned a lot in my current role, " },
        {
          type: "highlight",
          id: "growth-plateau",
          variant: "private",
          content:
            "but I feel like I've reached a point where I'm looking for a bigger technical challenge. ",
        },
        {
          type: "text",
          content:
            "I'm hoping to join a team where I can take on more ownership, work on larger-scale systems, and continue learning from experienced engineers. I'm especially interested in companies building AI-enabled products because I think there's a lot of opportunity to create better user experiences there.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [
        {
          type: "text",
          content: "Are there any technologies or areas you're hoping to work with more?",
        },
      ],
    },
    {
      speaker: "Candidate",
      segments: [
        {
          type: "highlight",
          id: "ai-technologies",
          variant: "yellow",
          content:
            "Definitely. I'd like to continue growing with TypeScript and cloud technologies like AWS, but I'm also interested in learning more about AI infrastructure, LLM integrations, and building intelligent product experiences. I enjoy picking up new technologies if they help solve meaningful problems.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [
        { type: "text", content: "How would your teammates describe your working style?" },
      ],
    },
    {
      speaker: "Candidate",
      segments: [
        {
          type: "text",
          content:
            "I'd say collaborative and dependable. I like working closely with product managers and designers, and I try to communicate early when there are technical tradeoffs or implementation challenges. I'm someone who enjoys giving and receiving feedback because I think it leads to better products.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [{ type: "text", content: "What are you looking for in your next team?" }],
    },
    {
      speaker: "Candidate",
      segments: [
        {
          type: "text",
          content:
            "A collaborative culture with high engineering standards and a lot of trust. I enjoy environments where people take ownership, share knowledge, and move quickly without sacrificing quality. Having opportunities to mentor others while continuing to grow myself is also important.",
        },
      ],
    },
    {
      speaker: "Recruiter",
      segments: [
        {
          type: "text",
          content: "That aligns well with what we're building. Do you have any questions for me?",
        },
      ],
    },
  ] satisfies TranscriptLine[],
};

export const paraAiSummary = `Candidate shared six years of experience as a Full-Stack Software Engineer, primarily building and maintaining SaaS applications using React, Node.js, and modern web technologies. They are actively exploring new opportunities after feeling they have reached a growth plateau in their current role and are seeking greater ownership over technical decisions and product outcomes.

During the conversation, the candidate emphasized their preference for collaborative, cross-functional environments where engineering works closely with product and design to deliver impactful user experiences. They also expressed enthusiasm for tackling challenging technical problems, learning new technologies, and contributing to AI-powered products. Communication was clear and thoughtful throughout the call, and the candidate demonstrated strong motivation for both technical growth and long-term impact, suggesting a strong potential fit for fast-paced, product-driven engineering teams.`;
