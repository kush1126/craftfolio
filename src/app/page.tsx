"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/store/theme";
import type { Universe } from "@/store/theme";
import { audio } from "@/utils/audio";

const experiences = [
  {
    id: "minecraft" as Universe,
    title: "Minecraft Mode",
    subtitle: '"Craft through my journey."',
    description: "Mine through my skills, craft projects, explore biomes of experience.",
    emoji: "⛏️",
    color: "#5D9B35",
    border: "#3D6B22",
    bg: "linear-gradient(135deg, #1a2e0a 0%, #0d1f05 50%, #0a1503 100%)",
    glow: "rgba(93,155,53,0.4)",
    tag: "SURVIVAL MODE",
    tagColor: "#5D9B35",
    features: ["Block animations", "Pixel cursors", "Achievement popups", "Day/Night cycle"],
    blockChar: "▣",
  },
  {
    id: "pubg" as Universe,
    title: "PUBG Mode",
    subtitle: '"Drop into my career."',
    description: "Parachute in, loot my skills, survive the portfolio battle royale.",
    emoji: "🪖",
    color: "#D4A017",
    border: "#8B6914",
    bg: "linear-gradient(135deg, #1a1400 0%, #0d0e00 50%, #0a0900 100%)",
    glow: "rgba(212,160,23,0.4)",
    tag: "BATTLE ROYALE",
    tagColor: "#D4A017",
    features: ["Parachute intro", "Supply crates", "Kill feed", "Crosshair cursor"],
    blockChar: "◎",
  },
  {
    id: "human" as Universe,
    title: "Human Mode",
    subtitle: '"Just show me the portfolio."',
    description: "Clean, modern, professional. Apple-meets-Linear aesthetic.",
    emoji: "👤",
    color: "#A8A8A8",
    border: "#555",
    bg: "linear-gradient(135deg, #0a0a0a 0%, #111 50%, #0d0d0d 100%)",
    glow: "rgba(168,168,168,0.3)",
    tag: "PROFESSIONAL",
    tagColor: "#A8A8A8",
    features: ["3D animations", "Glassmorphism", "Smooth scroll", "Interactive 3D"],
    blockChar: "○",
  },
];

export default function ChoosePage() {
  const router = useRouter();
  const setUniverse = useThemeStore((s) => s.setUniverse);
  const [selected, setSelected] = useState<Universe>(null);
  const [launching, setLaunching] = useState(false);

  const handleSelect = async (id: Universe) => {
    setSelected(id);
    setLaunching(true);
    setUniverse(id);
    await new Promise((r) => setTimeout(r, 800));
    router.push(`/${id}`);
  };

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "#050505" }}
    >
      {/* Scanline overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 px-4"
      >
        <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#555", fontFamily: "var(--font-mono)" }}>
          Kush Maurya · Portfolio 2025
        </p>
        <h1
          className="text-4xl md:text-6xl font-bold mb-4"
          style={{
            fontFamily: "var(--font-mono)",
            background: "linear-gradient(135deg, #fff 30%, #888 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          CHOOSE YOUR
          <br />
          REALITY
        </h1>
        <p style={{ color: "#555", fontFamily: "var(--font-mono)", fontSize: "14px" }}>
          ═══════════════════════════════
        </p>
        <p className="mt-4 text-sm" style={{ color: "#666" }}>
          How do you want to know me?
        </p>
      </motion.div>

      {/* Experience Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 w-full max-w-6xl">
        {experiences.map((exp, i) => (
          <motion.button
            key={exp.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onMouseEnter={() => {
              audio.setEnabled(useThemeStore.getState().soundEnabled);
              audio.playHover();
            }}
            onClick={() => {
              audio.setEnabled(useThemeStore.getState().soundEnabled);
              audio.playClick();
              handleSelect(exp.id);
            }}
            disabled={launching}
            className="relative text-left rounded-lg p-6 border transition-all duration-300 cursor-pointer group"
            style={{
              background: exp.bg,
              borderColor: selected === exp.id ? exp.color : exp.border,
              boxShadow: selected === exp.id
                ? `0 0 40px ${exp.glow}, 0 0 80px ${exp.glow}50, inset 0 0 30px ${exp.glow}20`
                : `0 0 0px transparent`,
              outline: "none",
            }}
          >
            {/* Tag */}
            <div
              className="inline-block text-xs px-2 py-1 rounded mb-4 font-bold tracking-widest"
              style={{
                background: `${exp.color}15`,
                border: `1px solid ${exp.color}40`,
                color: exp.color,
              }}
            >
              {exp.blockChar} {exp.tag}
            </div>

            {/* Title */}
            <h2
              className="text-xl font-bold mb-1"
              style={{ color: exp.color, fontFamily: "var(--font-mono)" }}
            >
              {exp.title}
            </h2>
            <p className="text-xs mb-4 italic" style={{ color: `${exp.color}99` }}>
              {exp.subtitle}
            </p>
            <p className="text-sm mb-6" style={{ color: "#888", lineHeight: "1.6" }}>
              {exp.description}
            </p>

            {/* Features */}
            <ul className="space-y-1 mb-6">
              {exp.features.map((f) => (
                <li key={f} className="text-xs flex items-center gap-2" style={{ color: "#666" }}>
                  <span style={{ color: exp.color }}>›</span> {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div
              className="flex items-center gap-2 text-sm font-bold transition-all"
              style={{ color: exp.color }}
            >
              <span className="group-hover:translate-x-1 transition-transform">
                {selected === exp.id ? "Loading..." : "Enter →"}
              </span>
            </div>

            {/* Glow border on hover */}
            <div
              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{ boxShadow: `inset 0 0 20px ${exp.glow}30` }}
            />
          </motion.button>
        ))}
      </div>

      {/* Footer hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-16 text-xs tracking-widest"
        style={{ color: "#333", fontFamily: "var(--font-mono)" }}
      >
        ALL UNIVERSES — ONE DEVELOPER
      </motion.p>

      {/* Launch transition overlay */}
      <AnimatePresence>
        {launching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "#000" }}
          >
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-white text-2xl font-bold tracking-widest"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {selected === "minecraft" && "⛏️ Mining your experience..."}
              {selected === "pubg" && "🪂 Dropping in..."}
              {selected === "human" && "✦ Loading portfolio..."}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
