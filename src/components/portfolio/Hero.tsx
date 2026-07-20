"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Software Engineer",
  "Backend Developer",
  "Problem Solver",
  "Open Source Enthusiast",
];

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          const next = cur.slice(0, text.length + 1);
          setText(next);
          if (next === cur) setTimeout(() => setDel(true), pause);
        } else {
          const next = cur.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDel(false);
            setI((v) => v + 1);
          }
        }
      },
      del ? 40 : speed
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

export function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32 pb-20">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-mesh" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div
        className="absolute -left-40 top-10 -z-10 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl animate-blob"
        style={{ background: "radial-gradient(circle,#7C3AED,transparent 60%)" }}
      />
      <div
        className="absolute -right-40 top-40 -z-10 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl animate-blob"
        style={{ background: "radial-gradient(circle,#06B6D4,transparent 60%)", animationDelay: "3s" }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-white/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-white/70">Hi, I'm</span>
            <br />
            <span className="text-gradient animate-gradient" style={{ backgroundImage: "linear-gradient(90deg,#A78BFA,#06B6D4,#F59E0B,#A78BFA)" }}>
              Chandan Kumar DV
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex h-8 items-center gap-2 font-mono text-lg text-white/80 sm:text-xl"
          >
            <Sparkles className="h-5 w-5 text-[#F59E0B]" />
            <span>{typed}</span>
            <span className="inline-block h-6 w-[2px] animate-pulse bg-[#06B6D4]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-xl text-base text-white/60 sm:text-lg"
          >
            I craft high-performance, delightful web products end-to-end — from
            resilient backends and clean APIs to pixel-perfect, animated
            interfaces that recruiters remember.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg glow-primary"
              style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Hire Me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex items-center gap-3"
          >
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl glass text-white/80 transition hover:text-white hover:glow-cyan"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-10 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { v: "25+", l: "Projects" },
              { v: "500+", l: "Contributions" },
              { v: "20+", l: "Technologies" },
              { v: "400+", l: "DSA Solved" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-xl glass px-3 py-3 text-center transition hover:-translate-y-0.5 hover:glow-primary"
              >
                <div className="font-display text-xl font-bold text-gradient">{s.v}</div>
                <div className="text-[11px] uppercase tracking-wider text-white/50">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right avatar block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[420px]"
        >
          <div
            className="absolute inset-0 rounded-full opacity-60 blur-3xl"
            style={{ background: "conic-gradient(from 0deg,#7C3AED,#06B6D4,#F59E0B,#7C3AED)" }}
          />
          <div className="absolute inset-4 rounded-full glass-strong" />
          <div
            className="absolute inset-6 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.4))",
            }}
          />
          {/* Monogram */}
          <div className="absolute inset-8 grid place-items-center rounded-full glass-strong">
            <div className="text-center">
              <div className="font-display text-7xl font-bold text-gradient">CK</div>
              <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">Developer</div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="h-10 w-[2px] bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
