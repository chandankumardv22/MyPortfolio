"use client";
import { motion } from "framer-motion";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    icon: Code2,
    title: "Frontend",
    color: "#7C3AED",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Tailwind", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 95 },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    color: "#06B6D4",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express", level: 90 },
      { name: "REST APIs", level: 94 },
      { name: "Auth / JWT", level: 88 },
    ],
  },
  {
    icon: Database,
    title: "Database & Cloud",
    color: "#F59E0B",
    skills: [
      { name: "MySQL", level: 90 },
      { name: "MongoDB", level: 88 },
      { name: "Firebase", level: 82 },
      { name: "Vercel / Render", level: 90 },
    ],
  },
  {
    icon: Wrench,
    title: "Languages & Tools",
    color: "#A78BFA",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 85 },
      { name: "C", level: 80 },
      { name: "Git / GitHub", level: 95 },
      { name: "Docker", level: 78 },
    ],
  },
];

function Ring({ value, color }: { value: number; color: string }) {
  const R = 26;
  const C = 2 * Math.PI * R;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
      <circle cx="32" cy="32" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
      <motion.circle
        cx="32" cy="32" r={R}
        stroke={color} strokeWidth="6" strokeLinecap="round" fill="none"
        strokeDasharray={C}
        initial={{ strokeDashoffset: C }}
        whileInView={{ strokeDashoffset: C - (C * value) / 100 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="36" textAnchor="middle" fill="white" fontSize="12" fontWeight="600" fontFamily="Space Grotesk">
        {value}
      </text>
    </svg>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="absolute inset-0 -z-10 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Skills"
          title={<>Tools I use to <span className="text-gradient">ship fast</span></>}
          description="A curated stack refined across dozens of production projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.05 }}
              className="group relative overflow-hidden rounded-2xl glass p-6"
            >
              <div
                className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition group-hover:opacity-50"
                style={{ background: `radial-gradient(circle, ${g.color}, transparent 70%)` }}
              />
              <div className="mb-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${g.color}22`, border: `1px solid ${g.color}55` }}>
                  <g.icon className="h-5 w-5" style={{ color: g.color }} />
                </div>
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {g.skills.map((s) => (
                  <div key={s.name} className="flex flex-col items-center rounded-xl bg-white/[0.03] p-3 text-center transition hover:bg-white/[0.06]">
                    <Ring value={s.level} color={g.color} />
                    <div className="mt-2 text-xs font-medium text-white/80">{s.name}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
