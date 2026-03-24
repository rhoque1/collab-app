"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/ui/flow-field-background";
import { Typewriter } from "@/components/ui/typewriter";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import InteractiveProductCard from "@/components/ui/interactive-product-card";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "EcoTrack Mobile App",
    description: "React Native app to help students track and reduce their carbon footprint on campus.",
    tags: ["React Native", "Firebase"],
    category: "Mobile",
    difficulty: "Intermediate",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "OpenSource Study Buddy",
    description: "Collaborative platform for peer-to-peer tutoring with an AI matching algorithm.",
    tags: ["Next.js", "PostgreSQL"],
    category: "Web",
    difficulty: "Advanced",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "AI Resume Tailor",
    description: "A tool that helps students optimize their resumes for specific job descriptions using LLMs.",
    tags: ["Python", "OpenAI"],
    category: "AI/ML",
    difficulty: "Intermediate",
    imageUrl: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Campus Event Map",
    description: "Interactive map for localized campus events. Great for first-time contributors.",
    tags: ["HTML", "Leaflet.js"],
    category: "Web",
    difficulty: "Beginner",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "ML Notes Summarizer",
    description: "Browser extension that uses an on-device model to summarize lecture notes in real time.",
    tags: ["TensorFlow.js", "TypeScript"],
    category: "AI/ML",
    difficulty: "Advanced",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop&q=80",
  },
  {
    title: "Dorm Marketplace",
    description: "Peer-to-peer app for students to buy and sell textbooks and furniture within their campus.",
    tags: ["Expo", "Supabase"],
    category: "Mobile",
    difficulty: "Beginner",
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&q=80",
  },
];

const DIFFICULTY_PRICE: Record<string, number> = {
  Beginner: 29.99,
  Intermediate: 59.99,
  Advanced: 99.99,
};

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: "#22c55e",
  Intermediate: "#f59e0b",
  Advanced: "#ef4444",
};

function projectToProduct(p: typeof PROJECTS[0]) {
  return {
    imageUrl: p.imageUrl,
    altText: p.title,
    title: p.title,
    category: `${p.category} · ${p.tags.join(", ")}`,
    rating: p.difficulty === "Beginner" ? 3 : p.difficulty === "Intermediate" ? 4 : 5,
    reviewCount: 20 + p.title.length * 3,
    price: DIFFICULTY_PRICE[p.difficulty] ?? 49.99,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(12px)",
        transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {children}
    </div>
  );
}

function useLiveCount(base: number) {
  const [count, setCount] = useState(base);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return Math.max(base - 10, count);
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [bgReady, setBgReady] = useState(false);
  const [activeHeading, setActiveHeading] = useState<1 | 2>(1);
  const liveCount = useLiveCount(142);

  useEffect(() => {
    const t = setTimeout(() => setBgReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setActiveHeading((h) => (h === 1 ? 2 : 1)), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setSelectedIndex(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80", alt: "EcoTrack Mobile App" },
    { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80", alt: "OpenSource Study Buddy" },
    { src: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&h=600&fit=crop&q=80", alt: "AI Resume Tailor" },
    { src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80", alt: "Campus Event Map" },
    { src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop&q=80", alt: "ML Notes Summarizer" },
    { src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&q=80", alt: "Dorm Marketplace" },
  ];

  const selectedProject = selectedIndex !== null ? PROJECTS[selectedIndex] : null;

  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-red-100">
      <style>{`
        @keyframes gradientFlow {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .heading-gradient {
          background: linear-gradient(90deg, #B9314F, #ff6b8a, #ff3366, #c0392b, #ff6b8a);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientFlow 3s ease infinite;
          transition: filter 1.2s cubic-bezier(0.4,0,0.2,1), opacity 1.2s cubic-bezier(0.4,0,0.2,1);
        }
        .heading-gradient.dimmed { filter: grayscale(1) brightness(0.15); }
        .heading-gradient.vivid  { filter: grayscale(0) brightness(1); }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(calc(-100% - var(--gap))); }
        }
        .animate-marquee { animation: marquee var(--duration) linear infinite; }
      `}</style>

      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 z-0"
          style={{ opacity: bgReady ? 1 : 0, transition: "opacity 1.5s ease" }}
        >
          <NeuralBackground color="#B9314F" trailOpacity={0.035} particleCount={400} speed={0.8} scale={1} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none z-[1]" />
        <div className="relative z-10 w-full flex flex-col items-center gap-5">
          <FadeIn delay={150}>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white/90 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B9314F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B9314F]" />
              </span>
              <span className="text-xs font-semibold text-slate-500 tracking-wide">
                <span className="text-slate-800 font-bold">{liveCount}</span> builders online now
              </span>
            </div>
          </FadeIn>
          <FadeIn delay={300}>
            <h1 className={`heading-gradient text-[6rem] md:text-[8rem] font-black tracking-[-0.04em] leading-[0.88] ${activeHeading === 1 ? "vivid" : "dimmed"}`}>
              Join a team,
            </h1>
          </FadeIn>
          <FadeIn delay={450}>
            <h1 className={`heading-gradient text-[6rem] md:text-[8rem] font-black tracking-[-0.04em] leading-[0.88] ${activeHeading === 2 ? "vivid" : "dimmed"}`}>
              Build a team.
            </h1>
          </FadeIn>
          <FadeIn delay={650}>
            <div className="text-lg md:text-xl text-slate-500 font-normal max-w-lg mx-auto leading-relaxed mt-4">
              <span>Build something </span>
              <Typewriter
                text={["meaningful.", "with a team.", "in 24 hours.", "that matters.", "you're proud of."]}
                speed={70}
                className="text-[#B9314F] font-semibold"
                waitTime={1800}
                deleteSpeed={40}
                cursorChar={"_"}
              />
            </div>
          </FadeIn>
        </div>
        <a
          href="#explore"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer group z-20"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 group-hover:text-slate-600 transition-colors">Scroll</span>
          <svg className="w-4 h-4 text-slate-900 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
      </section>

      {/* ── PROJECTS SECTION ─────────────────────────────────────────────── */}
      <div id="explore" className="bg-white pb-32 relative">

        {/* Gallery — ALWAYS rendered, never swapped out */}
        <PortfolioGallery
          title="Explore Projects"
          archiveButton={{ text: "View all projects", href: "/projects" }}
          images={galleryImages}
          maxHeight={130}
          className="!py-12 !px-0 !min-h-0"
          onImageClick={(index) => setSelectedIndex(index)}
        />
        <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400 pb-8 -mt-4">
          Click any project to explore it
        </p>

        {/* ── OVERLAY — floats on top of the fan, gallery visible behind ── */}
        <AnimatePresence>
          {selectedProject && (
            <>
              {/* Frosted backdrop */}
              <motion.div
                key="backdrop"
                className="fixed inset-0 z-40 bg-white/75 backdrop-blur-md cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedIndex(null)}
              />

              {/* Card centered on screen */}
              <motion.div
                key="overlay"
                className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0, scale: 0.88, y: 32 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 32 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              >
                <div className="pointer-events-auto flex flex-col items-center gap-5 px-6">

                  {/* Project info */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {selectedProject.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span
                        className="text-[10px] font-black uppercase tracking-widest"
                        style={{ color: DIFFICULTY_COLORS[selectedProject.difficulty] }}
                      >
                        {selectedProject.difficulty}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2">
                      {selectedProject.title}
                    </h2>
                    <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                      {selectedProject.description}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center mt-3">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3D card in its own isolated stacking context */}
                  {/* 3D card in its own isolated stacking context */}
                    <div style={{ perspective: "1200px" }} className="w-[320px]">
                      <InteractiveProductCard product={projectToProduct(selectedProject)} />
                    </div>

                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Hover to interact · Click outside or press Esc to close
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}