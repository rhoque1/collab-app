"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams, useRouter } from "next/navigation";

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

type ApplicationMode = null | "traditional" | "contribution";
type SubmitState = "idle" | "submitting" | "success";

// ─── Seed data ────────────────────────────────────────────────────────────────

const SEED_PROJECTS: Project[] = [
  {
    id: "seed-1",
    title: "OpenSource Budget Tracker",
    description: "A privacy-first personal finance app with offline support, multi-currency handling, and chart-based insights.",
    category: "Web", difficulty: "Intermediate",
    tags: ["React", "IndexedDB", "Chart.js", "PWA"],
    roles: ["Frontend Dev", "UX Designer", "Backend Dev"],
    commitment: "10 hrs/week", contactLink: "https://github.com", imageUrl: "", createdAt: "2025-03-01",
  },
  {
    id: "seed-2",
    title: "AI Study Buddy",
    description: "An LLM-powered study companion that generates flashcards, quizzes, and summaries from uploaded PDFs.",
    category: "AI/ML", difficulty: "Advanced",
    tags: ["Python", "LangChain", "FastAPI", "React"],
    roles: ["ML Engineer", "Full-Stack Dev", "Prompt Engineer"],
    commitment: "15 hrs/week", contactLink: "https://discord.gg", imageUrl: "", createdAt: "2025-03-05",
  },
  {
    id: "seed-3",
    title: "Campus Events App",
    description: "A cross-platform mobile app that aggregates and surfaces campus events, club meetings, and workshops.",
    category: "Mobile", difficulty: "Intermediate",
    tags: ["React Native", "Expo", "Firebase", "Node.js"],
    roles: ["Mobile Dev", "Backend Dev", "UI Designer"],
    commitment: "8 hrs/week", contactLink: "https://notion.so", imageUrl: "", createdAt: "2025-03-08",
  },
  {
    id: "seed-4",
    title: "Developer Portfolio Builder",
    description: "A no-code portfolio generator for developers.",
    category: "Web", difficulty: "Beginner",
    tags: ["Next.js", "Tailwind", "Vercel", "TypeScript"],
    roles: ["Frontend Dev", "Designer"],
    commitment: "5 hrs/week", contactLink: "https://twitter.com", imageUrl: "", createdAt: "2025-03-10",
  },
  {
    id: "seed-5",
    title: "K8s Dashboard Redesign",
    description: "An open-source redesign of the Kubernetes dashboard with improved readability and dark mode.",
    category: "DevOps", difficulty: "Advanced",
    tags: ["React", "Kubernetes", "WebSockets", "Go"],
    roles: ["Frontend Dev", "DevOps Engineer", "Tech Writer"],
    commitment: "12 hrs/week", contactLink: "https://github.com", imageUrl: "", createdAt: "2025-03-12",
  },
  {
    id: "seed-6",
    title: "Design System for Startups",
    description: "A Figma + code design system kit aimed at early-stage startups.",
    category: "Design", difficulty: "Intermediate",
    tags: ["Figma", "Storybook", "React", "CSS Variables"],
    roles: ["UI Designer", "Frontend Dev", "Docs Writer"],
    commitment: "10 hrs/week", contactLink: "https://figma.com", imageUrl: "", createdAt: "2025-03-14",
  },
  {
    id: "seed-7",
    title: "Peer Code Review Platform",
    description: "A GitHub-integrated platform where students post code for async review.",
    category: "Web", difficulty: "Advanced",
    tags: ["Next.js", "PostgreSQL", "GitHub API", "Prisma"],
    roles: ["Full-Stack Dev", "Backend Dev", "Product Designer"],
    commitment: "15 hrs/week", contactLink: "https://discord.gg", imageUrl: "", createdAt: "2025-03-15",
  },
  {
    id: "seed-8",
    title: "Habit Tracker — Minimal & Local",
    description: "A beautifully minimal habit tracker that runs entirely in the browser.",
    category: "Web", difficulty: "Beginner",
    tags: ["Vanilla JS", "CSS", "LocalStorage", "Canvas"],
    roles: ["Frontend Dev", "UI Designer"],
    commitment: "4 hrs/week", contactLink: "https://twitter.com", imageUrl: "", createdAt: "2025-03-16",
  },
  {
    id: "seed-9",
    title: "Real-time Multiplayer Chess",
    description: "A fully-featured chess app with ELO ratings, spectator mode, game analysis, and tournaments.",
    category: "Web", difficulty: "Advanced",
    tags: ["React", "Node.js", "Socket.io", "Redis"],
    roles: ["Full-Stack Dev", "Game Logic Dev", "UI Designer"],
    commitment: "12 hrs/week", contactLink: "https://github.com", imageUrl: "", createdAt: "2025-03-17",
  },
  {
    id: "seed-10",
    title: "ML Model Deployment Toolkit",
    description: "A CLI + web dashboard to containerise, version, and deploy ML models to any cloud in under 5 minutes.",
    category: "AI/ML", difficulty: "Advanced",
    tags: ["Python", "Docker", "FastAPI", "React"],
    roles: ["ML Engineer", "DevOps Engineer", "Frontend Dev"],
    commitment: "15 hrs/week", contactLink: "https://notion.so", imageUrl: "", createdAt: "2025-03-18",
  },
  {
    id: "seed-11",
    title: "Accessibility Audit Chrome Extension",
    description: "A browser extension that performs live WCAG accessibility audits.",
    category: "Other", difficulty: "Intermediate",
    tags: ["TypeScript", "Chrome APIs", "WCAG", "React"],
    roles: ["Frontend Dev", "A11y Specialist"],
    commitment: "6 hrs/week", contactLink: "https://github.com", imageUrl: "", createdAt: "2025-03-19",
  },
  {
    id: "seed-12",
    title: "iOS Pomodoro Focus App",
    description: "A native-feeling iOS productivity app with deep focus modes and Spotify integration.",
    category: "Mobile", difficulty: "Intermediate",
    tags: ["React Native", "Swift", "Spotify API", "AsyncStorage"],
    roles: ["Mobile Dev", "UI Designer", "Backend Dev"],
    commitment: "8 hrs/week", contactLink: "https://discord.gg", imageUrl: "", createdAt: "2025-03-20",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const CATEGORY_COLORS: Record<string, string> = {
  Web:     "bg-sky-50 text-sky-700 border-sky-200",
  Mobile:  "bg-violet-50 text-violet-700 border-violet-200",
  "AI/ML": "bg-amber-50 text-amber-700 border-amber-200",
  Design:  "bg-pink-50 text-pink-700 border-pink-200",
  DevOps:  "bg-emerald-50 text-emerald-700 border-emerald-200",
  Other:   "bg-gray-50 text-gray-600 border-gray-200",
};

const DIFFICULTY_DOT: Record<string, string> = {
  Beginner: "bg-emerald-400",
  Intermediate: "bg-amber-400",
  Advanced: "bg-red-400",
};

// ─── Code Editor ──────────────────────────────────────────────────────────────

function CodeEditor({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  const lines = value.split("\n").length;
  const lineNums = Array.from({ length: Math.max(lines, 18) }, (_, i) => i + 1);

  return (
    <div className="relative flex rounded-xl overflow-hidden border border-gray-200 focus-within:border-[#B9314F] focus-within:ring-2 focus-within:ring-[#B9314F]/10 transition-all bg-[#0d1117]">
      <div className="select-none py-4 px-3 text-right font-mono text-xs leading-6 text-gray-600 bg-[#161b22] border-r border-[#30363d] min-w-[3rem]">
        {lineNums.map((n) => <div key={n}>{n}</div>)}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
        className="flex-1 resize-none py-4 px-4 font-mono text-xs leading-6 text-gray-200 bg-transparent focus:outline-none placeholder-gray-600 min-h-[300px]"
        style={{ tabSize: 2 }}
      />
    </div>
  );
}

// ─── File Drop Zone ───────────────────────────────────────────────────────────

function FileDropZone({ file, onFile, accept, label, hint }: { file: File | null; onFile: (f: File) => void; accept: string; label: string; hint: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFile(dropped);
  }, [onFile]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed p-6 flex flex-col items-center justify-center gap-2 transition-all duration-200
        ${dragging ? "border-[#B9314F] bg-[#B9314F]/4" : file ? "border-emerald-300 bg-emerald-50/50" : "border-gray-200 hover:border-gray-300 bg-gray-50/50"}`}
    >
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
      <AnimatePresence mode="wait">
        {file ? (
          <motion.div key="file" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 text-xl">✓</div>
            <p className="text-sm font-semibold text-emerald-700">{file.name}</p>
            <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} KB — click to replace</p>
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-lg text-gray-400 shadow-sm">↑</div>
            <p className="text-sm font-semibold text-gray-700">{label}</p>
            <p className="text-xs text-gray-400">{hint}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────

function SuccessScreen({ mode, project, onBack }: { mode: ApplicationMode; project: Project; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 py-20">
      <div className="relative mb-8">
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
          className="w-20 h-20 rounded-full bg-[#B9314F] flex items-center justify-center text-white text-3xl shadow-lg shadow-[#B9314F]/25"
        >✓</motion.div>
        {[0, 0.15, 0.3].map((delay, i) => (
          <motion.div key={i} initial={{ scale: 1, opacity: 0.4 }} animate={{ scale: 2.5, opacity: 0 }} transition={{ duration: 1.2, delay, repeat: Infinity, repeatDelay: 1 }} className="absolute inset-0 rounded-full bg-[#B9314F]/20" />
        ))}
      </div>
      <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="text-3xl font-black text-gray-900 mb-3">Application sent!</motion.h2>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="text-gray-500 max-w-sm mb-2">
        Your {mode === "traditional" ? "resume & cover letter" : "code contribution"} has been submitted to the <span className="font-semibold text-gray-800">{project.title}</span> team.
      </motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }} className="text-xs text-gray-400 mb-10">They'll review and reach out via your contact info.</motion.p>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }} className="flex gap-3">
        <button onClick={onBack} className="px-6 py-2.5 rounded-xl bg-[#B9314F] text-white text-sm font-semibold hover:bg-[#a02a45] transition-colors">Back to Projects</button>
        <a href="/" className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">Go Home</a>
      </motion.div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ApplyPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id ?? "";

  const [project, setProject] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<ApplicationMode>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  // Traditional form
  const [tName, setTName] = useState("");
  const [tEmail, setTEmail] = useState("");
  const [tRole, setTRole] = useState("");
  const [tLetter, setTLetter] = useState("");
  const [tResume, setTResume] = useState<File | null>(null);

  // Contribution form
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cFeature, setCFeature] = useState("");
  const [cDescription, setCDescription] = useState("");
  const [cCode, setCCode] = useState("");
  const [cFile, setCFile] = useState<File | null>(null);
  const [useFileUpload, setUseFileUpload] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem("collab_projects");
      const userProjects: Project[] = raw ? JSON.parse(raw) : [];
      const all = [...SEED_PROJECTS, ...userProjects];
      setProject(all.find((p) => p.id === id) ?? null);
    } catch {
      setProject(SEED_PROJECTS.find((p) => p.id === id) ?? null);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState("submitting");
    setTimeout(() => setSubmitState("success"), 1800);
  };

  const traditionalValid = tName.trim() && tEmail.trim() && tLetter.trim();
  const contributionValid = cName.trim() && cEmail.trim() && cDescription.trim() && (cCode.trim() || cFile);

  if (!mounted) return null;

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">◎</p>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Project not found</h2>
          <p className="text-sm text-gray-400 mb-6">This project may have been removed.</p>
          <a href="/projects" className="px-5 py-2.5 rounded-xl bg-[#B9314F] text-white text-sm font-semibold hover:bg-[#a02a45] transition-colors">Browse Projects</a>
        </div>
      </div>
    );
  }

  if (submitState === "success") {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto">
          <SuccessScreen mode={mode} project={project} onBack={() => router.push("/projects")} />
        </div>
      </div>
    );
  }

  const catStyle = CATEGORY_COLORS[project.category] ?? CATEGORY_COLORS.Other;
  const diffDot = DIFFICULTY_DOT[project.difficulty] ?? "bg-gray-400";

  return (
    <div className="min-h-screen bg-white">

      {/* ── Header ── */}
      <div className="border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 pt-10 pb-8">

          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-xs text-gray-400 font-medium mb-8 uppercase tracking-widest">
            <a href="/" className="hover:text-[#B9314F] transition-colors">Home</a>
            <span>/</span>
            <a href="/projects" className="hover:text-[#B9314F] transition-colors">Projects</a>
            <span>/</span>
            <span className="text-gray-600 truncate max-w-[160px]">{project.title}</span>
            <span>/</span>
            <span className="text-[#B9314F]">Apply</span>
          </motion.div>

          {/* Project summary card */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }}
            className="flex flex-col sm:flex-row sm:items-start gap-5 p-5 rounded-2xl bg-gray-50 border border-gray-100"
          >
            <div className="w-14 h-14 shrink-0 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center text-2xl font-black text-[#B9314F] select-none">
              {project.title[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${catStyle}`}>{project.category}</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                  <span className={`w-1.5 h-1.5 rounded-full ${diffDot}`} />{project.difficulty}
                </span>
                {project.commitment && <span className="text-xs text-gray-400">· {project.commitment}</span>}
              </div>
              <h1 className="text-lg font-bold text-gray-900 leading-snug mb-1">{project.title}</h1>
              <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[11px] font-mono text-gray-500">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">

          {/* ── Mode picker ── */}
          {mode === null && (
            <motion.div key="picker" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.3 }}>
              <h2 className="text-2xl font-black text-gray-900 mb-1">How do you want to apply?</h2>
              <p className="text-sm text-gray-500 mb-8">Pick the path that best showcases what you bring to the table.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Traditional */}
                <motion.button
                  whileHover={{ y: -2, boxShadow: "0 12px 40px rgba(185,49,79,0.12)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMode("traditional")}
                  className="group relative flex flex-col items-start gap-4 p-6 rounded-2xl bg-white border-2 border-gray-100 hover:border-[#B9314F]/40 text-left transition-all duration-200 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#B9314F]/0 to-[#B9314F]/0 group-hover:from-[#B9314F]/3 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
                  <div className="w-12 h-12 rounded-xl bg-[#B9314F]/8 group-hover:bg-[#B9314F]/12 flex items-center justify-center transition-colors">
                    <svg className="w-6 h-6 text-[#B9314F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1.5 group-hover:text-[#B9314F] transition-colors">Resume + Cover Letter</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Upload your resume and write a message directly to the team leader explaining why you're a great fit.</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#B9314F] text-xs font-semibold mt-auto">
                    Choose this path
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h8M7 3l3 3-3 3" /></svg>
                  </div>
                </motion.button>

                {/* Contribution */}
                <motion.button
                  whileHover={{ y: -2, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMode("contribution")}
                  className="group relative flex flex-col items-start gap-4 p-6 rounded-2xl bg-white border-2 border-gray-100 hover:border-gray-900/30 text-left transition-all duration-200 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/0 to-gray-900/0 group-hover:from-gray-900/2 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
                  <div className="w-12 h-12 rounded-xl bg-gray-100 group-hover:bg-gray-900/8 flex items-center justify-center transition-colors">
                    <svg className="w-6 h-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1.5 transition-colors">Code Contribution</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Show, don't tell. Submit a real modification, feature, or improvement to the project — let your work speak for itself.</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs font-semibold mt-auto group-hover:text-gray-900 transition-colors">
                    Choose this path
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h8M7 3l3 3-3 3" /></svg>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ── Traditional form ── */}
          {mode === "traditional" && (
            <motion.div key="traditional" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32 }}>
              <div className="flex items-center gap-3 mb-8">
                <button onClick={() => setMode(null)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors text-sm">←</button>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 leading-tight">Resume + Cover Letter</h2>
                  <p className="text-sm text-gray-500">Tell the team why you're the right collaborator.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name <span className="text-[#B9314F]">*</span></label>
                    <input type="text" value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Your full name"
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email <span className="text-[#B9314F]">*</span></label>
                    <input type="email" value={tEmail} onChange={(e) => setTEmail(e.target.value)} placeholder="you@example.com"
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Role you're applying for</label>
                  <div className="flex flex-wrap gap-2">
                    {project.roles.map((role) => (
                      <button key={role} type="button" onClick={() => setTRole(role === tRole ? "" : role)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${tRole === role ? "bg-[#B9314F] text-white border-[#B9314F]" : "bg-white text-gray-600 border-gray-200 hover:border-[#B9314F]/40 hover:text-[#B9314F]"}`}>
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Resume / CV</label>
                  <FileDropZone file={tResume} onFile={setTResume} accept=".pdf,.doc,.docx" label="Drop your resume here or click to browse" hint="PDF, DOC, DOCX — max 10 MB" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Message to Team Leader <span className="text-[#B9314F]">*</span></label>
                    <span className="text-[10px] text-gray-400 tabular-nums">{tLetter.length} chars</span>
                  </div>
                  <textarea value={tLetter} onChange={(e) => setTLetter(e.target.value)}
                    placeholder={`Hi! I'm excited about ${project.title} because...\n\nI bring experience in [relevant stack] and I'd love to help with [specific aspect].`}
                    rows={9}
                    className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 leading-relaxed resize-none focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                </div>

                <motion.button type="submit" disabled={!traditionalValid || submitState === "submitting"} whileTap={traditionalValid ? { scale: 0.98 } : undefined}
                  className={`flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${traditionalValid ? "bg-[#B9314F] text-white hover:bg-[#a02a45] shadow-md shadow-[#B9314F]/20" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  {submitState === "submitting" ? (
                    <><motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />Sending application…</>
                  ) : <>Send Application <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h12M9 3l5 5-5 5" /></svg></>}
                </motion.button>
              </form>
            </motion.div>
          )}

          {/* ── Contribution form ── */}
          {mode === "contribution" && (
            <motion.div key="contribution" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32 }}>
              <div className="flex items-center gap-3 mb-8">
                <button onClick={() => setMode(null)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors text-sm">←</button>
                <div>
                  <h2 className="text-2xl font-black text-gray-900 leading-tight">Code Contribution</h2>
                  <p className="text-sm text-gray-500">Your work is your application. Show them what you've built.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name <span className="text-[#B9314F]">*</span></label>
                    <input type="text" value={cName} onChange={(e) => setCName(e.target.value)} placeholder="Your full name"
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email <span className="text-[#B9314F]">*</span></label>
                    <input type="email" value={cEmail} onChange={(e) => setCEmail(e.target.value)} placeholder="you@example.com"
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Feature / Area you're modifying <span className="text-[#B9314F]">*</span></label>
                  <input type="text" value={cFeature} onChange={(e) => setCFeature(e.target.value)} placeholder={`e.g. "Auth flow", "Chart component", "API rate limiter"`}
                    className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">What did you build / change, and why? <span className="text-[#B9314F]">*</span></label>
                  <textarea value={cDescription} onChange={(e) => setCDescription(e.target.value)}
                    placeholder={`Describe the problem you solved or feature you added:\n\n• What was the existing issue or gap?\n• What approach did you take?\n• What does your contribution unlock?`}
                    rows={5}
                    className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 leading-relaxed resize-none focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Your contribution <span className="text-[#B9314F]">*</span>
                    <span className="ml-1 text-gray-400 normal-case font-normal">— paste code or upload a file</span>
                  </label>
                  <div className="flex rounded-lg bg-gray-100 p-1 w-fit gap-1">
                    {(["Paste Code", "Upload File"] as const).map((tab) => (
                      <button key={tab} type="button" onClick={() => { setUseFileUpload(tab === "Upload File"); if (tab === "Upload File") setCCode(""); else setCFile(null); }}
                        className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${(tab === "Upload File") === useFileUpload ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                        {tab}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {!useFileUpload ? (
                      <motion.div key="code" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <CodeEditor value={cCode} onChange={setCCode} placeholder={`// Paste your contribution here\n// e.g. a new component, a bug fix, a feature prototype\n\n`} />
                      </motion.div>
                    ) : (
                      <motion.div key="file" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <FileDropZone file={cFile} onFile={setCFile} accept=".ts,.tsx,.js,.jsx,.py,.go,.rs,.zip" label="Drop your file or archive here" hint=".ts .tsx .js .jsx .py .go .zip — max 20 MB" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">GitHub / PR link <span className="ml-1 text-gray-400 normal-case font-normal">— optional</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none">🔗</span>
                    <input type="url" placeholder="https://github.com/you/fork/pull/1"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#B9314F] focus:ring-2 focus:ring-[#B9314F]/10 transition-all" />
                  </div>
                </div>

                <motion.button type="submit" disabled={!contributionValid || submitState === "submitting"} whileTap={contributionValid ? { scale: 0.98 } : undefined}
                  className={`flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${contributionValid ? "bg-gray-900 text-white hover:bg-[#B9314F] shadow-md shadow-gray-900/10" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  {submitState === "submitting" ? (
                    <><motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />Submitting contribution…</>
                  ) : <>Submit Contribution <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h12M9 3l5 5-5 5" /></svg></>}
                </motion.button>
              </form>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}