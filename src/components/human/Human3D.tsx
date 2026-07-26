"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes: Record<string, string[]> = {
  hero: [
    "Welcome to my universe!",
    "Fullstack Engineer & AI Specialist.",
    "Ready to build something extraordinary?",
  ],
  projects: [
    "Hand-crafted scalable web applications.",
    "Check out my latest AI and web projects!",
    "Clean code, pixel-perfect UI.",
  ],
  skills: [
    "Proficient in React, Next.js, & AI pipelines.",
    "Enchanting code with maximum efficiency.",
    "Always learning new frameworks.",
  ],
  experience: [
    "Proven track record in fullstack development.",
    "Building high-impact real-world software.",
    "Solving complex system architecture.",
  ],
  achievements: [
    "Milestones unlocked & hackathons won!",
    "Consistently striving for excellence.",
  ],
  contact: [
    "Let's build something epic together!",
    "Send me a message or connect on LinkedIn.",
    "Open for new opportunities!",
  ],
};

const viewMap: Record<string, { image: string; label: string; angleDeg: number }> = {
  hero: { image: "/human/front.png", label: "FRONT VIEW", angleDeg: 0 },
  projects: { image: "/human/right.png", label: "RIGHT PROFILE", angleDeg: 25 },
  skills: { image: "/human/left.png", label: "LEFT PROFILE", angleDeg: -25 },
  experience: { image: "/human/back.png", label: "REAR VIEW", angleDeg: 180 },
  achievements: { image: "/human/front.png", label: "3/4 FRONT VIEW", angleDeg: 15 },
  contact: { image: "/human/front.png", label: "DETAILED VIEW", angleDeg: 0 },
};

export function Human3D({ currentSection }: { currentSection: string }) {
  const [quote, setQuote] = useState("");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const sectionKey = currentSection || "hero";
  const currentView = viewMap[sectionKey] || viewMap.hero;

  useEffect(() => {
    const list = quotes[sectionKey] || quotes.hero;
    const randomQuote = list[Math.floor(Math.random() * list.length)];
    setQuote(randomQuote);
  }, [sectionKey]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10 to 10 deg
      const y = (e.clientY / innerHeight - 0.5) * -20;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 pointer-events-none hidden xl:block w-72 h-[500px]">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 text-white px-4 py-2.5 rounded-xl shadow-2xl w-64 text-xs z-50 text-center"
          style={{
            background: "rgba(18, 18, 24, 0.95)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(99, 102, 241, 0.4)",
            boxShadow: "0 0 20px rgba(99, 102, 241, 0.2)",
          }}
        >
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-t-8 border-r-8 border-l-8 border-transparent border-t-indigo-500/80" />
          <p className="font-mono text-indigo-200">{quote}</p>
        </motion.div>
      </AnimatePresence>

      {/* 3D Character Card Frame */}
      <motion.div
        ref={cardRef}
        animate={{
          rotateY: mousePos.x + currentView.angleDeg * 0.1,
          rotateX: mousePos.y,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="w-full h-full rounded-2xl relative overflow-hidden flex flex-col items-center justify-between p-4"
        style={{
          perspective: 1000,
          transformStyle: "preserve-3d",
          background: "linear-gradient(180deg, rgba(25, 25, 35, 0.8) 0%, rgba(10, 10, 15, 0.95) 100%)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(99, 102, 241, 0.15)",
        }}
      >
        {/* Status Header */}
        <div className="w-full flex items-center justify-between px-2 pt-1 pb-2 border-b border-white/10 z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-indigo-300 uppercase">
              KM-8K RECON
            </span>
          </div>
          <span className="text-[9px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
            {currentView.label}
          </span>
        </div>

        {/* 3D Character Model / Multi-Angle Image */}
        <div className="relative flex-1 w-full flex items-center justify-center my-2 overflow-hidden rounded-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentView.image}
              src={currentView.image}
              alt="Kush Maurya 3D Model"
              initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotateY: 20 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover rounded-lg filter brightness-105 contrast-105 shadow-inner"
            />
          </AnimatePresence>

          {/* Futuristic Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent bg-[length:100%_4px] opacity-40" />
        </div>

        {/* Interactive Footer Controls */}
        <div className="w-full text-center z-10 pt-2 border-t border-white/10 flex flex-col items-center gap-1">
          <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-gray-400">
            <span className="text-indigo-400">3D MODEL</span> · 8K ULTRA HD
          </div>
          <p className="text-[9px] text-gray-500 font-mono">SCROLL TO ROTATE VIEW</p>
        </div>
      </motion.div>
    </div>
  );
}
