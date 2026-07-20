"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

type Project = {
  title: string;
  category: "Full Stack" | "Frontend" | "Backend" | "Data Analytics" | "Python";
  overview: string;
  tech: string[];
  features: string[];
  challenges: string;
  future?: string;
  achievements: string;
  github: string;
  demo: string;
  gradient: string;
  /** Path from public/, e.g. "/projects/dairyflow.png" */
  image?: string;
};

function ProjectCover({ project, variant }: { project: Project; variant: "card" | "modal" }) {
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3);

  if (project.image) {
    return (
      <>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
      </>
    );
  }

  return (
    <>
      <div className="absolute inset-0" style={{ background: project.gradient }} />
      <div className="absolute inset-0 bg-grid opacity-30 mix-blend-overlay" />
      <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
        <div
          className={`font-display font-bold text-white/90 drop-shadow ${
            variant === "modal" ? "text-3xl sm:text-5xl" : "text-3xl"
          }`}
        >
          {variant === "modal" ? project.title : initials}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
    </>
  );
}

const projects: Project[] = [
  {
  title: "DairyStack - Smart Dairy Farm Management System",
  category: "Full Stack",
  overview: "A cloud-based dairy farm management platform that streamlines animal management, milk production, feed tracking, employee operations, inventory, and business analytics through a modern enterprise dashboard.",
  tech: ["React", "TypeScript", "Tailwind CSS", "Flask", "SQLAlchemy", "MySQL", "TiDB Cloud", "JWT", "Render", "Vercel"],
  features: [
    "Role-based authentication",
    "Animal & employee management",
    "Milk production tracking",
    "Feed & inventory management",
    "Health & vaccination records",
    "Executive analytics dashboard",
    "Cloud deployment",
    "Responsive enterprise UI"
  ],
  challenges: "Designed a scalable relational database and integrated multiple farm management modules into a unified cloud-based platform while maintaining secure authentication and real-time operational insights.",
  achievements: "Developed a production-ready cloud application with modular architecture, interactive analytics, and centralized farm operations management.",
  github: "https://github.com/chandankumardv22/Dairy-Farm-Management",
  demo: "https://dairystack.vercel.app",
  gradient: "linear-gradient(135deg,#06B6D4,#0EA5E9)",
  image: "/projects/dairyflow.png",
},
  {
  title: "ResumeNavigator",
  category: "Full Stack",
  overview: "A modern ATS resume analysis platform that evaluates resumes against job descriptions, identifies skill gaps, and provides actionable recommendations through an interactive dashboard.",
  tech: [
    "React",
    "FastAPI",
    "Python",
    "MongoDB",
    "NLP",
    "PDFMiner",
    "JWT",
    "Render",
    "Vercel"
  ],
  features: [
    "ATS Resume Scoring",
    "Resume–JD Matching",
    "Skill Gap Analysis",
    "PDF/DOCX Parsing",
    "Interactive Dashboard",
    "Career Recommendations"
  ],
  challenges: "Building an accurate resume parser across different resume formats while improving ATS scoring using NLP and semantic similarity techniques.",
  achievements: "Developed and deployed a full-stack ATS resume analyzer with cloud hosting, secure authentication, and intelligent resume evaluation.",
   github: "https://github.com/chandankumardv22/ResumeNavigator",
  demo: "https://resumenavigator.vercel.app",
  gradient: "linear-gradient(135deg,#06B6D4,#0EA5E9)",
  image: "/projects/resume-analyzer.png",
},
  {
  title: "Business Intelligence Dashboard Suite",
  category: "Data Analytics",
  overview: "A comprehensive Power BI dashboard suite that transforms raw retail data into actionable business insights through interactive visualizations, KPI tracking, and advanced analytics.",
  tech: ["Power BI", "DAX", "Power Query", "Data Modeling", "Excel"],
  features: [
    "Executive Dashboard",
    "Sales Analysis Dashboard",
    "Product Performance Dashboard",
    "Customer Analysis Dashboard",
    "Financial Analysis Dashboard",
    "Interactive KPI Cards",
    "Dynamic Filters & Slicers",
    "Business Insights"
  ],
  challenges: "Designed an interactive multi-dashboard BI solution by building optimized DAX measures, data models, and intuitive visualizations to simplify complex business analysis.",
  achievements: "Built a five-dashboard Business Intelligence suite that enables interactive analysis of sales, products, customers, and financial performance for data-driven decision making.",
  github: "#",
  demo: "#",
  gradient: "linear-gradient(135deg,#2563EB,#06B6D4)",
  image: "/projects/bi-dashboard.png",
},
  {
    title: "Attendance Management System",
    category: "Backend",
    overview: "QR + geofence based attendance API used by classrooms and small teams.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    features: ["QR check-in", "Geo verification", "Reports", "Role hierarchy"],
    challenges: "Preventing spoofing while keeping UX frictionless.",
    achievements: "Adopted by 5 institutes.",
    github: "#",
    demo: "#",
    gradient: "linear-gradient(135deg,#10B981,#06B6D4)",
  },
  {
    title: "Library Management System",
    category: "Full Stack",
    overview: "Modern library workflow with catalog search, fines, and member analytics.",
    tech: ["React", "Node.js", "MySQL"],
    features: ["Barcode search", "Auto fines", "Wishlist", "Reservations"],
    challenges: "Migrating a legacy DB without downtime.",
    achievements: "Handles 10k+ books, 1k+ members.",
    github: "#",
    demo: "#",
    gradient: "linear-gradient(135deg,#3B82F6,#7C3AED)",
  },
  {
    title: "Task Manager",
    category: "Frontend",
    overview: "Kanban-style task tool with buttery-smooth drag interactions and offline support.",
    tech: ["React", "Framer Motion", "IndexedDB"],
    features: ["Drag & drop", "Offline sync", "Themes", "Keyboard-first"],
    challenges: "Persisting board state without lag on low-end devices.",
    achievements: "Featured in 2 product newsletters.",
    github: "#",
    demo: "#",
    gradient: "linear-gradient(135deg,#EC4899,#F59E0B)",
  },
  {
    title: "Weather Dashboard",
    category: "Frontend",
    overview: "Beautiful weather dashboard with location autocomplete and hourly forecasts.",
    tech: ["React", "Tailwind", "OpenWeather API"],
    features: ["Hourly forecast", "Air quality", "Saved cities", "Animated bg"],
    challenges: "Reducing API calls with smart caching.",
    achievements: "6k+ monthly visits organically.",
    github: "#",
    demo: "#",
    gradient: "linear-gradient(135deg,#0EA5E9,#8B5CF6)",
  },
];

const categories = ["All", "Full Stack", "Frontend", "Backend", "Data Analytics", "Python"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Selected Work"
          title={<>Projects I'm <span className="text-gradient">proud of</span></>}
          description="A slice of what I've been building. Click any card for the deep dive."
        />

        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`relative rounded-full px-4 py-2 text-sm transition ${
                  active ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {!active && <span className="absolute inset-0 -z-10 rounded-full glass" />}
                {c}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                onClick={() => setActive(p)}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                className="group relative overflow-hidden rounded-2xl glass p-0 text-left transition [transform-style:preserve-3d] hover:glow-primary"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ProjectCover project={p} variant="card" />
                  <div className="absolute right-3 top-3 rounded-full glass-strong px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/80">
                    {p.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-white/60">{p.overview}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-white/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Shine */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 220, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl glass-strong p-6 sm:p-8"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
                <ProjectCover project={active} variant="modal" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full glass px-3 py-1 text-xs text-white/70">{active.category}</span>
                {active.tech.map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70">{t}</span>
                ))}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold">{active.title}</h3>
              <p className="mt-2 text-sm text-white/70">{active.overview}</p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-xs uppercase tracking-widest text-[#06B6D4]">Features</h4>
                  <ul className="space-y-1.5 text-sm text-white/75">
                    {active.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "#7C3AED" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 text-sm text-white/75">
                  <div>
                    <h4 className="mb-1 text-xs uppercase tracking-widest text-[#F59E0B]">Challenges</h4>
                    <p>{active.challenges}</p>
                  </div>
                  {active.future && (
                    <div>
                      <h4 className="mb-1 text-xs uppercase tracking-widest text-[#F59E0B]">Future Scope</h4>
                      <p>{active.future}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="mb-1 text-xs uppercase tracking-widest text-[#F59E0B]">Achievements</h4>
                    <p>{active.achievements}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={active.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white glow-primary" style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}>
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
                <a href={active.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Github className="h-4 w-4" /> Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
