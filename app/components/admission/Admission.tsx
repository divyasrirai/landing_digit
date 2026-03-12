"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, BookOpen, FlaskConical, Briefcase, Sprout, 
  FileDown, ChevronRight, Calendar, Award, Pill, ArrowUpRight,
  ShieldCheck, Zap, Users
} from 'lucide-react';

// --- Enhanced Data Structure ---
const ADMISSIONS_2026 = [
  {
    id: 'btech',
    title: 'B.Tech Engineering',
    description: 'Future-ready specializations in AI, Robotics, and Sustainable Tech.',
    icon: <Zap size={24} />,
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
    stats: { seats: '1200+', duration: '4 Years', packages: '45 LPA' },
    batches: ['CSE', 'ECE', 'Mechanical', 'AI & DS']
  },
  {
    id: 'mba',
    title: 'Global MBA',
    description: 'Executive leadership and strategic management for the digital age.',
    icon: <Briefcase size={24} />,
    color: 'purple',
    gradient: 'from-purple-500 to-pink-500',
    stats: { seats: '240', duration: '2 Years', packages: '28 LPA' },
    batches: ['Marketing', 'Finance', 'HR', 'Business Analytics']
  },
  {
    id: 'agri',
    title: 'Agricultural Sciences',
    description: 'Advancing food security through precision farming and biotechnology.',
    icon: <Sprout size={24} />,
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
    stats: { seats: '180', duration: '4 Years', packages: '12 LPA' },
    batches: ['B.Sc Agri (Hons)', 'M.Sc Agronomy']
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy (B.Pharm)',
    description: 'Pharmaceutical research and clinical excellence.',
    icon: <Pill size={24} />,
    color: 'rose',
    gradient: 'from-rose-500 to-orange-500',
    stats: { seats: '100', duration: '4 Years', packages: '15 LPA' },
    batches: ['B.Pharmacy', 'M.Pharmacy']
  }
];

export default function AdmissionsPortal2026() {
  const [selectedTab, setSelectedTab] = useState(ADMISSIONS_2026[0]);

  return (
    <div className="min-h-screen bg-[#05070a] text-white selection:bg-blue-500/30 font-sans">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Header */}
        <header className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Admissions Open 2026-27</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6">
            Architecting <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Tomorrow's Leaders.
            </span>
          </h1>
          <p className="max-w-2xl text-slate-400 text-lg md:text-xl font-medium leading-relaxed">
            Select your path and download the official 2026 brochure. Join a community of innovators across engineering, management, and life sciences.
          </p>
        </header>

        {/* Desktop Navigation (Tabs) */}
        <div className="flex flex-wrap gap-4 mb-12">
          {ADMISSIONS_2026.map((program) => (
            <button
              key={program.id}
              onClick={() => setSelectedTab(program)}
              className={`relative px-6 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 border ${
                selectedTab.id === program.id 
                ? "bg-slate-900 border-slate-700 text-white shadow-2xl" 
                : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              {selectedTab.id === program.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r opacity-5 rounded-2xl"
                  style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}
                />
              )}
              <div className={selectedTab.id === program.id ? `text-blue-400` : ""}>
                {program.icon}
              </div>
              {program.title}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Program Details */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-8 md:p-12 rounded-[2.5rem] bg-slate-900/40 border border-slate-800 backdrop-blur-3xl relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold mb-4">{selectedTab.title}</h2>
                  <p className="text-slate-400 text-lg mb-8 max-w-xl">
                    {selectedTab.description}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
                    {Object.entries(selectedTab.stats).map(([label, value]) => (
                      <div key={label} className="space-y-1">
                        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{label}</div>
                        <div className="text-2xl font-black text-white">{value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {selectedTab.batches.map((batch) => (
                      <span key={batch} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-slate-300">
                        {batch}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative background logo */}
                <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 opacity-[0.03] rotate-12 scale-[3] pointer-events-none">
                   {selectedTab.icon}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Actions / Quick Links */}
          <div className="space-y-6">
             <div className="p-8 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl shadow-blue-500/20 group cursor-pointer overflow-hidden relative">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-2">Apply for 2026</h3>
                  <p className="text-blue-100/70 text-sm mb-6 font-medium">Early bird applications close on April 15, 2026.</p>
                  <button className="w-full bg-white text-blue-600 font-black py-4 rounded-xl flex items-center justify-center gap-2 group-hover:gap-4 transition-all">
                    Start Application <ArrowUpRight size={18} />
                  </button>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white/10 p-12 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
             </div>

             <div className="p-8 rounded-[2rem] bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all group">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-slate-800 text-slate-300">
                    <FileDown size={24} />
                  </div>
                  <span className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">PDF • 4.2 MB</span>
                </div>
                <h3 className="text-lg font-bold mb-4">Brochure & Curriculum</h3>
                <button className="text-blue-400 font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                   Download Syllabus <ChevronRight size={16} />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}