export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  live?: string;
  status: "live" | "in-progress" | "archived";
  // Minecraft theme
  mcBiome: "village" | "ancient-city" | "castle" | "outpost" | "nether" | "end";
  mcOreType: "diamond" | "emerald" | "gold" | "redstone" | "iron";
  // PUBG theme
  pubgCrateType: "airdrop" | "supply" | "ammo" | "medkit";
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
  tech: string[];
  // Minecraft theme
  mcLocation: string;
  // PUBG theme
  pubgLocation: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "language" | "framework" | "tool" | "ai" | "database" | "cloud";
  icon: string;
  // Minecraft enchantment level (I–V)
  enchantLevel: "I" | "II" | "III" | "IV" | "V";
  // PUBG weapon
  pubgWeapon: string;
  pubgStars: number; // 1-5
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  // Minecraft advancement
  mcAdvancement: string;
  // PUBG rank
  pubgRank: "Bronze" | "Silver" | "Gold" | "Platinum" | "Ace" | "Conqueror";
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Portfolio {
  name: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  avatar: string;
  resume: string;
  socials: SocialLink[];
  stats: {
    commits: number;
    repos: number;
    stars: number;
    hackathons: number;
    projectsShipped: number;
  };
}
