import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "freelance",
    company: "Freelance",
    role: "Fullstack Developer",
    period: "2023 – Present",
    description: [
      "Built and delivered 4+ production web applications for clients across pharma, services, and education sectors.",
      "Integrated AI features including LLM-powered search, chatbots, and automation pipelines.",
      "Managed full project lifecycle from requirements to deployment on Vercel and AWS.",
    ],
    tech: ["Next.js", "Node.js", "OpenAI", "MongoDB", "Firebase"],
    mcLocation: "Ancient City",
    pubgLocation: "Military Base",
  },
  {
    id: "hackathons",
    company: "Smart India Hackathon & Others",
    role: "Team Lead / Developer",
    period: "2023 – 2024",
    description: [
      "2× National Hackathon Finalist — led teams of 4-6 to build working prototypes under 36-hour constraints.",
      "Won internal institute-level hackathon with an AI-powered student performance tracker.",
      "Specialized in rapid prototyping and pitching technical solutions to judges.",
    ],
    tech: ["React", "Python", "Flask", "Firebase", "TensorFlow"],
    mcLocation: "Nether Fortress",
    pubgLocation: "School (Erangel)",
  },
  {
    id: "college",
    company: "College (B.Tech CSE)",
    role: "Student Developer",
    period: "2022 – 2026",
    description: [
      "Pursuing B.Tech in Computer Science Engineering.",
      "Built 10+ projects exploring web dev, AI/ML, mobile development, and cloud deployments.",
      "Active in coding clubs, tech fests, and open source contributions.",
    ],
    tech: ["C++", "Python", "Java", "Web Dev", "DSA"],
    mcLocation: "Village",
    pubgLocation: "Pochinki",
  },
];
