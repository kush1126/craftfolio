"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useThemeStore } from "@/store/theme";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { BreakableBlock } from "@/components/minecraft/BreakableBlock";
import { PickaxeType } from "@/store/theme";
import { audio } from "@/utils/audio";
import { Steve3D } from "@/components/minecraft/Steve3D";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Bounds } from "@react-three/drei";
import * as THREE from "three";

// ── Background Environment ────────────────────────────────────────────────────
function Clouds() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-50 z-[-5]">
      <motion.div
        animate={{ x: ["-10vw", "110vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] w-48 h-20 bg-white"
        style={{ borderRadius: "2px", boxShadow: "8px 8px 0px rgba(0,0,0,0.1)" }}
      />
      <motion.div
        animate={{ x: ["-20vw", "120vw"] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear", delay: 10 }}
        className="absolute top-[25%] w-64 h-24 bg-white"
        style={{ borderRadius: "2px", boxShadow: "8px 8px 0px rgba(0,0,0,0.1)" }}
      />
      <motion.div
        animate={{ x: ["-15vw", "115vw"] }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear", delay: 30 }}
        className="absolute top-[15%] w-56 h-16 bg-white"
        style={{ borderRadius: "2px", boxShadow: "8px 8px 0px rgba(0,0,0,0.1)" }}
      />
    </div>
  );
}

function Animals({ isNether = false }: { isNether?: boolean }) {
  return (
    <div className="absolute bottom-24 left-0 right-0 h-16 pointer-events-none overflow-hidden z-[5]">
      <motion.div
        animate={{ x: ["-10vw", "110vw"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 text-4xl"
        style={{ transform: "scaleX(-1)" }}
      >
        {isNether ? "🐗" : "🐷"}
      </motion.div>
      <motion.div
        animate={{ x: ["110vw", "-10vw"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear", delay: 8 }}
        className="absolute bottom-0 text-3xl"
      >
        {isNether ? "💀" : "🐔"}
      </motion.div>
    </div>
  );
}

function SectionBackground({ texture, filter = "none", overlay = "rgba(0,0,0,0.4)" }: { texture: string; filter?: string; overlay?: string }) {
  return (
    <>
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{ 
          backgroundImage: `url('/minecraft/${texture}.png')`,
          backgroundSize: "128px",
          imageRendering: "pixelated",
          filter,
        }} 
      />
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: overlay }}
      />
    </>
  );
}

// ── Achievement Popup ──────────────────────────────────────────────────────────
function AchievementPopup({ title, desc, onDone }: { title: string; desc: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ x: "110%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "110%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-6 right-6 z-[9999] flex items-center gap-3 px-4 py-3 rounded-sm"
      style={{
        background: "#212121",
        border: "2px solid #555",
        boxShadow: "4px 4px 0px #000",
        minWidth: "260px",
      }}
    >
      <span style={{ fontSize: "28px" }}>🏆</span>
      <div>
        <p style={{ color: "#FFFF55", fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: "bold" }}>
          Achievement Get!
        </p>
        <p style={{ color: "#FFF", fontFamily: "var(--font-mono)", fontSize: "14px" }}>{title}</p>
        <p style={{ color: "#AAA", fontFamily: "var(--font-mono)", fontSize: "10px" }}>{desc}</p>
      </div>
    </motion.div>
  );
}

// ── Hotbar Nav ─────────────────────────────────────────────────────────────────
const navItems = [
  { label: "Spawn", icon: "🏠", href: "#spawn" },
  { label: "Stats", icon: "📜", href: "#stats" },
  { label: "Crafting", icon: "⚒️", href: "#crafting" },
  { label: "Adventure", icon: "🗺️", href: "#adventure" },
  { label: "Enchant", icon: "✨", href: "#enchant" },
  { label: "Advancements", icon: "🏆", href: "#advancements" },
  { label: "Portal", icon: "🌀", href: "#portal" },
  { label: "Map", icon: "🗺️", href: "#map" },
  { label: "Chest", icon: "📦", href: "#resume" },
];

function Hotbar({ active }: { active: number }) {
  return (
    <div
      className="fixed top-6 left-1/2 z-50 flex gap-1 p-1 rounded-sm"
      style={{
        transform: "translateX(-50%)",
        background: "#1A1A1A",
        border: "2px solid #555",
        boxShadow: "4px 4px 0px #000",
      }}
    >
      {navItems.map((item, i) => (
        <a
          key={item.label}
          href={item.href}
          title={item.label}
          className="flex flex-col items-center justify-center transition-all"
          style={{
            width: 44,
            height: 44,
            background: active === i ? "#555" : "#2D2D2D",
            border: active === i ? "2px solid #FFFF55" : "2px solid #3D3D3D",
            borderRadius: "2px",
            fontSize: "20px",
            textDecoration: "none",
          }}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

// ── HUD (Hearts + XP) ─────────────────────────────────────────────────────────
function HUD() {
  const pickaxeDurability = useThemeStore((s) => s.pickaxeDurability);
  const hearts = Math.ceil((pickaxeDurability / 10) * 10);

  return (
    <div className="fixed bottom-[80px] left-1/2 -translate-x-1/2 z-50 flex justify-between w-[400px]">
      <div className="flex gap-0.5">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} style={{ fontSize: "18px" }}>
            {i < hearts ? "❤️" : "🖤"}
          </span>
        ))}
      </div>
      <div className="flex gap-0.5" style={{ transform: "scaleX(-1)" }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} style={{ fontSize: "18px" }}>🍗</span>
        ))}
      </div>
    </div>
  );
}

// ── Project Card (Ore Block) ───────────────────────────────────────────────────
const oreColors: Record<string, { primary: string; light: string; dark: string }> = {
  diamond: { primary: "#33E5E5", light: "#7FFFFF", dark: "#0AA0A0" },
  emerald: { primary: "#5DFC62", light: "#A0FFA3", dark: "#2AA32D" },
  gold: { primary: "#FFD700", light: "#FFE87A", dark: "#B8860B" },
  redstone: { primary: "#FF2200", light: "#FF6655", dark: "#8B0000" },
  iron: { primary: "#C0C0C0", light: "#E8E8E8", dark: "#888888" },
};

function ProjectCard({ project, onUnlock }: { project: typeof projects[0]; onUnlock: () => void }) {
  const colors = oreColors[project.mcOreType];

  const oreCover = (
    <div
      className="w-full h-full p-4 relative flex items-center justify-center"
      style={{
        backgroundImage: `url('/minecraft/${project.mcOreType}_ore.png')`,
        backgroundSize: "64px",
        imageRendering: "pixelated",
        border: `3px solid ${colors.primary}`,
      }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ borderTop: `4px solid ${colors.light}80`, borderLeft: `4px solid ${colors.light}80` }} />
      <p 
        style={{ 
          fontFamily: "var(--font-mono)", 
          fontSize: 16, 
          fontWeight: "bold", 
          color: colors.primary,
          background: "rgba(0,0,0,0.7)",
          padding: "4px 12px",
          border: `1px solid ${colors.primary}`,
          zIndex: 10
        }}
      >
        {project.mcOreType.toUpperCase()} ORE
      </p>
    </div>
  );

  return (
    <BreakableBlock id={`project-${project.id}`} cover={oreCover} onUnlock={onUnlock}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 rounded-sm flex flex-col items-center text-center"
        style={{
          background: "#1A1A1A",
          border: `2px solid ${colors.primary}`,
          boxShadow: `0 0 30px ${colors.primary}40`,
          minHeight: 180,
        }}
      >
        <div className="flex flex-col items-center justify-center gap-2 mb-2">
          <span style={{ color: colors.primary, fontSize: 18 }}>📦</span>
          <h3 style={{ fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: "bold", color: "#FFF" }}>
            {project.name}
          </h3>
          <span style={{
            fontSize: 10, padding: "2px 6px", borderRadius: 2,
            background: project.status === "live" ? "#1C3F1F" : "#3F3000",
            color: project.status === "live" ? "#39F547" : "#FFD700",
            border: `1px solid ${project.status === "live" ? "#39F547" : "#FFD700"}`,
            fontFamily: "var(--font-mono)",
          }}>
            {project.status.toUpperCase()}
          </span>
        </div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#AAA", marginBottom: 10, lineHeight: 1.6, textAlign: "center" }}>
          {project.description}
        </p>
        <div className="flex flex-wrap justify-center gap-1 mb-3">
          {project.tech.map((t) => (
            <span key={t} style={{
              fontSize: 10, padding: "2px 6px", borderRadius: 2,
              background: "#2D2D2D", color: "#888",
              border: "1px solid #3D3D3D", fontFamily: "var(--font-mono)",
            }}>
              {t}
            </span>
          ))}
        </div>
        <div className="flex justify-center gap-3 mt-auto pt-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" style={{ color: colors.primary, fontSize: 12, fontFamily: "var(--font-mono)" }}>
              GitHub →
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" style={{ color: colors.primary, fontSize: 12, fontFamily: "var(--font-mono)" }}>
              Live →
            </a>
          )}
        </div>
      </motion.div>
    </BreakableBlock>
  );
}

// ── Pickaxe Picker Modal ──────────────────────────────────────────────────────
function PickaxePicker() {
  const setPickaxe = useThemeStore((s) => s.setPickaxe);
  const soundEnabled = useThemeStore((s) => s.soundEnabled);

  const handlePick = (p: PickaxeType) => {
    audio.setEnabled(soundEnabled);
    audio.playClick();
    setPickaxe(p);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="p-8 rounded-sm max-w-2xl w-full text-center"
        style={{ background: "#2D2D2D", border: "4px solid #555", boxShadow: "0 0 50px rgba(0,0,0,0.5)" }}
      >
        <h2 style={{ fontFamily: "var(--font-mono)", fontSize: 24, color: "#FFF", marginBottom: 20 }}>Select Your Pickaxe</h2>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "#AAA", marginBottom: 40 }}>
          Stronger pickaxes require fewer hits to mine blocks.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button 
            onClick={() => handlePick('netherite')}
            className="p-6 hover:bg-black/20 border-2 border-transparent hover:border-purple-500 transition-all cursor-pointer flex flex-col items-center justify-center gap-2"
          >
            <img src="/minecraft/netherite_pickaxe.png" alt="Netherite Pickaxe" style={{ width: 80, height: 80, imageRendering: "pixelated" }} />
            <h3 className="font-bold text-purple-400 mt-2">Netherite</h3>
            <p className="text-xs text-gray-400">2 Hits to break</p>
          </button>
          <button 
            onClick={() => handlePick('diamond')}
            className="p-6 hover:bg-black/20 border-2 border-transparent hover:border-cyan-400 transition-all cursor-pointer flex flex-col items-center justify-center gap-2"
          >
            <img src="/minecraft/diamond_pickaxe.png" alt="Diamond Pickaxe" style={{ width: 80, height: 80, imageRendering: "pixelated" }} />
            <h3 className="font-bold text-cyan-400 mt-2">Diamond</h3>
            <p className="text-xs text-gray-400">5 Hits to break</p>
          </button>
          <button 
            onClick={() => handlePick('golden')}
            className="p-6 hover:bg-black/20 border-2 border-transparent hover:border-yellow-400 transition-all cursor-pointer flex flex-col items-center justify-center gap-2"
          >
            <img src="/minecraft/golden_pickaxe.png" alt="Golden Pickaxe" style={{ width: 80, height: 80, imageRendering: "pixelated" }} />
            <h3 className="font-bold text-yellow-400 mt-2">Golden</h3>
            <p className="text-xs text-gray-400">10 Hits to break</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ── Minecraft SVGs for Player Card ─────────────────────────────────────────────
const MinecraftHeart = ({ filled = true }: { filled?: boolean }) => {
  const pixels = filled ? [
    { x: 1, y: 0, c: "#000" }, { x: 2, y: 0, c: "#000" }, { x: 5, y: 0, c: "#000" }, { x: 6, y: 0, c: "#000" },
    { x: 0, y: 1, c: "#000" }, { x: 3, y: 1, c: "#000" }, { x: 4, y: 1, c: "#000" }, { x: 7, y: 1, c: "#000" },
    { x: 1, y: 1, c: "#f51515" }, { x: 2, y: 1, c: "#f51515" }, { x: 5, y: 1, c: "#f51515" }, { x: 6, y: 1, c: "#f51515" },
    { x: 0, y: 2, c: "#000" }, { x: 8, y: 2, c: "#000" },
    { x: 1, y: 2, c: "#ffffff" }, { x: 2, y: 2, c: "#f51515" }, { x: 3, y: 2, c: "#f51515" }, { x: 4, y: 2, c: "#f51515" },
    { x: 5, y: 2, c: "#f51515" }, { x: 6, y: 2, c: "#f51515" }, { x: 7, y: 2, c: "#f51515" },
    { x: 0, y: 3, c: "#000" }, { x: 8, y: 3, c: "#000" },
    { x: 1, y: 3, c: "#f51515" }, { x: 2, y: 3, c: "#f51515" }, { x: 3, y: 3, c: "#f51515" }, { x: 4, y: 3, c: "#f51515" },
    { x: 5, y: 3, c: "#f51515" }, { x: 6, y: 3, c: "#f51515" }, { x: 7, y: 3, c: "#9c0a0a" },
    { x: 0, y: 4, c: "#000" }, { x: 8, y: 4, c: "#000" },
    { x: 1, y: 4, c: "#f51515" }, { x: 2, y: 4, c: "#f51515" }, { x: 3, y: 4, c: "#f51515" }, { x: 4, y: 4, c: "#f51515" },
    { x: 5, y: 4, c: "#f51515" }, { x: 6, y: 4, c: "#9c0a0a" }, { x: 7, y: 4, c: "#9c0a0a" },
    { x: 0, y: 5, c: "#000" }, { x: 8, y: 5, c: "#000" },
    { x: 1, y: 5, c: "#f51515" }, { x: 2, y: 5, c: "#f51515" }, { x: 3, y: 5, c: "#f51515" }, { x: 4, y: 5, c: "#f51515" },
    { x: 5, y: 5, c: "#9c0a0a" }, { x: 6, y: 5, c: "#9c0a0a" }, { x: 7, y: 5, c: "#9c0a0a" },
    { x: 1, y: 6, c: "#000" }, { x: 7, y: 6, c: "#000" },
    { x: 2, y: 6, c: "#f51515" }, { x: 3, y: 6, c: "#f51515" }, { x: 4, y: 6, c: "#f51515" }, { x: 6, y: 6, c: "#9c0a0a" },
    { x: 5, y: 6, c: "#9c0a0a" },
    { x: 2, y: 7, c: "#000" }, { x: 6, y: 7, c: "#000" },
    { x: 3, y: 7, c: "#f51515" }, { x: 4, y: 7, c: "#f51515" }, { x: 5, y: 7, c: "#9c0a0a" },
    { x: 3, y: 8, c: "#000" }, { x: 5, y: 8, c: "#000" },
    { x: 4, y: 8, c: "#9c0a0a" },
    { x: 4, y: 9, c: "#000" }
  ] : [
    { x: 1, y: 0, c: "#000" }, { x: 2, y: 0, c: "#000" }, { x: 5, y: 0, c: "#000" }, { x: 6, y: 0, c: "#000" },
    { x: 0, y: 1, c: "#000" }, { x: 3, y: 1, c: "#000" }, { x: 4, y: 1, c: "#000" }, { x: 7, y: 1, c: "#000" },
    { x: 1, y: 1, c: "#2C2C2C" }, { x: 2, y: 1, c: "#2C2C2C" }, { x: 5, y: 1, c: "#2C2C2C" }, { x: 6, y: 1, c: "#2C2C2C" },
    { x: 0, y: 2, c: "#000" }, { x: 8, y: 2, c: "#000" },
    { x: 1, y: 2, c: "#555" }, { x: 2, y: 2, c: "#2C2C2C" }, { x: 3, y: 2, c: "#2C2C2C" }, { x: 4, y: 2, c: "#2C2C2C" },
    { x: 5, y: 2, c: "#2C2C2C" }, { x: 6, y: 2, c: "#2C2C2C" }, { x: 7, y: 2, c: "#2C2C2C" },
    { x: 0, y: 3, c: "#000" }, { x: 8, y: 3, c: "#000" },
    { x: 1, y: 3, c: "#2C2C2C" }, { x: 2, y: 3, c: "#2C2C2C" }, { x: 3, y: 3, c: "#2C2C2C" }, { x: 4, y: 3, c: "#2C2C2C" },
    { x: 5, y: 3, c: "#2C2C2C" }, { x: 6, y: 3, c: "#2C2C2C" }, { x: 7, y: 3, c: "#151515" },
    { x: 0, y: 4, c: "#000" }, { x: 8, y: 4, c: "#000" },
    { x: 1, y: 4, c: "#2C2C2C" }, { x: 2, y: 4, c: "#2C2C2C" }, { x: 3, y: 4, c: "#2C2C2C" }, { x: 4, y: 4, c: "#2C2C2C" },
    { x: 5, y: 4, c: "#2C2C2C" }, { x: 6, y: 4, c: "#151515" }, { x: 7, y: 4, c: "#151515" },
    { x: 0, y: 5, c: "#000" }, { x: 8, y: 5, c: "#000" },
    { x: 1, y: 5, c: "#2C2C2C" }, { x: 2, y: 5, c: "#2C2C2C" }, { x: 3, y: 5, c: "#2C2C2C" }, { x: 4, y: 5, c: "#2C2C2C" },
    { x: 5, y: 5, c: "#151515" }, { x: 6, y: 5, c: "#151515" }, { x: 7, y: 5, c: "#151515" },
    { x: 1, y: 6, c: "#000" }, { x: 7, y: 6, c: "#000" },
    { x: 2, y: 6, c: "#2C2C2C" }, { x: 3, y: 6, c: "#2C2C2C" }, { x: 4, y: 6, c: "#2C2C2C" }, { x: 6, y: 6, c: "#151515" },
    { x: 5, y: 6, c: "#151515" },
    { x: 2, y: 7, c: "#000" }, { x: 6, y: 7, c: "#000" },
    { x: 3, y: 7, c: "#2C2C2C" }, { x: 4, y: 7, c: "#2C2C2C" }, { x: 5, y: 7, c: "#151515" },
    { x: 3, y: 8, c: "#000" }, { x: 5, y: 8, c: "#000" },
    { x: 4, y: 8, c: "#151515" },
    { x: 4, y: 9, c: "#000" }
  ];
  return (
    <svg width="22" height="22" viewBox="0 0 9 10" className="pixelated" style={{ imageRendering: 'pixelated' }}>
      {pixels.map((p, idx) => (
        <rect key={idx} x={p.x} y={p.y} width="1" height="1" fill={p.c} />
      ))}
    </svg>
  );
};

const MinecraftDrumstick = () => {
  const pixels = [
    { x: 7, y: 0, c: "#000" }, { x: 8, y: 0, c: "#000" },
    { x: 6, y: 1, c: "#000" }, { x: 7, y: 1, c: "#fff" }, { x: 8, y: 1, c: "#fff" },
    { x: 5, y: 2, c: "#000" }, { x: 6, y: 2, c: "#fff" }, { x: 7, y: 2, c: "#000" }, { x: 8, y: 2, c: "#000" },
    { x: 4, y: 3, c: "#000" }, { x: 5, y: 3, c: "#fff" }, { x: 6, y: 3, c: "#000" },
    { x: 2, y: 3, c: "#000" }, { x: 3, y: 3, c: "#000" },
    { x: 1, y: 4, c: "#000" }, { x: 2, y: 4, c: "#d47a3f" }, { x: 3, y: 4, c: "#aa5324" }, { x: 4, y: 4, c: "#000" },
    { x: 0, y: 5, c: "#000" }, { x: 1, y: 5, c: "#d47a3f" }, { x: 2, y: 5, c: "#d47a3f" }, { x: 3, y: 5, c: "#aa5324" }, { x: 4, y: 5, c: "#000" },
    { x: 0, y: 6, c: "#000" }, { x: 1, y: 6, c: "#d47a3f" }, { x: 2, y: 6, c: "#aa5324" }, { x: 3, y: 6, c: "#aa5324" }, { x: 4, y: 6, c: "#000" },
    { x: 1, y: 7, c: "#000" }, { x: 2, y: 7, c: "#aa5324" }, { x: 3, y: 7, c: "#aa5324" }, { x: 4, y: 7, c: "#000" },
    { x: 2, y: 8, c: "#000" }, { x: 3, y: 8, c: "#000" }
  ];
  return (
    <svg width="22" height="22" viewBox="0 0 9 9" className="pixelated" style={{ imageRendering: 'pixelated' }}>
      {pixels.map((p, idx) => (
        <rect key={idx} x={p.x} y={p.y} width="1" height="1" fill={p.c} />
      ))}
    </svg>
  );
};

function PlayerCard({ isNether = false }: { isNether?: boolean }) {
  return (
    <div
      className="max-w-2xl w-full mx-auto p-6 md:p-8 flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 relative"
      style={{
        background: "#212121",
        border: "4px solid #101010",
        boxShadow: "inset 3px 3px 0px #555, inset -3px -3px 0px #151515, 6px 6px 0px rgba(0,0,0,0.4)",
        imageRendering: "pixelated",
        textAlign: "left"
      }}
    >
      {/* Bobbing Creature sitting on top of the card */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-7 left-6 text-2xl pointer-events-none select-none z-30"
      >
        {isNether ? "👾" : "🐔"}
      </motion.div>

      {/* Left Column: Image and Level */}
      <div className="flex flex-col items-center gap-4">
        {/* Photo Container */}
        <div
          className="w-40 h-40 flex items-center justify-center overflow-hidden bg-black"
          style={{
            border: "3px solid #101010",
            boxShadow: "inset 2px 2px 0px #555, inset -2px -2px 0px #151515"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/shared/profile.jpg" 
            alt="Kush Maurya" 
            className="h-full object-contain"
          />
        </div>
        
        {/* Level Circle */}
        <div 
          className="flex items-center justify-center font-bold text-xl"
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            border: isNether ? "4px solid #FF5555" : "4px solid #00FFFF",
            boxShadow: isNether 
              ? "0 0 12px #FF5555, inset 0 0 6px #FF5555" 
              : "0 0 12px #00FFFF, inset 0 0 6px #00FFFF",
            color: isNether ? "#FF5555" : "#00FFFF",
            fontFamily: "var(--font-mono)",
            background: "rgba(0, 0, 0, 0.4)",
            textShadow: isNether ? "0 0 4px #FF5555" : "0 0 4px #00FFFF"
          }}
        >
          20
        </div>
      </div>

      {/* Right Column: Name, Title, Stats, XP */}
      <div className="flex-1 flex flex-col justify-between gap-4 text-center md:text-left items-center md:items-start w-full">
        <div className="flex flex-col items-center md:items-start">
          {/* Name */}
          <h1 
            className="mc-pixelated text-3xl"
            style={{ 
              color: "#FFF", 
              fontWeight: "bold", 
              letterSpacing: "-0.01em", 
              textShadow: "3px 3px 0px #000",
              marginBottom: 4
            }}
          >
            Kush Maurya
          </h1>
          {/* Subtitle */}
          <p 
            style={{ 
              color: "#888", 
              fontSize: 15, 
              fontFamily: "var(--font-mono)",
              marginBottom: 8
            }}
          >
            Fullstack & AI Developer
          </p>
        </div>

        {/* Hearts and Drumsticks */}
        <div className="flex flex-col gap-3 items-center md:items-start">
          {/* Hearts Row */}
          <div className="flex items-center gap-1 justify-center md:justify-start">
            {Array.from({ length: 10 }).map((_, i) => (
              <MinecraftHeart key={i} filled={i < 9} />
            ))}
          </div>

          {/* Drumsticks Row */}
          <div className="flex items-center gap-1 justify-center md:justify-start">
            {Array.from({ length: 10 }).map((_, i) => (
              <MinecraftDrumstick key={i} />
            ))}
          </div>
        </div>

        {/* XP Bar */}
        <div className="w-full mt-2 flex flex-col items-center md:items-start">
          <div 
            style={{ 
              color: isNether ? "#FF5555" : "#00FFFF", 
              fontSize: 12, 
              fontWeight: "bold", 
              fontFamily: "var(--font-mono)",
              marginBottom: 6,
              textShadow: isNether ? "0 0 2px rgba(255,85,85,0.4)" : "0 0 2px rgba(0,255,255,0.4)"
            }}
          >
            XP / Contributions
          </div>
          <div 
            className="flex h-6 p-[2px]"
            style={{
              background: "#000",
              border: "3px solid #101010",
              boxShadow: "inset 2px 2px 2px rgba(0,0,0,0.8)",
              gap: "2px",
              width: "100%",
              maxWidth: "360px"
            }}
          >
            {Array.from({ length: 10 }).map((_, i) => {
              const isFilled = i < 8;
              return (
                <div 
                  key={i}
                  className="flex-1 h-full"
                  style={{
                    background: isFilled 
                      ? (isNether 
                          ? "linear-gradient(180deg, #FFAA55 0%, #FF5500 100%)" 
                          : "linear-gradient(180deg, #55FF55 0%, #00AA00 100%)")
                      : "#112211",
                    boxShadow: isFilled ? "inset 0 1px 0 rgba(255,255,255,0.4)" : "none",
                    border: isFilled ? (isNether ? "1px solid #772200" : "1px solid #005500") : "none"
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Nether Portal and Ghast 3D Components ─────────────────────────────────────
function PortalModel() {
  const { scene } = useGLTF("/nether_portal_3d/scene.gltf");
  const modelRef = useRef<THREE.Group>(null);
  
  return (
    <group ref={modelRef} dispose={null} scale={0.35} position={[0, -1.63, 0]} rotation={[0, 0, 0]}>
      <primitive object={scene} position={[-4.3, 0, 0]} />
    </group>
  );
}
useGLTF.preload("/nether_portal_3d/scene.gltf");

function NetherPortal3D({ onClick }: { onClick: () => void }) {
  return (
    <div 
      className="absolute left-6 md:left-12 bottom-32 z-30 w-52 h-72 cursor-pointer pointer-events-auto group"
      onClick={onClick}
    >
      {/* Invite message floating above the portal */}
      <div 
        className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#1A0030EE] text-purple-300 font-bold border-2 border-[#5500AA] rounded-sm text-[10px] md:text-xs shadow-[3px_3px_0px_rgba(0,0,0,0.5)] whitespace-nowrap animate-bounce"
        style={{ fontFamily: "var(--font-mono)", pointerEvents: "none" }}
      >
        Want to explore the other side?
      </div>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 42 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 2]} intensity={2.5} />
        <pointLight position={[-5, 5, -2]} intensity={2} color="#A855F7" />
        <Environment preset="night" />
        <PortalModel />
      </Canvas>
    </div>
  );
}

function GhastModel() {
  const { scene } = useGLTF("/ghast_3d/scene.gltf");
  const modelRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
      modelRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });
  return (
    <group ref={modelRef} dispose={null} scale={0.8} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}
useGLTF.preload("/ghast_3d/scene.gltf");

function Ghast3D() {
  return (
    <div className="absolute left-[12vw] top-[15%] z-20 pointer-events-none w-72 h-72">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[5, 10, 2]} intensity={2.5} />
        <Environment preset="night" />
        <Bounds fit clip observe margin={1.15}>
          <GhastModel />
        </Bounds>
      </Canvas>
    </div>
  );
}

// ── Map Section Component ──────────────────────────────────────────────────────
function MapSection() {
  const mapPoints = [
    { label: "Spawn", icon: "🏠", x: "15%", y: "20%", href: "#spawn", desc: "Starting Point" },
    { label: "Stats", icon: "📜", x: "40%", y: "25%", href: "#stats", desc: "Player Info & Bio" },
    { label: "Crafting", icon: "⚒️", x: "25%", y: "55%", href: "#crafting", desc: "Interactive Projects" },
    { label: "Adventure Log", icon: "🛤️", x: "55%", y: "50%", href: "#adventure", desc: "Experience & Timeline" },
    { label: "Enchantments", icon: "✨", x: "75%", y: "30%", href: "#enchant", desc: "Skills & Technologies" },
    { label: "Advancements", icon: "🏆", x: "70%", y: "70%", href: "#advancements", desc: "Achievements" },
    { label: "End Portal", icon: "🌀", x: "#portal", desc: "Contact Portal" },
  ];

  return (
    <section id="map" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#111" }}>
      <SectionBackground texture="deepslate" overlay="rgba(0,0,0,0.6)" />
      <div className="max-w-4xl w-full flex flex-col items-center relative z-10 pt-8">
        <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
          🗺️ WORLD MAP
        </h2>
        
        {/* Wooden Frame */}
        <div
          className="relative w-full max-w-2xl aspect-[4/3] p-4 flex items-center justify-center"
          style={{
            background: "#5D4037",
            border: "8px solid #3E2723",
            boxShadow: "inset 4px 4px 0px #8D6E63, inset -4px -4px 0px #2D1500, 8px 8px 0px rgba(0,0,0,0.4)",
            imageRendering: "pixelated",
          }}
        >
          {/* Map Parchment */}
          <div
            className="w-full h-full relative overflow-hidden"
            style={{
              background: "#E5C590",
              boxShadow: "inset 4px 4px 6px rgba(0,0,0,0.3), inset -4px -4px 6px rgba(255,255,255,0.2)",
              border: "4px solid #A88F62",
            }}
          >
            {/* Map Grid Pattern Overlay */}
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            
            {/* Map Terrain (Water, Forests, Paths) represented as SVGs */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path d="M 0,100 C 150,150 100,300 250,250 C 400,200 450,400 700,350" fill="none" stroke="#4A90E2" strokeWidth="8" strokeLinecap="round" />
              <rect x="50" y="50" width="100" height="80" fill="#75A045" rx="10" />
              <rect x="450" y="80" width="120" height="100" fill="#75A045" rx="10" />
              <rect x="600" y="250" width="90" height="120" fill="#75A045" rx="10" />
              <rect x="150" y="320" width="160" height="120" fill="#F0D59E" rx="10" />
            </svg>

            {/* Map Pins / Points */}
            {mapPoints.map((pt) => (
              <a
                key={pt.label}
                href={pt.href || "#portal"}
                className="absolute flex flex-col items-center justify-center group pointer-events-auto transition-transform hover:scale-110"
                style={{
                  left: pt.x || "85%",
                  top: pt.y || "85%",
                  transform: "translate(-50%, -50%)",
                  textDecoration: "none",
                }}
              >
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center relative cursor-pointer"
                  style={{
                    background: "#2D2D2D",
                    border: "2px solid #555",
                    boxShadow: "3px 3px 0px rgba(0,0,0,0.4)",
                  }}
                >
                  <span style={{ fontSize: 20 }}>{pt.icon}</span>
                </div>
                
                <div
                  className="mt-1 px-2 py-0.5"
                  style={{
                    background: "#1A1A1A",
                    border: "1px solid #555",
                    color: "#FFFF55",
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.3)",
                    whiteSpace: "nowrap"
                  }}
                >
                  {pt.label.toUpperCase()}
                </div>

                <div 
                  className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-[#1A1A1ACC] border-2 border-[#555] text-white p-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity z-25 pointer-events-none w-36 text-center"
                  style={{
                    boxShadow: "4px 4px 0px #000",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  <p style={{ color: "#FFFF55", fontSize: 10, fontWeight: "bold", marginBottom: 2 }}>{pt.label}</p>
                  <p style={{ color: "#AAA", fontSize: 8 }}>{pt.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Resume Chest Section Component ─────────────────────────────────────────────
function ResumeSection() {
  const chestItems = [
    { slot: 10, label: "Resume.pdf", icon: "📄", desc: "Click to download PDF resume", action: () => window.open(portfolio.resume, "_blank"), rarity: "uncommon" },
    { slot: 12, label: "Experience Book", icon: "📖", desc: "Read written book of achievements", action: () => {
      const el = document.getElementById("adventure");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, rarity: "rare" },
    { slot: 14, label: "Enchanted Golden Apple", icon: "🍎", desc: "Education: Bachelor of Technology", action: null, rarity: "epic" },
    { slot: 16, label: "Ender Eye", icon: "👁️", desc: "Quick travel to Social links", action: () => {
      const el = document.getElementById("portal");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, rarity: "common" },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "uncommon": return "#55FF55";
      case "rare": return "#55FFFF";
      case "epic": return "#FF55FF";
      default: return "#FFFFFF";
    }
  };

  return (
    <section id="resume" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#2D1B10" }}>
      <SectionBackground texture="oak_planks" overlay="rgba(0,0,0,0.6)" />
      
      <div className="max-w-4xl w-full flex flex-col items-center relative z-10 pt-8">
        <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
          📦 CHEST (RESUME)
        </h2>

        <div
          className="w-full max-w-lg p-5 flex flex-col gap-4"
          style={{
            background: "#C6C6C6",
            border: "4px solid #575757",
            boxShadow: "inset 3px 3px 0px #FFF, inset -3px -3px 0px #8B8B8B, 8px 8px 0px rgba(0,0,0,0.4)",
            imageRendering: "pixelated",
          }}
        >
          <div 
            className="text-left font-bold"
            style={{
              color: "#404040",
              fontFamily: "var(--font-mono)",
              fontSize: 14,
            }}
          >
            Double Chest
          </div>

          <div className="grid grid-cols-9 gap-1">
            {Array.from({ length: 27 }).map((_, i) => {
              const item = chestItems.find((item) => item.slot === i);
              return (
                <div
                  key={i}
                  className="aspect-square flex items-center justify-center relative group cursor-pointer"
                  onClick={item?.action || undefined}
                  style={{
                    background: "#8B8B8B",
                    borderTop: "3px solid #373737",
                    borderLeft: "3px solid #373737",
                    borderBottom: "3px solid #FFF",
                    borderRight: "3px solid #FFF",
                  }}
                >
                  {item ? (
                    <>
                      <span className="text-2xl transition-transform group-hover:scale-110 select-none">{item.icon}</span>
                      
                      <div 
                        className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-[#1A0030EE] border-2 border-[#5500AA] text-white p-3 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none w-56"
                        style={{
                          boxShadow: "4px 4px 0px #000",
                          fontFamily: "var(--font-mono)",
                          textAlign: "left"
                        }}
                      >
                        <p style={{ color: getRarityColor(item.rarity), fontSize: 13, fontWeight: "bold", marginBottom: 4 }}>
                          {item.label}
                        </p>
                        <p style={{ color: "#AAA", fontSize: 10 }}>
                          {item.desc}
                        </p>
                        {item.action && (
                          <p style={{ color: "#FFFF55", fontSize: 9, marginTop: 8 }}>
                            ⚡ Click to Activate
                          </p>
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div 
            className="text-left font-bold mt-2"
            style={{
              color: "#404040",
              fontFamily: "var(--font-mono)",
              fontSize: 14,
            }}
          >
            Inventory
          </div>

          <div className="grid grid-cols-9 gap-1">
            {Array.from({ length: 27 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square flex items-center justify-center"
                style={{
                  background: "#8B8B8B",
                  borderTop: "3px solid #373737",
                  borderLeft: "3px solid #373737",
                  borderBottom: "3px solid #FFF",
                  borderRight: "3px solid #FFF",
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-9 gap-1 mt-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square flex items-center justify-center"
                style={{
                  background: "#8B8B8B",
                  borderTop: "3px solid #373737",
                  borderLeft: "3px solid #373737",
                  borderBottom: "3px solid #FFF",
                  borderRight: "3px solid #FFF",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function MinecraftPage() {
  const router = useRouter();
  const universe = useThemeStore((s) => s.universe);
  const selectedPickaxe = useThemeStore((s) => s.selectedPickaxe);
  const unlockAchievement = useThemeStore((s) => s.unlockAchievement);
  const unlockedAchievements = useThemeStore((s) => s.unlockedAchievements);
  const [popup, setPopup] = useState<{ title: string; desc: string } | null>(null);
  const [showCreeper, setShowCreeper] = useState(false);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const [isDay, setIsDay] = useState(true);
  const [activeSection, setActiveSection] = useState("spawn");
  const [bookOpened, setBookOpened] = useState(false);
  const [isNether, setIsNether] = useState(false);
  const [portalActive, setPortalActive] = useState(false);

  const handlePortalClick = () => {
    setPortalActive(true);
    audio.setEnabled(useThemeStore.getState().soundEnabled);
    audio.playClick();
    setTimeout(() => {
      setIsNether((prev) => !prev);
      setPortalActive(false);
      triggerAchievement("nether-travel", "We Need to Go Deeper", "You traveled through a Nether Portal.");
    }, 1200);
  };

  // Track active section for Steve3D
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    const sections = document.querySelectorAll("section");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Redirect if no universe selected
  useEffect(() => {
    if (universe !== null && universe !== "minecraft") router.replace("/");
  }, [universe, router]);

  // Achievement trigger
  const triggerAchievement = useCallback((id: string, title: string, desc: string) => {
    if (!unlockedAchievements.includes(id)) {
      unlockAchievement(id);
      setPopup({ title, desc });
    }
  }, [unlockedAchievements, unlockAchievement]);

  // Day/night cycle
  useEffect(() => {
    const interval = setInterval(() => setIsDay((d) => !d), 120_000);
    return () => clearInterval(interval);
  }, []);

  // Idle creeper
  useEffect(() => {
    const reset = () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      setShowCreeper(false);
      idleTimer.current = setTimeout(() => setShowCreeper(true), 30_000);
    };
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    reset();
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
    };
  }, []);

  // First visit achievement
  useEffect(() => {
    setTimeout(() => {
      triggerAchievement("spawn", "Spawn Point Set!", "You entered the Minecraft universe.");
    }, 1000);
  }, [triggerAchievement]);

  const skyColor = isNether
    ? "linear-gradient(180deg, #3C0A0A 0%, #120202 100%)"
    : (isDay
      ? "linear-gradient(180deg, #87CEEB 0%, #C6E2FF 100%)"
      : "linear-gradient(180deg, #050A1F 0%, #141E30 100%)");

  // Use the custom provided `.cur` files
  let cursorUrl = "auto";
  if (selectedPickaxe === 'netherite') cursorUrl = "url('/cursors/netherite.cur'), auto";
  else if (selectedPickaxe === 'diamond') cursorUrl = "url('/cursors/diamond.cur'), auto";
  else if (selectedPickaxe === 'golden') cursorUrl = "url('/cursors/golden.cur'), auto";

  return (
    <div
      className="min-h-screen mc-scroll text-center"
      style={{ 
        fontFamily: "var(--font-mono)", 
        transition: "background 3s ease",
        cursor: cursorUrl
      }}
    >
      {/* Dynamic sky background */}
      <div className="fixed inset-0 -z-10 transition-all duration-[3000ms]" style={{ background: skyColor }} />
      {!isNether && <Clouds />}

      {!selectedPickaxe && <PickaxePicker />}

      <Hotbar active={0} />

      {/* Achievement Popup */}
      <AnimatePresence>
        {popup && (
          <AchievementPopup title={popup.title} desc="" onDone={() => setPopup(null)} />
        )}
      </AnimatePresence>

      {/* Nether Portal Travel Effect */}
      {portalActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
          className="fixed inset-0 z-[99999] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.9) 0%, rgba(53,10,105,1) 100%)",
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Creeper Easter Egg */}
      <AnimatePresence>
        {showCreeper && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.2, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-24 right-6 z-40 cursor-pointer text-8xl select-none"
            onClick={() => {
              audio.setEnabled(useThemeStore.getState().soundEnabled);
              audio.playShoot(); // explosion sound
              setShowCreeper(false);
              triggerAchievement("almost-died", "Almost Died.", "You saw the Creeper and survived.");
            }}
            title="Sssssss..."
          >
            🟢
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        * { cursor: ${cursorUrl} !important; }
      `}</style>

      <Steve3D currentSection={activeSection} />

      {/* ── HERO — Spawn Point ──────────────────────────── */}
      <section id="spawn" className="min-h-screen flex flex-col items-center justify-center px-6 relative pb-24 overflow-hidden">
        {/* Nether background */}
        {isNether && (
          <div 
            className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-1000"
            style={{
              backgroundImage: "url('/minecraft/nether_landscape.png')",
              backgroundSize: "cover",
              backgroundPosition: "center bottom",
              filter: "brightness(0.6)"
            }}
          />
        )}
        {/* Grass/Nylium ground */}
        <div 
          className="absolute bottom-32 left-0 right-0 h-8 z-0 transition-colors duration-1000" 
          style={{ 
            background: isNether ? "#831A1A" : "#559335", 
            borderTop: isNether ? "4px solid #AD2626" : "4px solid #75B355" 
          }} 
        />
        {/* Underground block layer */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-32 z-0 transition-all duration-1000" 
          style={{ 
            backgroundImage: "url('/minecraft/stone.png')", 
            backgroundSize: "128px", 
            imageRendering: "pixelated", 
            filter: isNether 
              ? "sepia(1) saturate(5) hue-rotate(-50deg) brightness(0.35)" 
              : "sepia(1) saturate(3) hue-rotate(-30deg) brightness(0.4)" 
          }} 
        />
        
        <Animals isNether={isNether} />
        {isNether && <Ghast3D />}
        <NetherPortal3D onClick={handlePortalClick} />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 w-full max-w-2xl px-4"
        >
          {/* Player Card */}
          <div className="mb-8">
            <PlayerCard isNether={isNether} />
          </div>

          {/* Quick Pickaxe Selection */}
          <div className="flex flex-col items-center gap-4 justify-center mb-10">
            <span style={{ color: "#AAA", fontSize: 12, fontFamily: "var(--font-mono)" }}>Change Pickaxe:</span>
            <div className="flex items-center gap-4 justify-center">
              {(['netherite', 'diamond', 'golden'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => {
                    audio.setEnabled(useThemeStore.getState().soundEnabled);
                    audio.playClick();
                    useThemeStore.getState().setPickaxe(p);
                  }}
                  className={`w-16 h-16 flex items-center justify-center border-2 transition-all hover:scale-110`}
                  style={{
                    background: selectedPickaxe === p ? "#333" : "#1A1A1A",
                    borderColor: selectedPickaxe === p ? "#FFFF55" : "#555",
                    boxShadow: selectedPickaxe === p ? "0 0 10px #FFFF55" : "2px 2px 0px #000",
                  }}
                  title={`Equip ${p} pickaxe`}
                >
                  <img src={`/minecraft/${p}_pickaxe.png`} alt={`${p} pickaxe`} style={{ width: 48, height: 48, imageRendering: "pixelated" }} />
                </button>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#crafting"
              onClick={() => triggerAchievement("view-projects", "Crafting Table Unlocked!", "You opened the projects section.")}
              className="px-6 py-3 font-bold transition-all hover:-translate-y-1"
              style={{
                background: "#5D9B35",
                border: "3px solid #3D6B22",
                boxShadow: "4px 4px 0px #000",
                color: "#FFF",
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              ⚒️ View Projects
            </a>
            <a
              href="#portal"
              className="px-6 py-3 font-bold transition-all hover:-translate-y-1"
              style={{
                background: "#1A1A1A",
                border: "3px solid #555",
                boxShadow: "4px 4px 0px #000",
                color: "#AAA",
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              🌀 Contact Me
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── ABOUT — Player Stats ────────────────────────── */}
      <section id="stats" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#111" }}>
        <SectionBackground texture="stone" overlay="rgba(0,0,0,0.6)" />
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10 pt-8">
          <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 24, textAlign: "center" }}>
            📜 PLAYER STATS
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Commits", value: `${portfolio.stats.commits}+`, icon: "📝" },
              { label: "Repos", value: portfolio.stats.repos, icon: "📦" },
              { label: "Stars", value: portfolio.stats.stars, icon: "⭐" },
              { label: "Hackathons", value: portfolio.stats.hackathons, icon: "🏆" },
            ].map((stat) => (
              <BreakableBlock key={stat.label} id={`stat-${stat.label}`} bgTexture="stone" bgOverlay="rgba(0,0,0,0.6)">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 text-center h-full"
                  style={{
                    background: "#1A1A1A",
                    border: "2px solid #333",
                    boxShadow: "4px 4px 0px #000",
                  }}
                >
                  <div style={{ fontSize: 32 }}>{stat.icon}</div>
                  <div style={{ color: "#33E5E5", fontSize: 28, fontWeight: "bold" }}>{stat.value}</div>
                  <div style={{ color: "#666", fontSize: 11 }}>{stat.label}</div>
                </motion.div>
              </BreakableBlock>
            ))}
          </div>
          <BreakableBlock id="bio-block" bgTexture="stone" bgOverlay="rgba(0,0,0,0.6)">
            <div
              className="p-6"
              style={{ background: "#1A1A1A", border: "2px solid #333", boxShadow: "4px 4px 0px #000" }}
            >
              <p style={{ color: "#AAA", fontSize: 14, lineHeight: 1.8 }}>{portfolio.bio}</p>
              <p style={{ color: "#666", fontSize: 12, marginTop: 12 }}>📍 {portfolio.location}</p>
            </div>
          </BreakableBlock>
        </div>
      </section>

      {/* ── PROJECTS — Crafting Table ───────────────────── */}
      <section id="crafting" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#0a0a0a" }}>
        <SectionBackground texture="stone" filter="brightness(0.6)" overlay="rgba(0,0,0,0.5)" />
        <div className="max-w-5xl w-full flex flex-col items-center relative z-10 pt-8">
          <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 8, textAlign: "center" }}>
            ⚒️ CRAFTING TABLE
          </h2>
          <p style={{ color: "#666", fontSize: 13, textAlign: "center", marginBottom: 32 }}>
            Mine the ore blocks to reveal project details.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {projects.map((project) => (
              <div key={project.id} className="w-full md:w-[calc(50%-1.5rem)] max-w-lg">
                <ProjectCard
                  project={project}
                  onUnlock={() =>
                    triggerAchievement(`mine-${project.id}`, `${project.name} Unearthed!`, "You mined a project block.")
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS — Enchantments ───────────────────────── */}
      <section id="enchant" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#050505" }}>
        <SectionBackground texture="stone" filter="brightness(0.2) contrast(1.2)" overlay="rgba(0,0,0,0.3)" />
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10 pt-8">
          <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
            ✨ ENCHANTMENTS
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, i) => (
              <BreakableBlock key={skill.name} id={`enchant-${skill.name}`} bgTexture="stone" bgFilter="brightness(0.2) contrast(1.2)" bgOverlay="rgba(0,0,0,0.3)">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col items-center justify-center p-3 text-center"
                  style={{ 
                    background: "#1A1A1A", 
                    border: "2px solid #333", 
                    width: "110px", 
                    height: "110px",
                    boxShadow: "4px 4px 0px #000"
                  }}
                >
                  <span style={{ fontSize: 32, marginBottom: 8 }}>{skill.icon}</span>
                  <span style={{ color: "#FFF", fontSize: 12, fontWeight: "bold", lineHeight: 1.2 }}>
                    {skill.name}
                  </span>
                </motion.div>
              </BreakableBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE — Adventure Log ──────────────────── */}
      <section id="adventure" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#150d0a" }}>
        <SectionBackground texture="stone" filter="sepia(1) saturate(2) hue-rotate(-30deg) brightness(0.25)" overlay="rgba(0,0,0,0.6)" />
        <div className="max-w-3xl w-full flex flex-col items-center relative z-10 pt-8">
          <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
            🗺️ ADVENTURE LOG
          </h2>
          
          {!bookOpened ? (
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setBookOpened(true);
                audio.setEnabled(useThemeStore.getState().soundEnabled);
                audio.playClick();
                triggerAchievement("read-book", "Avid Reader", "You opened the Adventure Log.");
              }}
              className="mx-auto cursor-pointer p-8 flex flex-col items-center justify-center max-w-sm"
              style={{ background: "#1A1A1A", border: "4px solid #555", boxShadow: "6px 6px 0px #000" }}
            >
              <div style={{ fontSize: 80, marginBottom: 16 }}>📖</div>
              <h3 style={{ color: "#FFF", fontSize: 20, fontWeight: "bold" }}>Open Written Book</h3>
              <p style={{ color: "#AAA", fontSize: 12, marginTop: 8 }}>Contains the history of my adventures.</p>
            </motion.div>
          ) : (
            <div className="relative text-left">
              {/* Rail line */}
              <div
                className="absolute left-8 top-0 bottom-0 w-1"
                style={{ background: "#3D2B1F", borderLeft: "2px solid #5D4037" }}
              />
              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    {/* Minecart icon */}
                    <div
                      className="w-16 h-16 flex items-center justify-center flex-shrink-0 text-2xl z-10"
                      style={{ background: "#1A1A1A", border: "2px solid #555", boxShadow: "2px 2px 0px #000" }}
                    >
                      🛤️
                    </div>
                    <div
                      className="flex-1 p-4 flex flex-col items-center text-center"
                      style={{ background: "#1A1A1A", border: "2px solid #333", boxShadow: "4px 4px 0px #000" }}
                    >
                      <div className="flex flex-col items-center mb-2 gap-2">
                        <div>
                          <h3 style={{ color: "#FFF", fontWeight: "bold", fontSize: 15 }}>{exp.role}</h3>
                          <p style={{ color: "#5D9B35", fontSize: 13 }}>{exp.company}</p>
                        </div>
                        <span style={{ color: "#666", fontSize: 11, background: "#2D2D2D", padding: "2px 8px", border: "1px solid #3D3D3D" }}>
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-1 mt-3 w-full">
                        {exp.description.map((d, j) => (
                          <li key={j} style={{ color: "#888", fontSize: 12 }}>
                            • {d}
                          </li>
                        ))}
                      </ul>
                      <p style={{ color: "#555", fontSize: 11, marginTop: 12 }}>📍 {exp.mcLocation}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── ACHIEVEMENTS — Advancements ─────────────────── */}
      <section id="advancements" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#1a0505" }}>
        <SectionBackground texture="stone" filter="sepia(1) hue-rotate(-50deg) saturate(5) brightness(0.5)" overlay="rgba(0,0,0,0.5)" />
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10 pt-8">
          <h2 style={{ color: "#FFFF55", fontSize: 28, fontWeight: "bold", marginBottom: 32, textAlign: "center" }}>
            🏆 ADVANCEMENTS
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {achievements.map((ach, i) => (
              <div key={ach.id} className="w-full md:w-[calc(50%-1rem)] max-w-lg">
                <BreakableBlock id={`ach-${ach.id}`} bgTexture="stone" bgFilter="sepia(1) hue-rotate(-50deg) saturate(5) brightness(0.5)" bgOverlay="rgba(0,0,0,0.5)">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center gap-4 p-4 h-full"
                    style={{
                      background: "#212121",
                      border: "2px solid #555",
                      boxShadow: "4px 4px 0px #000",
                    }}
                  >
                    <span style={{ fontSize: 36 }}>{ach.icon}</span>
                    <div>
                      <h3 style={{ color: "#FFFF55", fontWeight: "bold", fontSize: 14 }}>{ach.title}</h3>
                      <p style={{ color: "#AAA", fontSize: 12 }}>{ach.description}</p>
                      <p style={{ color: "#555", fontSize: 10, marginTop: 4 }}>⚡ {ach.mcAdvancement} · {ach.date}</p>
                    </div>
                  </motion.div>
                </BreakableBlock>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MapSection />
      <ResumeSection />

      {/* ── CONTACT — The End Portal ────────────────────── */}
      <section id="portal" className="py-24 px-6 relative flex flex-col items-center w-full" style={{ background: "#05010A", overflow: "hidden" }}>
        <div 
          className="absolute inset-0 z-0 pointer-events-none" 
          style={{ 
            backgroundImage: "url('/minecraft/end_portal_top_view.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.65)"
          }} 
        />
        <div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(5,1,10,0.85) 100%)" }}
        />
        <div className="max-w-2xl w-full flex flex-col items-center text-center relative z-10 pt-8">
          <h2 style={{ color: "#A855F7", fontSize: 28, fontWeight: "bold", marginBottom: 8, textAlign: "center", textShadow: "0 0 10px rgba(168,85,247,0.8), 3px 3px 0px #000" }}>
            🌀 THE END PORTAL
          </h2>
          <p style={{ color: "#DDD", fontSize: 13, marginBottom: 32, textAlign: "center", textShadow: "2px 2px 0px #000" }}>Step through the portal. Let's build something.</p>
          <div
            className="p-8 mb-8 flex flex-col items-center justify-center w-full max-w-lg"
            style={{
              background: "rgba(10, 0, 20, 0.85)",
              border: "3px solid #A855F7",
              boxShadow: "0 0 45px rgba(168,85,247,0.5), inset 0 0 15px rgba(168,85,247,0.25), 6px 6px 0px #000",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#55FF55", fontSize: 20, marginBottom: 4, textAlign: "center", fontWeight: "bold", textShadow: "0 0 5px rgba(85,255,85,0.4), 2px 2px 0px #000" }}>📧 {portfolio.email}</p>
            <p style={{ color: "#CCC", fontSize: 12, textAlign: "center", textShadow: "1px 1px 0px #000" }}>📍 {portfolio.location}</p>
          </div>
          <div className="flex justify-center gap-4 flex-wrap w-full">
            {portfolio.socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 font-bold transition-all hover:-translate-y-1 hover:scale-105"
                style={{
                  background: "rgba(20, 20, 20, 0.9)",
                  border: "2px solid #A855F7",
                  boxShadow: "3px 3px 0px #000",
                  color: "#FFF",
                  textDecoration: "none",
                  fontSize: 13,
                  textShadow: "1px 1px 0px #000"
                }}
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Spacer for hotbar */}
      <div className="h-20" />
    </div>
  );
}
