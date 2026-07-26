import type { Portfolio } from "@/types";

export const portfolio: Portfolio = {
  name: "Kush Maurya",
  tagline: "Fullstack Developer · AI Engineer",
  bio: "I build things that live on the internet — from sleek frontends to powerful AI systems. Currently exploring the intersection of LLMs, agents, and real-world product engineering.",
  email: "kushmaurya1126@gmail.com",
  location: "India 🇮🇳",
  avatar: "/shared/profile.jpg",
  resume: "/shared/resume.pdf",
  socials: [
    { platform: "GitHub", url: "https://github.com/kush1126", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/kush-maurya", icon: "linkedin" },
    { platform: "Twitter", url: "https://twitter.com/kush1126", icon: "twitter" },
    { platform: "Email", url: "mailto:kushmaurya1126@gmail.com", icon: "mail" },
  ],
  stats: {
    commits: 500,
    repos: 18,
    stars: 42,
    hackathons: 4,
    projectsShipped: 6,
  },
};
