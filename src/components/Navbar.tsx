"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectDraft {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string[];
  roles: string[];
  commitment: string;
  contactLink: string;
}

const EMPTY: ProjectDraft = {
  title: "",
  description: "",
  category: "Web",
  difficulty: "Beginner",
  tags: [],
  roles: [],
  commitment: "",
  contactLink: "",
};

const CATEGORIES = ["Web", "Mobile", "AI/ML", "Design", "DevOps", "Other"];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const COMMITMENTS = ["< 5 hrs/week", "5–10 hrs/week", "10–20 hrs/week", "20+ hrs/week"];

const SUGGESTED_TAGS = ["React", "Next.js", "TypeScript", "Python", "Node.js", "Firebase", "Supabase", "TensorFlow", "React Native", "Expo", "PostgreSQL", "OpenAI", "Tailwind", "GraphQL", "Docker"];
const SUGGESTED_ROLES = ["Frontend Developer", "Backend Developer", "Full-Stack Engineer", "Mobile Developer", "ML Engineer", "UI Designer", "Product Designer", "DevOps Engineer", "Data Analyst", "Prompt Engineer"];

// ─── Step config ──────────────────────────────────────────────────────────────

const STEPS = [
  { id: "basics",     label: "Basics",     title: "What are you building?",     subtitle: "Give your project a name and describe the mission." },
  { id: "stack",      label: "Stack",      title: "What's the tech stack?",     subtitle: "Add the technologies your project uses." },
  { id: "team",       label: "Team",       title: "Who do you need?",           subtitle: "Define the roles you're looking to fill." },
  { id: "commitment", label: "Commitment", title: "How much time is involved?", subtitle: "Set expectations for contributors." },
  { id: "contact",    label: "Contact",    title: "How should people apply?",   subtitle: "Add a link where interested builders can reach you." },
];

// ─── TagInput ─────────────────────────────────────────────────────────────────

function TagInput({
  items,
  suggestions,
  placeholder,
  onChange,
}: {
  items: string[];
  suggestions: string[];
  placeholder: string;
  onChange: (items: string[]) => void;
}) {
  const [input, setInput] = useState("");

  function add(val: string) {
    const trimmed = val.trim();
    if (trimmed && !items.includes(trimmed)) onChange([...items, trimmed]);
    setInput("");
  }

  function remove(val: string) {
    onChange(items.filter((i) => i !== val));
  }

  const filtered = suggestions.filter(
    (s) => s.toLowerCase().includes(input.toLowerCase()) && !items.includes(s)
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 min-h-[36px]">
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B9314F]/10 text-[#B9314F] text-xs font-bold border border-[#B9314F]/20"
          >
            {item}
            <button onClick={() => remove(item)} className="hover:opacity-60 transition-opacity">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && input.trim()) { e.preventDefault(); add(input); } }}
          placeholder={placeholder}
          className="flex-1 p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 focus:bg-white transition-all text-slate-900 text-sm"
        />
        <button
          onClick={() => add(input)}
          disabled={!input.trim()}
          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-500 font-bold text-sm hover:bg-slate-200 disabled:opacity-40 transition-colors"
        >
          Add
        </button>
      </div>
      {input && filtered.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {filtered.slice(0, 6).map((s) => (
            <button
              key={s}
              onClick={() => add(s)}
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 hover:border-[#B9314F]/40 hover:bg-[#B9314F]/5 transition-colors"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
      {items.length === 0 && input === "" && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.slice(0, 8).map((s) => (
            <button
              key={s}
              onClick={() => add(s)}
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold border border-slate-200 hover:border-[#B9314F]/40 hover:bg-[#B9314F]/5 transition-colors"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<ProjectDraft>(EMPTY);
  const [direction, setDirection] = useState(1);
  const [searchFocused, setSearchFocused] = useState(false);

  

  const totalSteps = STEPS.length;

  function update<K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function canAdvance() {
    if (step === 0) return draft.title.trim().length > 0 && draft.description.trim().length > 0;
    if (step === 1) return draft.tags.length > 0;
    if (step === 2) return draft.roles.length > 0;
    if (step === 3) return draft.commitment !== "";
    return true;
  }

  function next() {
    if (!canAdvance()) return;
    setDirection(1);
    if (step < totalSteps - 1) setStep((s) => s + 1);
    else submit();
  }

  function back() {
    setDirection(-1);
    if (step > 0) setStep((s) => s - 1);
  }

  function submit() {
    const project = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      imageUrl: `https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&q=80`,
    };
    try {
      const existing = JSON.parse(localStorage.getItem("collab_projects") || "[]");
      localStorage.setItem("collab_projects", JSON.stringify([project, ...existing]));
    } catch {}
    setOpen(false);
    setStep(0);
    setDraft(EMPTY);
  }

  function closePanel() {
    setOpen(false);
    setTimeout(() => { setStep(0); setDraft(EMPTY); }, 400);
  }

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  return (
    <>
      {/* LOGO */}
      <div
        className="fixed top-7 left-7 z-[110] flex items-center gap-2.5 group cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform"
          style={{ background: "#B9314F" }}
        >
          <span className="text-white font-black text-base">C</span>
        </div>
        <span className="text-base font-black text-slate-900 tracking-tight">Collab.</span>
      </div>

      {/* NAV BAR */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 max-w-xl w-[88%] h-14 bg-white/90 backdrop-blur-xl border border-slate-200/80 z-[100] flex items-center gap-2 px-2 rounded-2xl shadow-[0_2px_24px_0_rgba(0,0,0,0.07)] transition-all">

        {/* Search */}
        <motion.div
          className="flex-1 relative flex items-center"
          animate={{ opacity: 1 }}
        >
          {/* Search icon */}
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              className="w-3.5 h-3.5 transition-colors duration-200"
              style={{ color: searchFocused ? "#B9314F" : "#94a3b8" }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <input
            type="text"
            placeholder="Search projects..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full h-10 bg-slate-50/80 border border-transparent pl-9 pr-12 rounded-xl text-[13px] font-medium text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:bg-white focus:border-slate-200 focus:shadow-[0_0_0_3px_rgba(185,49,79,0.08)]"
          />

          {/* Keyboard shortcut hint */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 pointer-events-none">
            <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[10px] font-semibold text-slate-400 leading-none">
              ⌘K
            </kbd>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-px h-5 bg-slate-200 shrink-0" />

        {/* Post Project button */}
        <button
          onClick={() => setOpen(true)}
          className="group relative flex items-center gap-2 px-4 h-10 rounded-xl text-white text-xs font-bold tracking-wide shrink-0 overflow-hidden transition-all duration-200 active:scale-[0.97]"
          style={{
            background: "linear-gradient(135deg, #B9314F 0%, #c0392b 50%, #922b3e 100%)",
            boxShadow: "0 1px 8px rgba(185,49,79,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
          }}
        >
          {/* Shine sweep on hover */}
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)",
            }}
          />

          {/* Plus icon */}
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>

          <span>Post Project</span>
        </button>
      </nav>

      {/* ── SLIDE-IN PANEL ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[200] bg-slate-900/30 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closePanel}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              className="fixed right-0 top-0 bottom-0 z-[210] w-full max-w-md bg-white shadow-2xl flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-7 pt-8 pb-5 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">Post a Project</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Find your dream team in minutes</p>
                </div>
                <button onClick={closePanel} className="text-slate-400 hover:text-slate-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Step indicators */}
              <div className="flex items-center gap-1.5 px-7 py-4">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-1.5">
                    <div className={`h-1.5 rounded-full transition-all duration-300 ${
                      i < step ? "bg-[#B9314F] w-6" :
                      i === step ? "bg-[#B9314F] w-8" :
                      "bg-slate-200 w-4"
                    }`} />
                  </div>
                ))}
                <span className="ml-auto text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {step + 1} / {totalSteps}
                </span>
              </div>

              {/* Step content */}
              <div className="flex-1 overflow-y-auto px-7 py-2">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="mb-6">
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-1">
                        {STEPS[step].title}
                      </h3>
                      <p className="text-slate-400 text-sm">{STEPS[step].subtitle}</p>
                    </div>

                    {/* ── Step 0: Basics ── */}
                    {step === 0 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Project Title *</label>
                          <input
                            value={draft.title}
                            onChange={(e) => update("title", e.target.value)}
                            placeholder="e.g. AI-Powered Portfolio Creator"
                            className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 focus:bg-white transition-all text-slate-900 text-sm"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Category</label>
                            <select
                              value={draft.category}
                              onChange={(e) => update("category", e.target.value)}
                              className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 text-slate-900 text-sm"
                            >
                              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Difficulty</label>
                            <select
                              value={draft.difficulty}
                              onChange={(e) => update("difficulty", e.target.value)}
                              className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 text-slate-900 text-sm"
                            >
                              {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Description *</label>
                          <textarea
                            value={draft.description}
                            onChange={(e) => update("description", e.target.value)}
                            placeholder="Describe the mission, the problem you're solving, and the vision..."
                            className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 h-32 resize-none text-slate-900 text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {/* ── Step 1: Tech Stack ── */}
                    {step === 1 && (
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Tech Stack / Tags *</label>
                        <TagInput
                          items={draft.tags}
                          suggestions={SUGGESTED_TAGS}
                          placeholder="Type a tech and press Enter..."
                          onChange={(tags) => update("tags", tags)}
                        />
                      </div>
                    )}

                    {/* ── Step 2: Roles ── */}
                    {step === 2 && (
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Roles Needed *</label>
                        <TagInput
                          items={draft.roles}
                          suggestions={SUGGESTED_ROLES}
                          placeholder="Type a role and press Enter..."
                          onChange={(roles) => update("roles", roles)}
                        />
                      </div>
                    )}

                    {/* ── Step 3: Commitment ── */}
                    {step === 3 && (
                      <div className="space-y-3">
                        {COMMITMENTS.map((c) => (
                          <button
                            key={c}
                            onClick={() => update("commitment", c)}
                            className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                              draft.commitment === c
                                ? "border-[#B9314F] bg-[#B9314F]/5"
                                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            <span className="font-bold text-slate-900 text-sm">{c}</span>
                            {draft.commitment === c && (
                              <span className="ml-2 text-[#B9314F]">✓</span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* ── Step 4: Contact ── */}
                    {step === 4 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                            Contact / Apply Link
                          </label>
                          <input
                            value={draft.contactLink}
                            onChange={(e) => update("contactLink", e.target.value)}
                            placeholder="https://discord.gg/... or mailto:you@email.com"
                            className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 focus:bg-white transition-all text-slate-900 text-sm"
                          />
                          <p className="text-slate-400 text-xs mt-2">Discord, email, Notion, Google Form — anything works.</p>
                        </div>

                        {/* Summary preview */}
                        <div className="mt-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Summary</p>
                          <p className="font-black text-slate-900 text-lg leading-tight">{draft.title}</p>
                          <div className="flex gap-2 flex-wrap">
                            <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">{draft.category}</span>
                            <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">{draft.difficulty}</span>
                            <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">{draft.commitment}</span>
                          </div>
                          <div className="flex gap-1.5 flex-wrap">
                            {draft.tags.slice(0, 4).map((t) => (
                              <span key={t} className="px-2.5 py-1 rounded-full bg-[#B9314F]/10 text-[#B9314F] text-xs font-bold">{t}</span>
                            ))}
                          </div>
                          <div className="flex gap-1.5 flex-wrap">
                            {draft.roles.slice(0, 3).map((r) => (
                              <span key={r} className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 text-xs font-semibold">{r}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Panel footer */}
              <div className="px-7 py-6 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  onClick={back}
                  className={`flex items-center gap-1.5 text-slate-400 hover:text-slate-700 transition-colors text-sm font-semibold ${step === 0 ? "invisible" : ""}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 12H5M5 12l7-7M5 12l7 7" />
                  </svg>
                  Back
                </button>
                <button
                  onClick={next}
                  disabled={!canAdvance()}
                  className={`flex-1 py-3.5 rounded-2xl font-black text-sm tracking-wide transition-all ${
                    canAdvance()
                      ? "text-white hover:opacity-90 active:scale-[0.98]"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  }`}
                  style={canAdvance() ? { background: "linear-gradient(90deg,#B9314F,#ff6b8a,#c0392b)", backgroundSize: "200%" } : {}}
                >
                  {step === totalSteps - 1 ? "Launch Project →" : "Continue →"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}