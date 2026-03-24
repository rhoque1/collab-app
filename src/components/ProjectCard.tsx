"use client";

import { useState } from "react";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
}

export default function ProjectCard({ title, description, tags }: ProjectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 1. THE MAIN CARD (What users see on the feed) */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-5 text-left group">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight mb-2">
            {title}
          </h3>
          <p className="text-slate-600 line-clamp-2 leading-relaxed text-sm">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-100"
            >
              {tag}
            </span>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(true)}
          className="mt-2 w-full py-3 bg-[#0f172a] text-white rounded-xl font-bold hover:bg-blue-600 hover:shadow-lg transition-all duration-200 text-sm"
        >
          View Project & Apply
        </button>
      </div>

      {/* 2. THE MODAL LAYER (The Split Application View) */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[9999] p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row max-w-5xl w-full max-h-[90vh] border border-white/20 animate-in zoom-in-95 duration-300">
            
            {/* LEFT PANEL: The Application Form */}
            <div className="flex-1 p-8 lg:p-14 border-r border-slate-100 overflow-y-auto">
              <header className="mb-10">
                <h2 className="text-4xl font-black text-slate-900 leading-tight mb-3">
                  Join the <span className="text-blue-600 underline decoration-blue-100 underline-offset-8">Team</span>
                </h2>
                <p className="text-slate-500 font-medium">
                  Ready to add <span className="text-slate-900 font-bold">{title}</span> to your resume?
                </p>
              </header>
              
              <div className="space-y-6 text-left">
                <div className="group">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Alex Rivera"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-slate-900 font-medium" 
                  />
                </div>
                
                <div className="group">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                    Your Pitch
                  </label>
                  <textarea 
                    placeholder="Why do you want to join? Highlight your skills and excitement..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all h-36 resize-none text-slate-900 font-medium"
                  ></textarea>
                </div>

                <div className="group">
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 group-focus-within:text-blue-600 transition-colors">
                    Resume (PDF)
                  </label>
                  <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-4 hover:border-blue-400 transition-colors bg-slate-50/50">
                    <input 
                      type="file" 
                      accept=".pdf"
                      className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-xs file:font-black file:uppercase file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer" 
                    />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    alert("Application Sent! Check your email for updates.");
                    setIsOpen(false);
                  }}
                  className="w-full py-5 bg-blue-600 text-white rounded-[20px] font-black uppercase tracking-widest hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-500/30 transition-all text-sm mt-4"
                >
                  Submit Application
                </button>
              </div>
            </div>

            {/* RIGHT PANEL: Project Context */}
            <div className="w-full md:w-[38%] bg-slate-50/80 p-8 lg:p-14 overflow-y-auto relative flex flex-col justify-between">
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 p-3 text-slate-400 hover:text-slate-900 hover:bg-white rounded-full shadow-sm transition-all border border-transparent hover:border-slate-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
              
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-green-100">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Actively Recruiting
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">Project Context</h3>
                <p className="text-slate-500 mb-10 leading-relaxed text-sm font-medium italic">
                  "{description}"
                </p>

                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Core Stack</h4>
                <div className="flex flex-wrap gap-2 mb-10">
                  {tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 bg-white text-slate-900 rounded-xl text-xs font-bold border border-slate-200 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* HCD Social Proof Element */}
              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-3 italic">
                  "Our goal is to build a community of student creators. You'll work directly with our lead and get a verified completion certificate."
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-[10px] font-bold text-blue-700">LD</div>
                  <span className="text-[10px] font-black text-slate-900 uppercase">Project Lead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}