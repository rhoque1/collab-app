"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const PROJECT = {
  id: "ecotrack",
  title: "EcoTrack Mobile App",
  description: "React Native app to help students track and reduce their carbon footprint on campus.",
  category: "Mobile",
  difficulty: "Intermediate",
  tags: ["React Native", "Firebase"],
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop&q=80",
  startDate: "Jan 12, 2025",
  teamSize: 4,
};

const CONTRIBUTORS = [
  {
    id: "1",
    name: "Aria Patel",
    role: "Mobile Developer",
    avatar: "AP",
    color: "#B9314F",
    joinedDate: "Jan 12, 2025",
    isLeader: true,
    stats: {
      commits: 47,
      tasksCompleted: 23,
      hoursLogged: 84,
      commentsLeft: 31,
    },
    activity: [
      { type: "commit", message: "Refactored carbon tracker core logic", time: "2h ago", files: 3 },
      { type: "task", message: "Completed: Push notification system", time: "5h ago" },
      { type: "comment", message: "Left feedback on dashboard UI PR", time: "Yesterday" },
      { type: "commit", message: "Fixed Firebase auth token refresh bug", time: "2 days ago", files: 1 },
      { type: "task", message: "Completed: Firebase integration setup", time: "3 days ago" },
      { type: "hours", message: "Logged 6 hours — sprint planning + dev", time: "4 days ago" },
    ],
  },
  {
    id: "2",
    name: "Marcus Lee",
    role: "UI Designer",
    avatar: "ML",
    color: "#7c3aed",
    joinedDate: "Jan 14, 2025",
    isLeader: false,
    stats: {
      commits: 18,
      tasksCompleted: 15,
      hoursLogged: 52,
      commentsLeft: 44,
    },
    activity: [
      { type: "commit", message: "Updated onboarding screen animations", time: "3h ago", files: 5 },
      { type: "comment", message: "Suggested color palette changes for dark mode", time: "1 day ago" },
      { type: "task", message: "Completed: Figma design system handoff", time: "2 days ago" },
      { type: "commit", message: "Added micro-interactions to tab bar", time: "3 days ago", files: 2 },
      { type: "hours", message: "Logged 4 hours — component design", time: "4 days ago" },
    ],
  },
  {
    id: "3",
    name: "Zoe Chen",
    role: "Firebase Engineer",
    avatar: "ZC",
    color: "#059669",
    joinedDate: "Jan 18, 2025",
    isLeader: false,
    stats: {
      commits: 29,
      tasksCompleted: 19,
      hoursLogged: 61,
      commentsLeft: 17,
    },
    activity: [
      { type: "commit", message: "Set up Firestore rules & indexes", time: "1h ago", files: 4 },
      { type: "task", message: "Completed: Real-time data sync pipeline", time: "1 day ago" },
      { type: "hours", message: "Logged 7 hours — database architecture", time: "2 days ago" },
      { type: "comment", message: "Reviewed auth flow PR with suggestions", time: "3 days ago" },
      { type: "commit", message: "Optimized query batching for feed", time: "4 days ago", files: 2 },
    ],
  },
  {
    id: "4",
    name: "Devon Park",
    role: "Mobile Developer",
    avatar: "DP",
    color: "#d97706",
    joinedDate: "Feb 2, 2025",
    isLeader: false,
    stats: {
      commits: 12,
      tasksCompleted: 8,
      hoursLogged: 28,
      commentsLeft: 9,
    },
    activity: [
      { type: "commit", message: "Built carbon footprint calculator screen", time: "6h ago", files: 6 },
      { type: "task", message: "Completed: Map integration prototype", time: "3 days ago" },
      { type: "hours", message: "Logged 3 hours — feature scoping", time: "5 days ago" },
      { type: "comment", message: "Asked clarifying question on API spec", time: "6 days ago" },
    ],
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type ActivityType = "commit" | "task" | "comment" | "hours";

const ACTIVITY_META: Record<ActivityType, { icon: string; color: string; label: string }> = {
  commit: { icon: "⌥", color: "#6366f1", label: "Commit" },
  task:   { icon: "✓", color: "#059669", label: "Task" },
  comment:{ icon: "💬", color: "#f59e0b", label: "Comment" },
  hours:  { icon: "⏱", color: "#B9314F", label: "Hours" },
};

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, icon, accent }: { label: string; value: number | string; icon: string; accent: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col gap-1">
      <span className="text-lg">{icon}</span>
      <span className="text-2xl font-black text-slate-900">{value}</span>
      <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: accent }}>{label}</span>
    </div>
  );
}

// ─── Trust Score ──────────────────────────────────────────────────────────────

function trustScore(stats: typeof CONTRIBUTORS[0]["stats"], joinedDate: string) {
  const days = Math.floor((Date.now() - new Date(joinedDate).getTime()) / 86400000);
  const raw = (stats.commits * 3) + (stats.tasksCompleted * 4) + (stats.hoursLogged * 1.5) + (stats.commentsLeft * 2);
  const normalized = Math.min(100, Math.round((raw / (days * 2)) * 10));
  return Math.max(42, normalized);
}

function TrustBar({ score, color }: { score: number; color: string }) {
  const label = score >= 85 ? "Highly Trusted" : score >= 65 ? "Solid Contributor" : score >= 45 ? "Getting Started" : "New Member";
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Trust Score</span>
        <span className="text-xs font-black" style={{ color }}>{label}</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>
      <span className="text-[10px] text-slate-400 font-semibold">{score}/100</span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProjectDashboard() {
  const [selectedId, setSelectedId] = useState(CONTRIBUTORS[0].id);
  const selected = CONTRIBUTORS.find((c) => c.id === selectedId)!;
  const score = trustScore(selected.stats, selected.joinedDate);

  // Team-wide totals
  const totals = {
    commits: CONTRIBUTORS.reduce((s, c) => s + c.stats.commits, 0),
    tasks: CONTRIBUTORS.reduce((s, c) => s + c.stats.tasksCompleted, 0),
    hours: CONTRIBUTORS.reduce((s, c) => s + c.stats.hoursLogged, 0),
    comments: CONTRIBUTORS.reduce((s, c) => s + c.stats.commentsLeft, 0),
  };

  return (
    <main className="min-h-screen bg-[#f8f8f8] text-slate-900">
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
      `}</style>

      {/* ── Top nav ── */}
      <nav className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors text-sm font-semibold group">
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 12H5M5 12l7-7M5 12l7 7" />
          </svg>
          Back to Collab
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Team Dashboard</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="text-[10px] font-black uppercase tracking-widest text-[#B9314F]">{PROJECT.title}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest text-green-600">Active</span>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">

        {/* ── Project hero ── */}
        <motion.div
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src={PROJECT.imageUrl} alt={PROJECT.title} className="w-full h-52 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/50 bg-white/10 px-3 py-1 rounded-full">{PROJECT.category}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">{PROJECT.difficulty}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">{PROJECT.title}</h1>
              <p className="text-white/60 text-sm max-w-lg">{PROJECT.description}</p>
              <div className="flex gap-2 mt-3">
                {PROJECT.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 text-white/70 text-xs font-semibold border border-white/10">{t}</span>
                ))}
              </div>
            </div>
          </div>
          {/* Team-wide stats row */}
          <div className="absolute bottom-0 right-0 flex divide-x divide-white/10">
            {[
              { label: "Commits", value: totals.commits, icon: "⌥" },
              { label: "Tasks Done", value: totals.tasks, icon: "✓" },
              { label: "Hrs Logged", value: totals.hours, icon: "⏱" },
            ].map((s) => (
              <div key={s.label} className="px-6 py-3 bg-slate-950/60 backdrop-blur-sm text-center">
                <p className="text-xl font-black text-white">{s.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Left: Contributor list ── */}
          <div className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Team Members</p>
            {CONTRIBUTORS.map((c, i) => {
              const s = trustScore(c.stats, c.joinedDate);
              const isSelected = c.id === selectedId;
              return (
                <motion.button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? "border-[#B9314F] bg-white shadow-md shadow-[#B9314F]/10"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0"
                      style={{ backgroundColor: c.color }}
                    >
                      {c.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-slate-900 text-sm truncate">{c.name}</span>
                        {c.isLeader && (
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#B9314F] bg-[#B9314F]/10 px-1.5 py-0.5 rounded-full shrink-0">Lead</span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{c.role}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-black" style={{ color: c.color }}>{s}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Trust</p>
                    </div>
                  </div>
                  {/* Mini trust bar */}
                  <div className="mt-3 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: c.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${s}%` }}
                      transition={{ duration: 0.7, delay: i * 0.07 + 0.2 }}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* ── Right: Selected contributor detail ── */}
          <div className="lg:col-span-2 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                {/* Contributor header */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg"
                        style={{ backgroundColor: selected.color }}
                      >
                        {selected.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-black text-slate-900">{selected.name}</h2>
                          {selected.isLeader && (
                            <span className="text-[9px] font-black uppercase tracking-widest text-[#B9314F] bg-[#B9314F]/10 px-2 py-1 rounded-full">Team Lead</span>
                          )}
                        </div>
                        <p className="text-slate-400 text-sm font-medium">{selected.role}</p>
                        <p className="text-slate-400 text-xs mt-0.5">Joined {selected.joinedDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Trust bar */}
                  <TrustBar score={score} color={selected.color} />
                </div>

                {/* Stat grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <StatCard label="Commits" value={selected.stats.commits} icon="⌥" accent="#6366f1" />
                  <StatCard label="Tasks Done" value={selected.stats.tasksCompleted} icon="✓" accent="#059669" />
                  <StatCard label="Hrs Logged" value={selected.stats.hoursLogged} icon="⏱" accent="#B9314F" />
                  <StatCard label="Comments" value={selected.stats.commentsLeft} icon="💬" accent="#f59e0b" />
                </div>

                {/* Activity feed */}
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-5">Recent Activity</p>
                  <div className="space-y-0">
                    {selected.activity.map((a, i) => {
                      const meta = ACTIVITY_META[a.type as ActivityType];
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="flex gap-4 group"
                        >
                          {/* Timeline line */}
                          <div className="flex flex-col items-center">
                            <div
                              className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 mt-0.5"
                              style={{ backgroundColor: meta.color + "18", color: meta.color }}
                            >
                              {meta.icon}
                            </div>
                            {i < selected.activity.length - 1 && (
                              <div className="w-px flex-1 bg-slate-100 my-1" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="pb-5 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span
                                  className="text-[9px] font-black uppercase tracking-widest mr-2"
                                  style={{ color: meta.color }}
                                >
                                  {meta.label}
                                </span>
                                <span className="text-slate-900 text-sm font-semibold">{a.message}</span>
                                {"files" in a && (
                                  <span className="ml-2 text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                                    {a.files} file{a.files !== 1 ? "s" : ""}
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-400 font-medium shrink-0">{a.time}</span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}