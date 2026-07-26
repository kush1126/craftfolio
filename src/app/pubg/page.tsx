"use client";

import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useThemeStore } from "@/store/theme";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { audio } from "@/utils/audio";
import { Pharaoh3D } from "@/components/pubg/Pharaoh3D";

// ── Kill Feed ─────────────────────────────────────────────────────────────────
function KillFeed() {
  const killFeedItems = useThemeStore((s) => s.killFeedItems);
  const [visible, setVisible] = useState(killFeedItems.slice(0, 4));

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % killFeedItems.length;
      setVisible(killFeedItems.slice(i, i + 4));
    }, 4000);
    return () => clearInterval(interval);
  }, [killFeedItems]);

  return (
    <div className="fixed top-4 right-4 z-50 space-y-1 text-right">
      {visible.map((item, idx) => (
        <motion.div
          key={`${item}-${idx}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1 - idx * 0.2, x: 0 }}
          className="text-xs px-2 py-1"
          style={{
            background: "rgba(0,0,0,0.7)",
            border: "1px solid #D4A017",
            color: "#D4A017",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
          }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}

// ── PUBG HUD ──────────────────────────────────────────────────────────────────
function PUBGHud() {
  return (
    <div className="fixed bottom-4 right-4 z-50 text-right">
      <div
        className="px-4 py-2 text-xs"
        style={{
          background: "rgba(0,0,0,0.8)",
          border: "1px solid #D4A017",
          fontFamily: "var(--font-mono)",
          color: "#D4A017",
        }}
      >
        <div>💛 HP: 100/100</div>
        <div>🎯 KILLS: 0</div>
        <div>🔵 ZONE: SAFE</div>
      </div>
    </div>
  );
}

// ── Glass Shard ─────────────────────────────────────────────────────────────
function GlassShard({ color, index }: { color: string; index: number }) {
  const { x, y, rotation, initialScale } = useMemo(() => {
    const angle = (Math.PI * 2 * index) / 12 + Math.random() * 0.5;
    const velocity = 80 + Math.random() * 100;
    return {
      x: Math.cos(angle) * velocity,
      y: Math.sin(angle) * velocity,
      rotation: Math.random() * 720 - 360,
      initialScale: Math.random() * 0.5 + 0.5
    };
  }, [index]);

  return (
    <motion.div
      initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: initialScale }}
      animate={{ x, y, opacity: 0, rotate: rotation }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-1/2 left-1/2"
      style={{
        width: 0,
        height: 0,
        borderLeft: "10px solid transparent",
        borderRight: "10px solid transparent",
        borderBottom: `20px solid ${color}`,
        marginLeft: -10,
        marginTop: -10,
      }}
    />
  );
}

// ── Supply Crate Card ─────────────────────────────────────────────────────────
function CrateCard({ project, onOpen }: { project: typeof projects[0]; onOpen: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHit, setIsHit] = useState(false);
  const soundEnabled = useThemeStore((s) => s.soundEnabled);

  const handleClick = () => {
    if (isOpen) return;
    
    audio.setEnabled(soundEnabled);
    audio.playShoot();

    setIsHit(true);
    setTimeout(() => {
      setIsHit(false);
      setIsOpen(true);
      onOpen();
    }, 600); // Wait for shatter animation
  };

  const crateColors: Record<string, string> = {
    airdrop: "#D4A017",
    supply: "#22C55E",
    ammo: "#EF4444",
    medkit: "#3B82F6",
  };
  const color = crateColors[project.pubgCrateType] || "#D4A017";

  return (
    <div
      className="cursor-pointer relative"
      onClick={handleClick}
    >
      <AnimatePresence>
        {isHit && (
          <div className="absolute inset-0 z-20 pointer-events-none overflow-visible">
            {/* Bullet Tracer */}
            <motion.div
              initial={{ x: -300, y: -200, opacity: 0, scaleX: 3 }}
              animate={{ x: "50%", y: "50%", opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="absolute w-16 h-1 rounded-full"
              style={{ background: "#FFD700", boxShadow: "0 0 10px #FFF", transformOrigin: "right" }}
            />
            {/* Shards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="absolute inset-0"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <GlassShard key={i} index={i} color={color} />
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: isOpen ? 1 : 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {!isOpen ? (
          <div
            className="p-5"
            style={{
              background: "#0A0A0A",
              border: `2px solid ${color}`,
              boxShadow: `0 0 15px ${color}40`,
              minHeight: 170,
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span style={{ fontSize: 36 }}>
                {project.pubgCrateType === "airdrop" ? "📦" :
                 project.pubgCrateType === "supply" ? "🎁" :
                 project.pubgCrateType === "ammo" ? "🔫" : "🩹"}
              </span>
              <div>
                <div style={{ color, fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}>
                  {project.pubgCrateType.toUpperCase()} CRATE
                </div>
                <div style={{ color: "#666", fontSize: 11, fontFamily: "var(--font-mono)" }}>Click to shoot open</div>
              </div>
            </div>
            <div style={{ color: "#555", fontSize: 12, fontFamily: "var(--font-mono)" }}>
              ████████████████████
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-5"
            style={{
              background: "#0A0A0A",
              border: `2px solid ${color}`,
              boxShadow: `0 0 25px ${color}30`,
              minHeight: 170,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 style={{ color: "#FFF", fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: "bold" }}>
                {project.name}
              </h3>
              <span style={{
                fontSize: 10, padding: "2px 8px",
                background: project.status === "live" ? "#14532D" : "#422006",
                color: project.status === "live" ? "#22C55E" : "#FBBF24",
                border: `1px solid ${project.status === "live" ? "#22C55E" : "#FBBF24"}`,
                fontFamily: "var(--font-mono)",
              }}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <p style={{ color: "#888", fontSize: 12, fontFamily: "var(--font-mono)", marginBottom: 10, lineHeight: 1.6 }}>
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1 mb-3">
              {project.tech.map((t) => (
                <span key={t} style={{ fontSize: 10, padding: "2px 6px", background: "#1A1A1A", color: "#666", border: "1px solid #333", fontFamily: "var(--font-mono)" }}>
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" style={{ color, fontSize: 12, fontFamily: "var(--font-mono)" }}>GitHub →</a>}
              {project.live && <a href={project.live} target="_blank" rel="noreferrer" style={{ color, fontSize: 12, fontFamily: "var(--font-mono)" }}>Live →</a>}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

// ── Main PUBG Page ────────────────────────────────────────────────────────────
export default function PUBGPage() {
  const router = useRouter();
  const universe = useThemeStore((s) => s.universe);
  const [introComplete, setIntroComplete] = useState(false);
  const [introStep, setIntroStep] = useState(0);
  const [airDropVisible, setAirDropVisible] = useState(false);
  const airDropFacts = [
    "Kush survived a 36-hour hackathon 💪",
    "Currently learning Rust & AWS ☁️",
    "Loves building AI-powered products 🤖",
    "2× Hackathon Finalist 🏆",
    "Open source contributor 🐙",
  ];
  const [airDropFact, setAirDropFact] = useState(airDropFacts[0]);
  const [activeSection, setActiveSection] = useState("hero");

  // Track active section for Pharaoh3D
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2 }
    );
    const sections = document.querySelectorAll("section");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (universe !== null && universe !== "pubg") router.replace("/");
  }, [universe, router]);

  // Intro animation sequence
  useEffect(() => {
    const steps = [0, 1, 2, 3];
    steps.forEach((step, i) => {
      setTimeout(() => setIntroStep(step), i * 1200);
    });
    setTimeout(() => setIntroComplete(true), steps.length * 1200 + 500);
  }, []);

  // Air drop every 45s
  useEffect(() => {
    const interval = setInterval(() => {
      const fact = airDropFacts[Math.floor(Math.random() * airDropFacts.length)];
      setAirDropFact(fact);
      setAirDropVisible(true);
      setTimeout(() => setAirDropVisible(false), 5000);
    }, 45_000);
    return () => clearInterval(interval);
  }, []);

  const starRating = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

  if (!introComplete) {
    return (
      <div
        className="fixed inset-0 flex flex-col items-center justify-center gap-4"
        style={{ background: "#000", fontFamily: "var(--font-mono)" }}
      >
        <AnimatePresence mode="wait">
          {introStep === 0 && (
            <motion.div key="step0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p style={{ color: "#D4A017", fontSize: 24, letterSpacing: "0.3em" }}>✈️ PLANE APPROACHING...</p>
            </motion.div>
          )}
          {introStep === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p style={{ color: "#FFF", fontSize: 40 }}>🪂</p>
              <p style={{ color: "#D4A017", fontSize: 18, textAlign: "center", marginTop: 8, letterSpacing: "0.2em" }}>
                DROPPING IN...
              </p>
            </motion.div>
          )}
          {introStep === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <p style={{ color: "#22C55E", fontSize: 20, letterSpacing: "0.2em" }}>✅ SAFE LANDING</p>
              <p style={{ color: "#888", fontSize: 13, textAlign: "center", marginTop: 4 }}>Landed in Kush&apos;s Career Zone</p>
            </motion.div>
          )}
          {introStep === 3 && (
            <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p style={{ color: "#D4A017", fontSize: 16, letterSpacing: "0.3em" }}>LOADING PORTFOLIO...</p>
              <div className="mt-4 w-48 h-2" style={{ background: "#1A1A1A", border: "1px solid #333" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1 }}
                  style={{ height: "100%", background: "#D4A017" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-mono)", background: "#050505" }}>
      <style>{`
        * { cursor: url('/cursors/pubg_cursor.cur'), auto !important; }
        a, button, [role="button"], .cursor-pointer { cursor: url('/cursors/pubg_pointer.cur'), pointer !important; }
      `}</style>
      <KillFeed />
      <PUBGHud />

      {/* Air Drop */}
      <AnimatePresence>
        {airDropVisible && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-20 left-1/2 z-50 px-6 py-3 flex items-center gap-3"
            style={{
              transform: "translateX(-50%)",
              background: "#0A0A0A",
              border: "2px solid #D4A017",
              boxShadow: "0 0 20px rgba(212,160,23,0.5)",
            }}
          >
            <span style={{ fontSize: 28 }}>📦</span>
            <div>
              <p style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.2em" }}>AIR DROP INCOMING</p>
              <p style={{ color: "#FFF", fontSize: 13 }}>{airDropFact}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Pharaoh3D currentSection={activeSection} />

      {/* ── HERO — Drop Zone ─────────────────────────────── */}
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-6 relative w-full"
        style={{ background: "linear-gradient(180deg, #0A0A0A 0%, #050505 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, #D4A017 0, #D4A017 1px, transparent 0, transparent 50%), repeating-linear-gradient(90deg, #D4A017 0, #D4A017 1px, transparent 0, transparent 50%)",
            backgroundSize: "40px 40px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center z-10"
        >
          <div
            className="inline-block px-2 py-1 mb-6 text-xs tracking-widest"
            style={{ border: "1px solid #D4A017", color: "#D4A017" }}
          >
            ◎ DROP ZONE — ERANGEL SECTOR 7G
          </div>
          <h1 style={{
            fontSize: "clamp(40px, 8vw, 80px)", fontWeight: "bold", color: "#FFF",
            textShadow: "0 0 40px rgba(212,160,23,0.5)",
            letterSpacing: "-0.03em",
          }}>
            KUSH MAURYA
          </h1>
          <p style={{ color: "#D4A017", fontSize: 16, marginTop: 8, letterSpacing: "0.1em" }}>
            FULLSTACK DEV · AI ENGINEER · RANK: ACE
          </p>
          <p style={{ color: "#555", fontSize: 13, marginTop: 16, maxWidth: 480, lineHeight: 1.8 }}>
            {portfolio.bio}
          </p>
          <div className="flex gap-4 justify-center mt-8 flex-wrap">
            <a
              href="#loot"
              className="px-6 py-3 font-bold transition-all hover:scale-105"
              style={{ background: "#D4A017", color: "#000", textDecoration: "none", fontSize: 13, letterSpacing: "0.1em" }}
            >
              🎁 LOOT PROJECTS
            </a>
            <a
              href="#extract"
              className="px-6 py-3 font-bold transition-all hover:scale-105"
              style={{ border: "2px solid #D4A017", color: "#D4A017", textDecoration: "none", fontSize: 13, letterSpacing: "0.1em" }}
            >
              🚁 REQUEST EXTRACT
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── PROJECTS — Loot Crates ────────────────────────── */}
      <section id="loot" className="py-24 px-6 flex flex-col items-center w-full" style={{ background: "#0A0A0A" }}>
        <div className="max-w-5xl w-full flex flex-col items-center relative z-10">
          <div className="mb-10 text-center">
            <div style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.4em", marginBottom: 4 }}>◎ LOOT ZONE</div>
            <h2 style={{ color: "#FFF", fontSize: 28, fontWeight: "bold" }}>SUPPLY CRATES</h2>
            <p style={{ color: "#555", fontSize: 12, marginTop: 4 }}>Click crates to open them and discover projects</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 w-full">
            {projects.map((project) => (
              <div key={project.id} className="w-full md:w-[calc(50%-1.5rem)] max-w-lg">
                <CrateCard project={project} onOpen={() => {}} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS — Weapon Loadout ──────────────────────── */}
      <section id="loadout" className="py-24 px-6 flex flex-col items-center w-full" style={{ background: "#050505" }}>
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10">
          <div className="mb-10 text-center">
            <div style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.4em", marginBottom: 4 }}>◎ ARMORY</div>
            <h2 style={{ color: "#FFF", fontSize: 28, fontWeight: "bold" }}>WEAPON LOADOUT</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 w-full">
            {skills.map((skill, i) => (
              <div key={skill.name} className="w-full md:w-[calc(50%-0.75rem)] max-w-lg">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col items-center text-center p-4 h-full justify-center"
                  style={{ background: "#0A0A0A", border: "1px solid #1A1A1A" }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{skill.icon}</div>
                  <div>
                    <div style={{ color: "#FFF", fontSize: 13, fontWeight: "bold" }}>{skill.name}</div>
                    <div style={{ color: "#D4A017", fontSize: 12 }}>{skill.pubgWeapon}</div>
                    <div style={{ color: "#D4A017", fontSize: 14, letterSpacing: "0.1em", marginTop: 4 }}>
                      {starRating(skill.pubgStars)}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE — Combat History ──────────────────── */}
      <section id="history" className="py-24 px-6 flex flex-col items-center w-full" style={{ background: "#0A0A0A" }}>
        <div className="max-w-3xl w-full flex flex-col items-center relative z-10">
          <div className="mb-10 text-center">
            <div style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.4em", marginBottom: 4 }}>◎ ARCHIVES</div>
            <h2 style={{ color: "#FFF", fontSize: 28, fontWeight: "bold" }}>COMBAT HISTORY</h2>
          </div>
          <div className="space-y-6 w-full">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 flex flex-col items-center text-center"
                style={{ background: "#050505", border: "1px solid #1A1A1A", borderTop: "3px solid #D4A017" }}
              >
                <div className="flex flex-col items-center mb-3">
                  <h3 style={{ color: "#FFF", fontWeight: "bold" }}>{exp.role}</h3>
                  <p style={{ color: "#D4A017", fontSize: 13 }}>{exp.company}</p>
                  <span style={{ color: "#555", fontSize: 11, border: "1px solid #1A1A1A", padding: "2px 8px", marginTop: 4 }}>
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-1 w-full text-center">
                  {exp.description.map((d, j) => (
                    <li key={j} style={{ color: "#666", fontSize: 12 }}>• {d}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS — Rank Progression ─────────────── */}
      <section id="ranks" className="py-24 px-6 flex flex-col items-center w-full" style={{ background: "#050505" }}>
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10">
          <div className="mb-10 text-center">
            <div style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.4em", marginBottom: 4 }}>◎ RANK BOARD</div>
            <h2 style={{ color: "#FFF", fontSize: 28, fontWeight: "bold" }}>RANK PROGRESSION</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 w-full">
            {achievements.map((ach, i) => {
              const rankColors: Record<string, string> = {
                Bronze: "#CD7F32", Silver: "#C0C0C0", Gold: "#FFD700",
                Platinum: "#E5E4E2", Ace: "#D4A017", Conqueror: "#FF4500",
              };
              const color = rankColors[ach.pubgRank] || "#D4A017";
              return (
                <div key={ach.id} className="w-full md:w-[calc(50%-1rem)] max-w-lg">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center p-4 h-full justify-center gap-2"
                    style={{ background: "#0A0A0A", border: `1px solid ${color}40`, boxShadow: `0 0 10px ${color}10` }}
                  >
                    <div style={{ fontSize: 36 }}>{ach.icon}</div>
                    <div>
                      <div style={{ color, fontSize: 10, letterSpacing: "0.3em", marginBottom: 2 }}>
                        ◎ {ach.pubgRank}
                      </div>
                      <h3 style={{ color: "#FFF", fontWeight: "bold", fontSize: 14 }}>{ach.title}</h3>
                      <p style={{ color: "#666", fontSize: 11, marginTop: 4 }}>{ach.description}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACT — Extraction Zone ────────────────────── */}
      <section id="extract" className="py-24 px-6 flex flex-col items-center w-full" style={{ background: "#0A0A0A" }}>
        <div className="max-w-2xl w-full flex flex-col items-center text-center relative z-10">
          <div style={{ color: "#D4A017", fontSize: 11, letterSpacing: "0.4em", marginBottom: 4 }}>◎ EXTRACTION</div>
          <h2 style={{ color: "#FFF", fontSize: 28, fontWeight: "bold", marginBottom: 8, textAlign: "center" }}>🚁 EXTRACTION ZONE</h2>
          <p style={{ color: "#555", fontSize: 13, marginBottom: 32, textAlign: "center" }}>
            Request extraction. The helicopter is inbound.
          </p>
          <div
            className="p-8 mb-8 flex flex-col items-center text-center w-full max-w-lg"
            style={{
              background: "#050505",
              border: "2px solid #D4A017",
              boxShadow: "0 0 30px rgba(212,160,23,0.2)",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#D4A017", fontSize: 18 }}>📡 {portfolio.email}</p>
            <p style={{ color: "#555", fontSize: 12, marginTop: 8 }}>📍 {portfolio.location}</p>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {portfolio.socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 font-bold transition-all hover:scale-105"
                style={{ border: "1px solid #D4A017", color: "#D4A017", textDecoration: "none", fontSize: 12 }}
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8" />
    </div>
  );
}
