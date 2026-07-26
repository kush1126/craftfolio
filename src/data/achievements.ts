import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "hackathon-finalist",
    title: "2× Hackathon Finalist",
    description: "Reached the finals of national-level hackathons twice, competing against 10,000+ teams.",
    date: "2023-2024",
    icon: "🏆",
    mcAdvancement: "The End is Near",
    pubgRank: "Ace",
  },
  {
    id: "shipped-to-prod",
    title: "Shipped to Production",
    description: "Deployed 4+ real-world applications used by actual users with zero downtime.",
    date: "2023",
    icon: "🚀",
    mcAdvancement: "Serious Dedication",
    pubgRank: "Gold",
  },
  {
    id: "fullstack-ai",
    title: "Fullstack × AI Fusion",
    description: "Mastered both fullstack engineering and AI integration — a rare combo.",
    date: "2024",
    icon: "⚡",
    mcAdvancement: "Enchanter",
    pubgRank: "Conqueror",
  },
  {
    id: "open-source",
    title: "Open Source Contributor",
    description: "Actively builds and shares tools on GitHub with the community.",
    date: "2023",
    icon: "🐙",
    mcAdvancement: "Adventure Time",
    pubgRank: "Silver",
  },
];
