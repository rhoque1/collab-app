"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string[];
  roles: string[];
  commitment: string;
  contactLink: string;
  imageUrl: string;
  createdAt: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = ["All", "Web", "Mobile", "AI/ML", "Design", "DevOps", "Other"] as const;
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"] as const;

const CATEGORY_COLORS: Record<string, string> = {
  Web:       "bg-sky-50 text-sky-700 border-sky-200",
  Mobile:    "bg-violet-50 text-violet-700 border-violet-200",
  "AI/ML":   "bg-amber-50 text-amber-700 border-amber-200",
  Design:    "bg-pink-50 text-pink-700 border-pink-200",
  DevOps:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  Other:     "bg-gray-50 text-gray-600 border-gray-200",
};

const DIFFICULTY_STYLES: Record<string, { dot: string; label: string }> = {
  Beginner:     { dot: "bg-emerald-400", label: "text-emerald-700" },
  Intermediate: { dot: "bg-amber-400",   label: "text-amber-700"   },
  Advanced:     { dot: "bg-red-400",     label: "text-red-700"     },
};

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_PROJECTS: Project[] = [
  {
    id: "seed-1",
    title: "OpenSource Budget Tracker",
    description:
      "A privacy-first personal finance app with offline support, multi-currency handling, and chart-based insights. We're aiming for a clean, no-signup experience.",
    category: "Web",
    difficulty: "Intermediate",
    tags: ["React", "IndexedDB", "Chart.js", "PWA"],
    roles: ["Frontend Dev", "UX Designer", "Backend Dev"],
    commitment: "10 hrs/week",
    contactLink: "https://github.com",
    imageUrl: "",
    createdAt: "2025-03-01",
  },
  {
    id: "seed-2",
    title: "AI Study Buddy",
    description:
      "An LLM-powered study companion that generates flashcards, quizzes, and summaries from uploaded PDFs. Targets university students preparing for exams.",
    category: "AI/ML",
    difficulty: "Advanced",
    tags: ["Python", "LangChain", "FastAPI", "React"],
    roles: ["ML Engineer", "Full-Stack Dev", "Prompt Engineer"],
    commitment: "15 hrs/week",
    contactLink: "https://discord.gg",
    imageUrl: "",
    createdAt: "2025-03-05",
  },
  {
    id: "seed-3",
    title: "Campus Events App",
    description:
      "A cross-platform mobile app that aggregates and surfaces campus events, club meetings, and workshops in one place. Includes RSVP and push notifications.",
    category: "Mobile",
    difficulty: "Intermediate",
    tags: ["React Native", "Expo", "Firebase", "Node.js"],
    roles: ["Mobile Dev", "Backend Dev", "UI Designer"],
    commitment: "8 hrs/week",
    contactLink: "https://notion.so",
    imageUrl: "",
    createdAt: "2025-03-08",
  },
  {
    id: "seed-4",
    title: "Developer Portfolio Builder",
    description:
      "A no-code portfolio generator for developers. Users fill a form, pick a theme, and get a deployed site with a custom subdomain — no Git required.",
    category: "Web",
    difficulty: "Beginner",
    tags: ["Next.js", "Tailwind", "Vercel", "TypeScript"],
    roles: ["Frontend Dev", "Designer"],
    commitment: "5 hrs/week",
    contactLink: "https://twitter.com",
    imageUrl: "",
    createdAt: "2025-03-10",
  },
  {
    id: "seed-5",
    title: "K8s Dashboard Redesign",
    description:
      "An open-source redesign of the Kubernetes dashboard with improved readability, dark mode, real-time log streaming, and a better resource graph view.",
    category: "DevOps",
    difficulty: "Advanced",
    tags: ["React", "Kubernetes", "WebSockets", "Go"],
    roles: ["Frontend Dev", "DevOps Engineer", "Tech Writer"],
    commitment: "12 hrs/week",
    contactLink: "https://github.com",
    imageUrl: "",
    createdAt: "2025-03-12",
  },
  {
    id: "seed-6",
    title: "Design System for Startups",
    description:
      "A Figma + code design system kit aimed at early-stage startups. Includes 200+ components, tokens, and a living Storybook documentation site.",
    category: "Design",
    difficulty: "Intermediate",
    tags: ["Figma", "Storybook", "React", "CSS Variables"],
    roles: ["UI Designer", "Frontend Dev", "Docs Writer"],
    commitment: "10 hrs/week",
    contactLink: "https://figma.com",
    imageUrl: "",
    createdAt: "2025-03-14",
  },
  {
    id: "seed-7",
    title: "Peer Code Review Platform",
    description:
      "A GitHub-integrated platform where students post code for async review. Reviewers earn XP and badges. Inspired by Stack Overflow + code review culture.",
    category: "Web",
    difficulty: "Advanced",
    tags: ["Next.js", "PostgreSQL", "GitHub API", "Prisma"],
    roles: ["Full-Stack Dev", "Backend Dev", "Product Designer"],
    commitment: "15 hrs/week",
    contactLink: "https://discord.gg",
    imageUrl: "",
    createdAt: "2025-03-15",
  },
  {
    id: "seed-8",
    title: "Habit Tracker — Minimal & Local",
    description:
      "A beautifully minimal habit tracker that runs entirely in the browser. No accounts, no servers — just streaks, heatmaps, and daily check-ins.",
    category: "Web",
    difficulty: "Beginner",
    tags: ["Vanilla JS", "CSS", "LocalStorage", "Canvas"],
    roles: ["Frontend Dev", "UI Designer"],
    commitment: "4 hrs/week",
    contactLink: "https://twitter.com",
    imageUrl: "",
    createdAt: "2025-03-16",
  },
  {
    id: "seed-9",
    title: "Real-time Multiplayer Chess",
    description:
      "A fully-featured chess app with ELO ratings, spectator mode, game analysis, and tournaments. Built for low-latency play with WebSockets.",
    category: "Web",
    difficulty: "Advanced",
    tags: ["React", "Node.js", "Socket.io", "Redis"],
    roles: ["Full-Stack Dev", "Game Logic Dev", "UI Designer"],
    commitment: "12 hrs/week",
    contactLink: "https://github.com",
    imageUrl: "",
    createdAt: "2025-03-17",
  },
  {
    id: "seed-10",
    title: "ML Model Deployment Toolkit",
    description:
      "A CLI + web dashboard to containerise, version, and deploy ML models to any cloud in under 5 minutes. Think Heroku but purpose-built for data scientists.",
    category: "AI/ML",
    difficulty: "Advanced",
    tags: ["Python", "Docker", "FastAPI", "React"],
    roles: ["ML Engineer", "DevOps Engineer", "Frontend Dev"],
    commitment: "15 hrs/week",
    contactLink: "https://notion.so",
    imageUrl: "",
    createdAt: "2025-03-18",
  },
  {
    id: "seed-11",
    title: "Accessibility Audit Chrome Extension",
    description:
      "A browser extension that performs live WCAG accessibility audits and overlays hints on-page. One-click report export for sharing with dev teams.",
    category: "Other",
    difficulty: "Intermediate",
    tags: ["TypeScript", "Chrome APIs", "WCAG", "React"],
    roles: ["Frontend Dev", "A11y Specialist"],
    commitment: "6 hrs/week",
    contactLink: "https://github.com",
    imageUrl: "",
    createdAt: "2025-03-19",
  },
  {
    id: "seed-12",
    title: "iOS Pomodoro Focus App",
    description:
      "A native-feeling iOS productivity app with deep focus modes, session logging, Spotify integration, and weekly review screens. Swift UI + React Native.",
    category: "Mobile",
    difficulty: "Intermediate",
    tags: ["React Native", "Swift", "Spotify API", "AsyncStorage"],
    roles: ["Mobile Dev", "UI Designer", "Backend Dev"],
    commitment: "8 hrs/week",
    contactLink: "https://discord.gg",
    imageUrl: "",
    createdAt: "2025-03-20",
  },
];

// ─── Category Icon Map ────────────────────────────────────────────────────────

function CategoryIcon({ category }: { category: string }) {
  const icons: Record<string, string> = {
    Web:     "⬡",
    Mobile:  "◈",
    "AI/ML": "◎",
    Design:  "◇",
    DevOps:  "⬡",
    Other:   "○",
  };
  return <span className="mr-1.5 text-xs">{icons[category] ?? "○"}</span>;
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const diff = DIFFICULTY_STYLES[project.difficulty] ?? DIFFICULTY_STYLES.Beginner;
  const catStyle = CATEGORY_COLORS[project.category] ?? CATEGORY_COLORS.Other;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4), ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden
                 hover:border-[#B9314F]/30 hover:shadow-[0_8px_40px_rgba(185,49,79,0.09)] transition-all duration-300"
    >
      {/* Accent bar */}
      <span
        className="absolute top-0 left-0 w-0 h-[2px] bg-[#B9314F] group-hover:w-full transition-all duration-500 ease-out"
        aria-hidden
      />

      {/* Card header */}
      <div className="px-6 pt-6 pb-4 flex flex-col gap-3">
        {/* Category + Difficulty row */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border ${catStyle}`}
          >
            <CategoryIcon category={project.category} />
            {project.category}
          </span>

          <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${diff.label}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />
            {project.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[17px] font-bold text-gray-900 leading-snug group-hover:text-[#B9314F] transition-colors duration-200 line-clamp-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Tags */}
      {project.tags.length > 0 && (
        <div className="px-6 pb-3 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md bg-gray-50 text-gray-500 border border-gray-100 text-[11px] font-mono font-medium"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-0.5 rounded-md bg-gray-50 text-gray-400 border border-gray-100 text-[11px] font-mono">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Divider */}
      <div className="mx-6 border-t border-gray-50" />

      {/* Footer */}
      <div className="px-6 pt-3 pb-5 mt-auto flex items-end justify-between gap-3">
        {/* Roles */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
            Looking for
          </span>
          <div className="flex flex-wrap gap-1">
            {project.roles.slice(0, 3).map((role) => (
              <span
                key={role}
                className="px-2 py-0.5 rounded-full bg-[#B9314F]/6 text-[#B9314F] text-[11px] font-medium"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a
            href={`/projects/${project.id}/apply`}
            onClick={(e) => e.stopPropagation()}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-semibold
                     hover:bg-[#B9314F] transition-colors duration-200 group/btn"
        >
          Apply
          <svg
            className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 6h8M7 3l3 3-3 3" />
          </svg>
        </a>
      </div>

      {/* Commitment badge (bottom-left corner) */}
      {project.commitment && (
        <div className="absolute top-[5.5rem] right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-[10px] text-gray-400 font-medium">{project.commitment}</span>
        </div>
      )}
    </motion.article>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-28 text-center"
    >
      <div className="w-16 h-16 mb-6 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl">
        ◎
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No projects found</h3>
      <p className="text-sm text-gray-400 mb-6 max-w-xs">
        Try adjusting your search or filters to discover more collaborative projects.
      </p>
      <button
        onClick={onReset}
        className="px-5 py-2.5 rounded-xl bg-[#B9314F] text-white text-sm font-semibold hover:bg-[#a02a45] transition-colors"
      >
        Clear all filters
      </button>
    </motion.div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function ProjectsPage() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeDifficulty, setActiveDifficulty] = useState<string>("All");
  const [mounted, setMounted] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 80], [1, 0.95]);

  // Load seed + localStorage projects
  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem("collab_projects");
      const userProjects: Project[] = raw ? JSON.parse(raw) : [];
      setAllProjects([...SEED_PROJECTS, ...userProjects]);
    } catch {
      setAllProjects(SEED_PROJECTS);
    }
  }, []);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProjects.filter((p) => {
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q);
      const matchCategory = activeCategory === "All" || p.category === activeCategory;
      const matchDifficulty = activeDifficulty === "All" || p.difficulty === activeDifficulty;
      return matchSearch && matchCategory && matchDifficulty;
    });
  }, [allProjects, search, activeCategory, activeDifficulty]);

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setActiveDifficulty("All");
  };

  const hasActiveFilter =
    search !== "" || activeCategory !== "All" || activeDifficulty !== "All";

  // Count projects per category for filter badge
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allProjects.length };
    for (const p of allProjects) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, [allProjects]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero Header ── */}
      <motion.header
        ref={headerRef}
        style={{ opacity: headerOpacity }}
        className="relative border-b border-gray-100 bg-white"
      >
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)",
            backgroundSize: "28px 28px",
            opacity: 0.5,
          }}
          aria-hidden
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-xs text-gray-400 font-medium mb-6 uppercase tracking-widest"
          >
            <a href="/" className="hover:text-[#B9314F] transition-colors">
              Home
            </a>
            <span>/</span>
            <span className="text-gray-600">Projects</span>
          </motion.div>

          {/* Title row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-none"
              >
                Find your next
                <br />
                <span className="text-[#B9314F]">project.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="mt-4 text-base text-gray-500 max-w-md"
              >
                Browse{" "}
                <span className="text-gray-800 font-semibold">
                  {allProjects.length} collaborative projects
                </span>{" "}
                — filter by stack, difficulty, or role to find your perfect match.
              </motion.p>
            </div>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="relative w-full md:w-80"
            >
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, tags, stack…"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400
                           bg-white focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200
                             flex items-center justify-center text-gray-500 text-xs transition-colors"
                >
                  ✕
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* ── Sticky Filter Bar ── */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-[0_1px_0_0_#f3f4f6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Category filters */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mr-1 shrink-0">
                Category
              </span>
              {CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
                    ${
                      activeCategory === cat
                        ? "bg-[#B9314F] text-white shadow-sm"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100"
                    }`}
                >
                  {cat}
                  {cat !== "All" && categoryCounts[cat] != null && (
                    <span
                      className={`ml-1.5 text-[10px] font-bold tabular-nums ${
                        activeCategory === cat ? "text-white/70" : "text-gray-400"
                      }`}
                    >
                      {categoryCounts[cat]}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-5 bg-gray-200 mx-1 shrink-0" />

            {/* Difficulty filters */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mr-1 shrink-0">
                Level
              </span>
              {DIFFICULTIES.map((diff) => (
                <motion.button
                  key={diff}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveDifficulty(diff)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
                    ${
                      activeDifficulty === diff
                        ? "bg-gray-900 text-white shadow-sm"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100"
                    }`}
                >
                  {diff}
                </motion.button>
              ))}
            </div>

            {/* Reset */}
            <AnimatePresence>
              {hasActiveFilter && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={resetFilters}
                  className="sm:ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                             text-[#B9314F] hover:bg-[#B9314F]/8 border border-[#B9314F]/20 transition-colors"
                >
                  <span>✕</span> Clear
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Results area ── */}
      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Results header */}
        <div className="flex items-center justify-between mb-8">
          <motion.p
            key={filteredProjects.length}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-500"
          >
            {filteredProjects.length === 0 ? (
              "No results"
            ) : (
              <>
                <span className="font-semibold text-gray-900">{filteredProjects.length}</span>{" "}
                {filteredProjects.length === 1 ? "project" : "projects"} found
                {hasActiveFilter && (
                  <span className="text-gray-400"> — filtered from {allProjects.length} total</span>
                )}
              </>
            )}
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              filteredProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom spacer */}
        <div className="h-20" />
      </main>
    </div>
  );
}