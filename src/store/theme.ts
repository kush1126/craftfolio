import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Universe = "minecraft" | "pubg" | "human" | null;
export type PickaxeType = "netherite" | "diamond" | "golden" | null;

interface ThemeStore {
  universe: Universe;
  setUniverse: (u: Universe) => void;
  
  soundEnabled: boolean;
  toggleSound: () => void;
  
  // Minecraft-specific state
  pickaxeDurability: number; 
  selectedPickaxe: PickaxeType;
  setPickaxe: (p: PickaxeType) => void;
  decreasePickaxe: () => void;
  
  unlockedAchievements: string[];
  unlockAchievement: (id: string) => void;
  
  // PUBG-specific state
  killFeedItems: string[];
  addKillFeed: (msg: string) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      universe: null,
      setUniverse: (u) => set({ universe: u }),
      
      soundEnabled: true,
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      
      pickaxeDurability: 10,
      selectedPickaxe: null,
      setPickaxe: (p) => set({ 
        selectedPickaxe: p, 
        pickaxeDurability: p === 'netherite' ? 100 : p === 'diamond' ? 50 : 20 
      }),
      decreasePickaxe: () =>
        set((s) => ({ pickaxeDurability: Math.max(0, s.pickaxeDurability - 1) })),
        
      unlockedAchievements: [],
      unlockAchievement: (id) =>
        set((s) =>
          s.unlockedAchievements.includes(id)
            ? s
            : { unlockedAchievements: [...s.unlockedAchievements, id] }
        ),
        
      killFeedItems: [
        "Kush deployed v2.0 to production.",
        "Kush eliminated 3 critical bugs.",
        "Kush won the hackathon finals.",
        "Kush shipped FlowMind AI feature.",
        "Kush survived a 36-hour hackathon.",
      ],
      addKillFeed: (msg) =>
        set((s) => ({ killFeedItems: [...s.killFeedItems, msg].slice(-5) })),
    }),
    {
      name: "craftfolio-storage",
    }
  )
);
