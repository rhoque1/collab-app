"use client";

import { useState } from "react";

export default function Navbar() {
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  return (
    <>
      {/* LOGO — top left */}
      <div className="fixed top-7 left-7 z-[110] flex items-center gap-2.5 group cursor-pointer">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform"
          style={{ background: "#B9314F" }}
        >
          <span className="text-white font-black text-base">C</span>
        </div>
        <span className="text-base font-black text-slate-900 tracking-tight">Collab.</span>
      </div>

      {/* NAV BAR */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 max-w-xl w-[88%] h-16 bg-white/85 backdrop-blur-xl border border-slate-200/70 z-[100] flex items-center justify-between px-5 rounded-2xl shadow-sm shadow-slate-200/60 transition-all">
        <div className="flex-1 relative mr-3">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full bg-slate-50 border border-slate-100 py-2.5 pl-9 pr-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-red-100 focus:border-slate-200 focus:bg-white transition-all text-slate-800 font-medium placeholder:text-slate-400"
          />
        </div>

        <button
          onClick={() => setIsPostModalOpen(true)}
          className="px-5 py-2.5 text-white rounded-xl font-semibold text-xs hover:opacity-90 transition-all active:scale-95 shrink-0 shadow-sm"
          style={{ background: "#B9314F" }}
        >
          Post Project
        </button>
      </nav>

      {/* POST PROJECT MODAL */}
      {isPostModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-[28px] shadow-2xl shadow-slate-900/10 relative overflow-hidden max-w-xl w-full p-8 border border-slate-100">
            <button
              onClick={() => setIsPostModalOpen(false)}
              className="absolute top-7 right-7 text-slate-400 hover:text-slate-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl font-black text-slate-900 mb-1">Create a Project</h2>
            <p className="text-slate-400 text-sm mb-7">Tell the world what you're building and who you need.</p>

            <div className="space-y-5 text-left">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                  Project Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. AI-Powered Portfolio Creator"
                  className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 focus:border-slate-200 transition-all text-slate-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                    Category
                  </label>
                  <select className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 text-slate-900 text-sm">
                    <option>Web</option>
                    <option>Mobile</option>
                    <option>AI/ML</option>
                    <option>Design</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                    Difficulty
                  </label>
                  <select className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 text-slate-900 text-sm">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                  Description
                </label>
                <textarea
                  placeholder="Describe the mission and the tech stack you're using..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-red-100 h-28 resize-none text-slate-900 text-sm"
                />
              </div>

              <button
                onClick={() => {
                  alert("Project Posted! It's now live on the marketplace.");
                  setIsPostModalOpen(false);
                }}
                className="w-full py-4 text-white rounded-2xl font-black uppercase tracking-widest hover:opacity-90 transition-all text-xs"
                style={{ background: "#B9314F" }}
              >
                Launch Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}