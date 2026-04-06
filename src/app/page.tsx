"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import NeuralBackground from "@/components/ui/flow-field-background";
import { Typewriter } from "@/components/ui/typewriter";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import InteractiveProductCard from "@/components/ui/interactive-product-card";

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

export default function Home() {
  const [bgReady, setBgReady] = useState(false);
  const [activeHeading, setActiveHeading] = useState<1 | 2>(1);
  const [badgeVisible, setBadgeVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const liveCount = useLiveCount(142);
  const whiteSpaceRef = useRef<HTMLDivElement>(null);
  const [cardAnchor, setCardAnchor] = useState({ top: 0, left: 0 });

  const measureAnchor = useCallback(() => {
    if (!whiteSpaceRef.current) return;
    const rect = whiteSpaceRef.current.getBoundingClientRect();
    setCardAnchor({
      top:  rect.top  + window.scrollY + rect.height / 2,
      left: rect.left + window.scrollX + rect.width  / 2,
    });
  }, []);

  useEffect(() => {
  measureAnchor();
  window.addEventListener("resize", measureAnchor);
  return () => window.removeEventListener("resize", measureAnchor);
}, [measureAnchor]);

  useEffect(() => {
    const t = setTimeout(() => setBgReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setActiveHeading((h) => (h === 1 ? 2 : 1)), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setBadgeVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

      useEffect(() => {
        if (selectedProject === null) return;
        let handler: (() => void) | null = null;
        const timer = setTimeout(() => {
          const startY = window.scrollY;
          handler = () => {
            if (Math.abs(window.scrollY - startY) > 120) {
              setSelectedProject(null);
            }
          };
          window.addEventListener("scroll", handler);
        }, 600); // wait for our scroll to settle
        return () => {
          clearTimeout(timer);
          if (handler) window.removeEventListener("scroll", handler);
        };
      }, [selectedProject]);



  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80", alt: "EcoTrack Mobile App" },
    { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80", alt: "OpenSource Study Buddy" },
    { src: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&h=600&fit=crop&q=80", alt: "AI Resume Tailor" },
    { src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80", alt: "Campus Event Map" },
    { src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop&q=80", alt: "ML Notes Summarizer" },
    { src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&q=80", alt: "Dorm Marketplace" },
    { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop&q=80", alt: "Hackathon Hub" },
    { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80", alt: "Team Collab Tool" },
    { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&q=80", alt: "Dev Dashboard" },
  ];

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
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(185,49,79,0.4); }
          50%       { box-shadow: 0 0 0 12px rgba(185,49,79,0); }
        }
        .badge-pulse { animation: badgePulse 2.4s ease-in-out infinite; }
      `}</style>

      <Navbar />

      {/* ── FLOATING MATCH BADGE ─────────────────────────────────────────── */}
      <AnimatePresence>
        {badgeVisible && (
          <motion.div
            key="match-badge"
            className="fixed bottom-10 right-10 z-[60]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 300, damping: 24 }}
          >
            <Link href="/match">
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="group flex flex-col items-end gap-0.5 cursor-pointer"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-[#B9314F] transition-colors">
                  New ✦
                </span>
                <span className="text-xl font-black text-slate-900 group-hover:text-[#B9314F] transition-colors underline underline-offset-4 decoration-[#B9314F]/40 group-hover:decoration-[#B9314F]">
                  Find Your Team Match →
                </span>
              </motion.div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 z-0"
          style={{ opacity: bgReady ? 1 : 0, transition: "opacity 1.5s ease" }}
        >
          <NeuralBackground color="#8B0000" trailOpacity={0.035} particleCount={400} speed={0.8} scale={1} />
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
              Join a team.
            </h1>
          </FadeIn>
          <FadeIn delay={450}>
            <h1 className={`heading-gradient text-[6rem] md:text-[8rem] font-black tracking-[-0.04em] leading-[0.88] ${activeHeading === 2 ? "vivid" : "dimmed"}`}>
              Build a team.
            </h1>
          </FadeIn>
          <FadeIn delay={650}>
            <div className="text-lg md:text-xl text-slate-500 font-normal max-w-lg mx-auto leading-relaxed mt-4">
              <span className="text-black">Build something </span>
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
          <FadeIn delay={900}>
            <Link href="/match">
              <div className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#B9314F]/30 hover:border-[#B9314F] bg-white/80 hover:bg-[#B9314F]/5 transition-all cursor-pointer group">
                <svg className="w-4 h-4 text-[#B9314F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm font-semibold text-[#B9314F]">Get matched to a team →</span>
              </div>
            </Link>
          </FadeIn>
        </div>
        
         <a href="#explore" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer group z-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-900 group-hover:text-slate-600 transition-colors">Scroll</span>
          <svg className="w-4 h-4 text-slate-900 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
      </section>

      {/* ── PROJECTS SECTION ─────────────────────────────────────────────── */}
      <div id="explore" className="bg-white pb-32 relative overflow-visible z-10">
        <PortfolioGallery
          ref={whiteSpaceRef}
          
          title="Explore Projects"
          archiveButton={{ text: "View all projects", href: "/projects" }}
          images={galleryImages}
          maxHeight={130}
          className="!py-12 !px-0 !min-h-0"
          onImageClick={(index) => {
          window.scrollTo({ top: cardAnchor.top - window.innerHeight / 2, behavior: "smooth" });
          setSelectedProject(index);
        }}
         selectedIndex={selectedProject}
        />
        <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400 pb-8 mt-16">
          Click any project to explore it
        </p>
      </div>
      <AnimatePresence>
        {selectedProject !== null && (
          <>
            <div
              className="fixed inset-0 z-[99]"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
                className="absolute z-[100] -translate-x-1/2 -translate-y-1/2"
                initial={{ opacity: 0, scale: 0.85, rotateY: -20, rotateZ: -6 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, rotateZ: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                style={{ perspective: 1200, top: cardAnchor.top, left: cardAnchor.left }}
                onClick={(e) => e.stopPropagation()}
              >
              <div className="w-96 aspect-video">
                <InteractiveProductCard product={{
                  imageUrl: galleryImages[selectedProject].src,
                  altText: galleryImages[selectedProject].alt,
                  title: galleryImages[selectedProject].alt,
                  category: "Student Project",
                  rating: 5,
                  reviewCount: 12,
                  price: 0,
                }} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
    
  );
}