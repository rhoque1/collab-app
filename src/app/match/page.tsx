"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Projects data ────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "EcoTrack Mobile App",
    description: "React Native app to help students track and reduce their carbon footprint on campus.",
    tags: ["React Native", "Firebase"],
    category: "Mobile",
    difficulty: "Intermediate",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop&q=80",
    roles: ["Mobile Developer", "UI Designer", "Firebase Engineer"],
    teamVibe: "Impact-driven",
    teamSize: "3–4 people",
  },
  {
    title: "OpenSource Study Buddy",
    description: "Collaborative platform for peer-to-peer tutoring with an AI matching algorithm.",
    tags: ["Next.js", "PostgreSQL"],
    category: "Web",
    difficulty: "Advanced",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=700&fit=crop&q=80",
    roles: ["Full-Stack Engineer", "Backend Developer", "ML Engineer", "Product Designer"],
    teamVibe: "Research-oriented",
    teamSize: "4–5 people",
  },
  {
    title: "AI Resume Tailor",
    description: "A tool that helps students optimize their resumes for specific job descriptions using LLMs.",
    tags: ["Python", "OpenAI"],
    category: "AI/ML",
    difficulty: "Intermediate",
    imageUrl: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=1200&h=700&fit=crop&q=80",
    roles: ["ML Engineer", "Python Developer", "Prompt Engineer", "Frontend Developer"],
    teamVibe: "Fast-moving",
    teamSize: "2–3 people",
  },
  {
    title: "Campus Event Map",
    description: "Interactive map for localized campus events. Great for first-time contributors.",
    tags: ["HTML", "Leaflet.js"],
    category: "Web",
    difficulty: "Beginner",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=700&fit=crop&q=80",
    roles: ["Frontend Developer", "UI Designer", "Data Contributor"],
    teamVibe: "Community-focused",
    teamSize: "2–3 people",
  },
  {
    title: "ML Notes Summarizer",
    description: "Browser extension that uses an on-device model to summarize lecture notes in real time.",
    tags: ["TensorFlow.js", "TypeScript"],
    category: "AI/ML",
    difficulty: "Advanced",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&h=700&fit=crop&q=80",
    roles: ["ML Engineer", "TypeScript Developer", "Browser Extension Dev", "Research Lead"],
    teamVibe: "Deep-tech",
    teamSize: "3–4 people",
  },
  {
    title: "Dorm Marketplace",
    description: "Peer-to-peer app for students to buy and sell textbooks and furniture within their campus.",
    tags: ["Expo", "Supabase"],
    category: "Mobile",
    difficulty: "Beginner",
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=700&fit=crop&q=80",
    roles: ["Mobile Developer", "Backend Developer", "UI Designer"],
    teamVibe: "Practical & ship-fast",
    teamSize: "2–3 people",
  },
];

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: "skills",
    title: "What are your strongest skills?",
    subtitle: "Pick all that apply.",
    type: "multi",
    options: [
      { label: "Frontend / UI", value: "frontend", icon: "🎨" },
      { label: "Backend / APIs", value: "backend", icon: "⚙️" },
      { label: "Mobile Dev", value: "mobile", icon: "📱" },
      { label: "ML / AI", value: "ml", icon: "🧠" },
      { label: "DevOps", value: "devops", icon: "🔧" },
      { label: "Design / UX", value: "design", icon: "✏️" },
      { label: "Data / Analytics", value: "data", icon: "📊" },
      { label: "Writing / Docs", value: "writing", icon: "📝" },
    ],
  },
  {
    id: "experience",
    title: "How would you describe your experience?",
    subtitle: "Be honest — we match on fit, not just skill.",
    type: "single",
    options: [
      { label: "Just getting started", value: "beginner", icon: "🌱", desc: "Under 1 year, learning as I go" },
      { label: "Getting comfortable", value: "intermediate", icon: "🔥", desc: "1–3 years, solid fundamentals" },
      { label: "Confident & capable", value: "advanced", icon: "⚡", desc: "3+ years, can lead on my area" },
    ],
  },
  {
    id: "availability",
    title: "How many hours per week can you commit?",
    subtitle: "Projects need consistent contribution.",
    type: "single",
    options: [
      { label: "Less than 5 hrs", value: "low", icon: "🕐", desc: "Light touch, async-friendly" },
      { label: "5–10 hrs", value: "medium", icon: "🕔", desc: "A few sessions per week" },
      { label: "10–20 hrs", value: "high", icon: "🕗", desc: "Committed, regular contributor" },
      { label: "20+ hrs", value: "full", icon: "🕙", desc: "All in, building hard" },
    ],
  },
  {
    id: "goals",
    title: "What's your main goal right now?",
    subtitle: "Pick the one that resonates most.",
    type: "single",
    options: [
      { label: "Learn new skills", value: "learn", icon: "📚", desc: "Grow through doing" },
      { label: "Build my portfolio", value: "portfolio", icon: "💼", desc: "Ship something I can show" },
      { label: "Meet collaborators", value: "network", icon: "🤝", desc: "Find my people" },
      { label: "Make real impact", value: "impact", icon: "🌍", desc: "Build something that matters" },
    ],
  },
  {
    id: "workstyle",
    title: "How do you like to work?",
    subtitle: "Your vibe matters as much as your skills.",
    type: "single",
    options: [
      { label: "Fast & scrappy", value: "fast", icon: "🚀", desc: "Ship first, iterate fast" },
      { label: "Structured & planned", value: "structured", icon: "📋", desc: "Specs, milestones, process" },
      { label: "Research-heavy", value: "research", icon: "🔬", desc: "Understand deeply before building" },
      { label: "Creative & exploratory", value: "creative", icon: "🎭", desc: "Follow curiosity, make something new" },
    ],
  },
];

// ─── Matching logic ───────────────────────────────────────────────────────────

type Answers = Record<string, string | string[]>;

function computeMatch(answers: Answers) {
  const skills = (answers.skills as string[]) || [];
  const experience = answers.experience as string;
  const availability = answers.availability as string;
  const goals = answers.goals as string;
  const workstyle = answers.workstyle as string;

  const scores = PROJECTS.map((project) => {
    let score = 0;
    if (skills.includes("mobile") && project.category === "Mobile") score += 3;
    if (skills.includes("ml") && project.category === "AI/ML") score += 3;
    if ((skills.includes("frontend") || skills.includes("backend")) && project.category === "Web") score += 3;
    if (skills.includes("design") && ["Mobile", "Web"].includes(project.category)) score += 1;
    if (skills.includes("ml") && project.tags.some((t) => ["Python", "TensorFlow.js", "OpenAI"].includes(t))) score += 2;
    if (skills.includes("frontend") && project.tags.some((t) => ["Next.js", "HTML", "TypeScript"].includes(t))) score += 2;
    if (skills.includes("mobile") && project.tags.some((t) => ["React Native", "Expo"].includes(t))) score += 2;
    if (experience === "beginner" && project.difficulty === "Beginner") score += 4;
    if (experience === "intermediate" && project.difficulty === "Intermediate") score += 4;
    if (experience === "advanced" && project.difficulty === "Advanced") score += 4;
    if (experience === "intermediate" && project.difficulty === "Beginner") score += 1;
    if (experience === "advanced" && project.difficulty === "Intermediate") score += 2;
    if (availability === "low" && project.difficulty === "Beginner") score += 2;
    if (availability === "full" && project.difficulty === "Advanced") score += 2;
    if (availability === "high" && project.difficulty !== "Beginner") score += 1;
    if (goals === "learn" && project.difficulty === "Advanced") score += 2;
    if (goals === "portfolio" && project.category !== "AI/ML") score += 1;
    if (goals === "impact" && ["EcoTrack Mobile App", "OpenSource Study Buddy", "Campus Event Map"].includes(project.title)) score += 2;
    if (goals === "network" && project.teamSize === "4–5 people") score += 1;
    if (workstyle === "fast" && project.teamVibe.includes("fast")) score += 2;
    if (workstyle === "research" && project.teamVibe.includes("Research")) score += 2;
    if (workstyle === "structured" && project.teamVibe.includes("focused")) score += 1;
    if (workstyle === "creative" && project.category === "Mobile") score += 1;
    return { project, score };
  });

  scores.sort((a, b) => b.score - a.score);
  const matched = scores[0].project;

  const roleMap: Record<string, string[]> = {
    frontend: ["Frontend Developer", "Full-Stack Engineer"],
    backend: ["Backend Developer", "Full-Stack Engineer"],
    mobile: ["Mobile Developer"],
    ml: ["ML Engineer", "Prompt Engineer", "Research Lead"],
    design: ["UI Designer", "Product Designer"],
    data: ["Data Contributor", "ML Engineer"],
    devops: ["Firebase Engineer", "Backend Developer"],
    writing: ["Data Contributor"],
  };

  let bestRole = matched.roles[0];
  for (const skill of skills) {
    const candidates = roleMap[skill] || [];
    const found = candidates.find((r) => matched.roles.includes(r));
    if (found) { bestRole = found; break; }
  }

  const teamTypeMap: Record<string, string> = {
    fast: "Fast-moving builder team",
    structured: "Organized product team",
    research: "Research & innovation team",
    creative: "Creative experimental team",
  };
  const teamType = teamTypeMap[workstyle] || "Collaborative builder team";

  return { project: matched, role: bestRole, teamType };
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: "#22c55e",
  Intermediate: "#f59e0b",
  Advanced: "#ef4444",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MatchPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<ReturnType<typeof computeMatch> | null>(null);
  const [direction, setDirection] = useState(1);

  const currentStep = STEPS[step];
  const totalSteps = STEPS.length;

  function select(value: string) {
    if (currentStep.type === "multi") {
      const current = (answers[currentStep.id] as string[]) || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setAnswers((a) => ({ ...a, [currentStep.id]: updated }));
    } else {
      setAnswers((a) => ({ ...a, [currentStep.id]: value }));
    }
  }

  function isSelected(value: string) {
    const val = answers[currentStep.id];
    if (Array.isArray(val)) return val.includes(value);
    return val === value;
  }

  function canAdvance() {
    const val = answers[currentStep.id];
    if (!val) return false;
    if (Array.isArray(val)) return val.length > 0;
    return true;
  }

  function next() {
    if (!canAdvance()) return;
    setDirection(1);
    if (step < totalSteps - 1) setStep((s) => s + 1);
    else setResult(computeMatch(answers));
  }

  function back() {
    setDirection(-1);
    if (step > 0) setStep((s) => s - 1);
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setResult(null);
  }

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <style>{`
        @keyframes gradientFlow {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .accent-gradient {
          background: linear-gradient(90deg, #B9314F, #ff6b8a, #c0392b);
          background-size: 200% 200%;
          animation: gradientFlow 3s ease infinite;
        }
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .shimmer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          animation: shimmer 2.2s ease-in-out infinite;
        }
      `}</style>

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors text-sm font-semibold group">
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 12H5M5 12l7-7M5 12l7 7" />
          </svg>
          Back to Collab
        </Link>
        {!result && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{step + 1} of {totalSteps}</span>
            <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full accent-gradient rounded-full"
                animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        )}
      </nav>

      {/* Body */}
      <div className={`flex-1 flex items-center justify-center px-4 py-16 ${result ? "items-start pt-12" : ""}`}>
        <div className={`w-full ${result ? "max-w-3xl" : "max-w-2xl"}`}>
          <AnimatePresence mode="wait" custom={direction}>

            {result ? (
              /* ── BIG REVEAL RESULT ── */
              <motion.div
                key="result"
                custom={1}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Header */}
                <motion.div
                  className="text-center mb-10"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B9314F]/10 mb-5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B9314F] opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B9314F]" />
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#B9314F]">Match Found</span>
                  </div>
                  <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-4">
                    We found<br />your team.
                  </h1>
                  <p className="text-slate-400 text-base max-w-sm mx-auto">
                    Based on your skills, goals, and work style — here's where you belong.
                  </p>
                </motion.div>

                {/* ── CARD ── */}
                <motion.div
                  className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80"
                  initial={{ opacity: 0, y: 32, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 240, damping: 28 }}
                >
                  {/* ── Tall image header with role overlaid ── */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={result.project.imageUrl}
                      alt={result.project.title}
                      className="w-full h-full object-cover scale-105"
                    />
                    {/* Dark gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

                    {/* Top badges */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/60 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                        {result.project.category}
                      </span>
                      <span
                        className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm"
                        style={{
                          backgroundColor: DIFFICULTY_COLORS[result.project.difficulty] + "30",
                          color: DIFFICULTY_COLORS[result.project.difficulty],
                          border: `1px solid ${DIFFICULTY_COLORS[result.project.difficulty]}60`,
                        }}
                      >
                        {result.project.difficulty}
                      </span>
                    </div>

                    {/* Bottom — project title */}
                    <div className="absolute bottom-5 left-6 right-6">
                      <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">Matched Project</p>
                      <h2 className="text-white text-3xl font-black tracking-tight leading-tight">
                        {result.project.title}
                      </h2>
                    </div>
                  </div>

                  {/* ── Your Role — hero stat ── */}
                  <div className="relative overflow-hidden accent-gradient shimmer px-8 py-6">
                    <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">Your Role on This Team</p>
                    <p className="text-white text-4xl font-black tracking-tight">{result.role}</p>
                  </div>

                  {/* ── Team Type + Size ── */}
                  <div className="grid grid-cols-2 divide-x divide-slate-100 bg-white border-b border-slate-100">
                    <div className="px-7 py-5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Team Type</p>
                      <p className="text-slate-900 font-bold text-xl leading-tight">{result.teamType}</p>
                    </div>
                    <div className="px-7 py-5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Team Size</p>
                      <p className="text-slate-900 font-bold text-xl leading-tight">{result.project.teamSize}</p>
                    </div>
                  </div>

                  {/* ── Description + tags ── */}
                  <div className="bg-white px-7 py-6">
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{result.project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {result.project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ── CTAs ── */}
                  <div className="bg-slate-50 border-t border-slate-100 px-7 py-5 flex flex-col sm:flex-row gap-3">
                    <Link href="/#explore" className="flex-1">
                      <button className="relative overflow-hidden w-full accent-gradient shimmer text-white font-black py-4 px-6 rounded-2xl hover:opacity-90 transition-opacity text-sm tracking-wide">
                        View Project →
                      </button>
                    </Link>
                    <button
                      onClick={restart}
                      className="flex-1 border-2 border-slate-200 text-slate-500 font-bold py-4 px-6 rounded-2xl hover:border-slate-400 hover:text-slate-800 transition-colors text-sm"
                    >
                      Retake Assessment
                    </button>
                  </div>
                </motion.div>
              </motion.div>

            ) : (
              /* ── QUESTION STEP ── */
              <motion.div
                key={step}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                    {currentStep.title}
                  </h2>
                  <p className="text-slate-400 text-sm">{currentStep.subtitle}</p>
                </div>

                <div className={`grid gap-3 ${currentStep.type === "multi" ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 md:grid-cols-2"}`}>
                  {currentStep.options.map((opt) => {
                    const selected = isSelected(opt.value);
                    return (
                      <motion.button
                        key={opt.value}
                        onClick={() => select(opt.value)}
                        whileTap={{ scale: 0.97 }}
                        className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                          selected
                            ? "border-[#B9314F] bg-[#B9314F]/5"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="text-2xl mb-2">{opt.icon}</div>
                        <div className="font-bold text-slate-900 text-sm">{opt.label}</div>
                        {"desc" in opt && (
                          <div className="text-slate-400 text-xs mt-0.5">{(opt as { desc: string }).desc}</div>
                        )}
                        {selected && (
                          <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-[#B9314F] flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={back}
                    className={`flex items-center gap-2 text-slate-400 hover:text-slate-700 transition-colors text-sm font-semibold ${step === 0 ? "invisible" : ""}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 12H5M5 12l7-7M5 12l7 7" />
                    </svg>
                    Back
                  </button>
                  <motion.button
                    onClick={next}
                    disabled={!canAdvance()}
                    whileTap={{ scale: 0.97 }}
                    className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                      canAdvance()
                        ? "accent-gradient text-white hover:opacity-90"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {step === totalSteps - 1 ? "Find My Match →" : "Continue →"}
                  </motion.button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}