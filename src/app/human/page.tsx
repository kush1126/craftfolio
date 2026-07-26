"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useThemeStore } from "@/store/theme";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { Human3D } from "@/components/human/Human3D";

// ── Magnetic Button ───────────────────────────────────────────────────────────
function MagneticButton({ children, href, className = "", style = {} }: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };
  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <a
      ref={ref}
      href={href}
      className={`inline-block transition-transform duration-200 ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </a>
  );
}

// ── 3D Tilt Card ─────────────────────────────────────────────────────────────
function TiltCard({ children, className = "", style = {} }: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
  };
  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(1000px) rotateY(0) rotateX(0) translateZ(0)";
  };

  return (
    <div
      ref={ref}
      className={`transition-transform duration-200 ${className}`}
      style={{ transformStyle: "preserve-3d", ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

// ── Main Human Page ───────────────────────────────────────────────────────────
export default function HumanPage() {
  const router = useRouter();
  const universe = useThemeStore((s) => s.universe);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    if (universe !== null && universe !== "human") router.replace("/");
  }, [universe, router]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    const sections = document.querySelectorAll("section");
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen" style={{ background: "#080808", color: "#fff", fontFamily: "var(--font-mono)" }}>
      {/* 8K 3D Character Model Component (matching Steve in Minecraft universe) */}
      <Human3D currentSection={activeSection} />

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{ background: "rgba(8,8,8,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <span style={{ fontWeight: "bold", letterSpacing: "-0.03em" }}>KM.</span>
        <div className="flex gap-8">
          {["About", "Projects", "Skills", "Experience", "Contact"].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} style={{ color: "#666", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#666")}
            >
              {n}
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-20"
      >
        {/* Background gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "#6366F1", top: "10%", left: "10%" }} />
          <div className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl" style={{ background: "#8B5CF6", bottom: "20%", right: "15%", animationDelay: "1s" }} />
          <div className="absolute w-48 h-48 rounded-full opacity-10 blur-3xl" style={{ background: "#EC4899", top: "60%", left: "50%" }} />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center z-10 max-w-4xl"
        >
          <motion.p variants={item} style={{ color: "#6366F1", fontSize: 13, letterSpacing: "0.3em", marginBottom: 16 }}>
            FULLSTACK DEVELOPER · AI ENGINEER
          </motion.p>
          <motion.h1
            variants={item}
            style={{
              fontSize: "clamp(48px, 10vw, 100px)",
              fontWeight: "bold",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              background: "linear-gradient(135deg, #fff 40%, #555 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: 24,
            }}
          >
            Kush Maurya
          </motion.h1>
          <motion.p
            variants={item}
            style={{ color: "#555", fontSize: 18, maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.8 }}
          >
            {portfolio.bio}
          </motion.p>
          <motion.div variants={item} className="flex gap-4 justify-center flex-wrap">
            <MagneticButton
              href="#projects"
              style={{
                background: "#fff",
                color: "#000",
                padding: "14px 32px",
                borderRadius: "100px",
                fontWeight: "bold",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              View Work →
            </MagneticButton>
            <MagneticButton
              href="#contact"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(10px)",
                color: "#888",
                padding: "14px 32px",
                borderRadius: "100px",
                fontWeight: "bold",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              Get in Touch
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-16 flex gap-16"
        >
          {[
            { label: "Commits", value: `${portfolio.stats.commits}+` },
            { label: "Projects", value: portfolio.stats.repos },
            { label: "Hackathons", value: portfolio.stats.hackathons },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div style={{ fontSize: 28, fontWeight: "bold", color: "#fff" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#444" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────── */}
      <section id="projects" className="py-32 px-6 flex flex-col items-center w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-6xl w-full flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <p style={{ color: "#6366F1", fontSize: 12, letterSpacing: "0.3em", marginBottom: 8 }}>SELECTED WORK</p>
            <h2 style={{ fontSize: 40, fontWeight: "bold", letterSpacing: "-0.03em" }}>Projects</h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-6 w-full">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="w-full md:w-[calc(50%-1.5rem)] max-w-lg"
              >
                <TiltCard
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 16,
                    padding: 28,
                    backdropFilter: "blur(10px)",
                    cursor: "default",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div className="flex flex-col items-center mb-4">
                    <h3 style={{ fontSize: 20, fontWeight: "bold", marginBottom: 4, textAlign: "center" }}>{project.name}</h3>
                    <span style={{
                      fontSize: 10, padding: "3px 10px",
                      borderRadius: 100,
                      background: project.status === "live" ? "rgba(34,197,94,0.1)" : "rgba(251,191,36,0.1)",
                      color: project.status === "live" ? "#22C55E" : "#FBBF24",
                      border: `1px solid ${project.status === "live" ? "rgba(34,197,94,0.2)" : "rgba(251,191,36,0.2)"}`,
                    }}>
                      {project.status}
                    </span>
                  </div>
                  <p style={{ color: "#555", fontSize: 14, lineHeight: 1.7, marginBottom: 16, textAlign: "center" }}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} style={{
                        fontSize: 11, padding: "4px 10px",
                        borderRadius: 100,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#555",
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-center gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer"
                        style={{ color: "#6366F1", fontSize: 13, textDecoration: "none" }}>
                        GitHub ↗
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer"
                        style={{ color: "#6366F1", fontSize: 13, textDecoration: "none" }}>
                        Live ↗
                      </a>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ──────────────────────────────────────── */}
      <section id="skills" className="py-32 px-6 flex flex-col items-center w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-16 text-center">
            <p style={{ color: "#6366F1", fontSize: 12, letterSpacing: "0.3em", marginBottom: 8 }}>PROFICIENCY</p>
            <h2 style={{ fontSize: 40, fontWeight: "bold", letterSpacing: "-0.03em" }}>Skills</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4"
              >
                <span style={{ fontSize: 24 }}>{skill.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span style={{ fontSize: 14 }}>{skill.name}</span>
                    <span style={{ fontSize: 12, color: "#444" }}>{skill.level}%</span>
                  </div>
                  <div style={{ height: 2, background: "rgba(255,255,255,0.05)", borderRadius: 1 }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, delay: i * 0.05, ease: "easeOut" }}
                      style={{ height: "100%", background: "linear-gradient(90deg, #6366F1, #8B5CF6)", borderRadius: 1 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ──────────────────────────────────── */}
      <section id="experience" className="py-32 px-6 flex flex-col items-center w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-3xl w-full flex flex-col items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-16 text-center">
            <p style={{ color: "#6366F1", fontSize: 12, letterSpacing: "0.3em", marginBottom: 8 }}>HISTORY</p>
            <h2 style={{ fontSize: 40, fontWeight: "bold", letterSpacing: "-0.03em" }}>Experience</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px" style={{ background: "rgba(255,255,255,0.06)" }} />
            <div className="space-y-12 pl-8">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div
                    className="absolute -left-10 w-3 h-3 rounded-full mt-1"
                    style={{ background: "#6366F1", boxShadow: "0 0 10px rgba(99,102,241,0.6)" }}
                  />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: "bold" }}>{exp.role}</h3>
                      <p style={{ color: "#6366F1", fontSize: 14 }}>{exp.company}</p>
                    </div>
                    <span style={{ color: "#444", fontSize: 12 }}>{exp.period}</span>
                  </div>
                  <ul className="space-y-1 mt-3">
                    {exp.description.map((d, j) => (
                      <li key={j} style={{ color: "#555", fontSize: 13, lineHeight: 1.6 }}>• {d}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ─────────────────────────────────── */}
      <section id="achievements" className="py-32 px-6 flex flex-col items-center w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-4xl w-full flex flex-col items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-16 text-center">
            <p style={{ color: "#6366F1", fontSize: 12, letterSpacing: "0.3em", marginBottom: 8 }}>HIGHLIGHTS</p>
            <h2 style={{ fontSize: 40, fontWeight: "bold", letterSpacing: "-0.03em" }}>Achievements</h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4 w-full">
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-4 p-5 w-full md:w-[calc(50%-1rem)] max-w-lg"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  backdropFilter: "blur(10px)",
                }}
              >
                <span style={{ fontSize: 32 }}>{ach.icon}</span>
                <div>
                  <h3 style={{ fontWeight: "bold", fontSize: 15, marginBottom: 2, textAlign: "center" }}>{ach.title}</h3>
                  <p style={{ color: "#555", fontSize: 12, lineHeight: 1.5, textAlign: "center" }}>{ach.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────── */}
      <section id="contact" className="py-32 px-6 flex flex-col items-center w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-2xl w-full flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <p style={{ color: "#6366F1", fontSize: 12, letterSpacing: "0.3em", marginBottom: 8 }}>LET'S TALK</p>
            <h2 style={{ fontSize: 40, fontWeight: "bold", letterSpacing: "-0.03em", marginBottom: 8 }}>Get in Touch</h2>
            <p style={{ color: "#555", fontSize: 16, marginBottom: 40 }}>
              Open to freelance, collaborations, and full-time opportunities.
            </p>
            <MagneticButton
              href={`mailto:${portfolio.email}`}
              style={{
                display: "inline-block",
                padding: "16px 40px",
                borderRadius: "100px",
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                color: "#fff",
                fontWeight: "bold",
                fontSize: 15,
                textDecoration: "none",
                marginBottom: 40,
              }}
            >
              Say Hello →
            </MagneticButton>
            <div className="flex justify-center gap-6 mt-8">
              {portfolio.socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#444", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#444")}
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "#333", fontSize: 12 }}>
        Kush Maurya · {new Date().getFullYear()} · Built with Next.js
      </footer>
    </div>
  );
}
