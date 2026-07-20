"use client";
import { motion } from "framer-motion";
import { GraduationCap, Rocket, Target, User } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const cards = [
  {
    icon: User,
    title: "Who I Am",
    body: "Passionate Computer Science student building practical and innovative software solutions.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    body: "B.E. in Computer Science, graduating with distinction. Strong foundations in DSA, distributed systems, and modern web architecture.",
  },
  {
    icon: Rocket,
    title: "Journey",
    body: "From tinkering with static HTML to shipping full-stack ERP platforms — every project taught me something about systems, humans, and the space between.",
  },
  {
    icon: Target,
    title: "Career Goals",
    body: "Build products used by millions. Contribute to open source. Grow into a principal engineer who mentors teams and owns hard technical bets.",
  },
];

const timeline = [
  {
    y: "2021",
    t: "Completed Secondary Education (10th Grade)",
    d: "Successfully completed my secondary school education."
  },
  {
    y: "2023",
    t: "Completed Pre-University Education (PUC)",
    d: "Graduated from the Science stream with a strong academic foundation."
  },
  {
    y: "2023 – Present",
    t: "Bachelor of Engineering in Computer Science",
    d: "Currently pursuing a B.E. in Computer Science and Engineering."
  },
];


export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="About"
          title={<>A quick intro <span className="text-gradient">about me</span></>}
          description="Engineer by craft, designer by instinct. I build things that are fast, thoughtful, and a little bit magical."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1 hover:glow-primary"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition group-hover:opacity-40" style={{ background: "radial-gradient(circle,#7C3AED,transparent 60%)" }} />
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}>
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{c.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-14">
          <h3 className="mb-8 text-center font-display text-2xl font-semibold">Personal Journey</h3>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[#7C3AED] via-[#06B6D4] to-transparent md:left-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.y}
                initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className={`relative mb-8 pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"
                }`}
              >
                <span className="absolute left-2 top-3 h-4 w-4 rounded-full ring-4 ring-[#050816] md:left-auto md:right-[-8px]" style={{
                  background: "linear-gradient(135deg,#7C3AED,#06B6D4)",
                  ...(i % 2 ? { left: -8, right: "auto" } : {}),
                }} />
                <div className="rounded-xl glass p-4">
                  <div className="mb-1 text-xs font-mono uppercase tracking-widest text-[#06B6D4]">{item.y}</div>
                  <div className="font-display text-lg font-semibold">{item.t}</div>
                  <p className="mt-1 text-sm text-white/60">{item.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
