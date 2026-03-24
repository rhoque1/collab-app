"use client";

import { useState, useEffect } from "react";
import ProjectCard from "@/components/ProjectCard";
import Navbar from "@/components/Navbar";
import ProjectStack from "@/components/ProjectStack";
import NeuralBackground from "@/components/ui/flow-field-background";
import { Typewriter } from "@/components/ui/typewriter";

const MOCK_PROJECTS = [
  {
    title: "EcoTrack Mobile App",
    description: "Building a React Native app to help students track and reduce their carbon footprint on campus.",
    tags: ["React Native", "Firebase"],
    category: "Mobile",
    difficulty: "Intermediate",
  },
  {
    title: "OpenSource Study Buddy",
    description: "A collaborative platform for peer-to-peer tutoring. We need a backend developer for the matching algorithm.",
    tags: ["Next.js", "PostgreSQL"],
    category: "Web",
    difficulty: "Advanced",
  },
  {
    title: "AI Resume Tailor",
    description: "A tool that helps students optimize their resumes for specific job descriptions using LLMs.",
    tags: ["Python", "OpenAI"],
    category: "AI/ML",
    difficulty: "Intermediate",
  },
  {
    title: "Campus Event Map",
    description: "A simple interactive map for localized campus events. Great for first-time contributors.",
    tags: ["HTML", "Leaflet.js"],
    category: "Web",
    difficulty: "Beginner",
  },
];

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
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
        transition:
          "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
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

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeDifficulty, setActiveDifficulty] = useState("All");
  const [bgReady, setBgReady] = useState(false);
  const [activeHeading, setActiveHeading] = useState<1 | 2>(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeading((h) => (h === 1 ? 2 : 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  const liveCount = useLiveCount(142);

  const categories = ["All", "Web", "Mobile", "AI/ML"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  useEffect(() => {
    const t = setTimeout(() => setBgReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const filteredProjects = MOCK_PROJECTS.filter((project) => {
    const categoryMatch = activeCategory === "All" || project.category === activeCategory;
    const difficultyMatch = activeDifficulty === "All" || project.difficulty === activeDifficulty;
    return categoryMatch && difficultyMatch;
  });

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
        .heading-gradient.dimmed {
          filter: grayscale(1) brightness(0.15);
        }
        .heading-gradient.vivid {
          filter: grayscale(0) brightness(1);
        }
      `}</style>

      <Navbar />

      {/* HERO SECTION */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative overflow-hidden bg-white">

        {/* FLOW FIELD BACKGROUND */}
        <div
          className="absolute inset-0 z-0"
          style={{
            opacity: bgReady ? 1 : 0,
            transition: "opacity 1.5s ease",
          }}
        >
          <NeuralBackground
            color="#B9314F"
            trailOpacity={0.035}
            particleCount={400}
            speed={0.8}
            scale={1}
          />
        </div>

        {/* SUBTLE TOP VIGNETTE */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80 pointer-events-none z-[1]" />

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full flex flex-col items-center gap-5">

          {/* LIVE BUILDERS PILL */}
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

          {/* HEADINGS — alternating gradient */}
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

          {/* SUBHEADING — TYPEWRITER */}
          <FadeIn delay={650}>
            <div className="text-lg md:text-xl text-slate-500 font-normal max-w-lg mx-auto leading-relaxed mt-4">
              <span>Build something </span>
              <Typewriter
                text={[
                  "meaningful.",
                  "with a team.",
                  "in 24 hours.",
                  "that matters.",
                  "you're proud of.",
                ]}
                speed={70}
                className="text-[#B9314F] font-semibold"
                waitTime={1800}
                deleteSpeed={40}
                cursorChar={"_"}
              />
            </div>
          </FadeIn>


        </div>

        {/* SCROLL INDICATOR */}
        <a
          href="#explore"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer group z-20"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 group-hover:text-slate-600 transition-colors">
            Scroll
          </span>
          <svg
            className="w-4 h-4 text-slate-900 group-hover:text-slate-600 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>

        {/* BOTTOM FADE */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
      </section>

      {/* BELOW THE FOLD */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto space-y-10 px-4 pb-24">

          {/* BROWSE LIBRARY */}
          <section
            id="explore"
            className="relative bg-slate-50 border border-slate-100 rounded-[40px] p-12 overflow-hidden min-h-[500px] flex flex-col items-center justify-center group transition-all duration-500 hover:border-slate-200"
          >
            <div className="text-center z-10 mb-12">
              <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">
                Browse library
              </h2>
              <p className="text-slate-500 text-sm mb-6">Explore what teams are building right now.</p>
              <button className="mx-auto px-8 py-3 bg-slate-900 text-white rounded-full font-semibold text-sm flex items-center gap-2 hover:bg-[#B9314F] transition-all shadow-sm">
                View Gallery
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
            <div className="w-full transform group-hover:scale-[1.02] transition-transform duration-500">
              <ProjectStack />
            </div>
          </section>

          {/* FILTERS AND PROJECTS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-3 bg-white rounded-[28px] border border-slate-100 p-6 h-fit sticky top-28 shadow-sm">
              <h2 className="text-sm font-black mb-5 flex items-center gap-2 text-slate-900 uppercase tracking-wider">
                <span className="w-1.5 h-4 bg-[#B9314F] rounded-full" />
                Filters
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Category
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          activeCategory === cat
                            ? "bg-slate-900 text-white"
                            : "bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Difficulty
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {difficulties.map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setActiveDifficulty(diff)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          activeDifficulty === diff
                            ? "bg-slate-900 text-white"
                            : "bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <section className="lg:col-span-9 bg-white rounded-[28px] border border-slate-100 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Trending Projects
                </h2>
                <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-wide">
                  {filteredProjects.length} found
                </span>
              </div>
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredProjects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 border-2 border-dashed border-slate-100 rounded-[20px]">
                  <p className="text-slate-400 font-semibold text-sm">No matches found.</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}