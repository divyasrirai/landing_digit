"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, BookOpen, FlaskConical, 
  Briefcase, Sprout, FileDown, ChevronRight, 
  Calendar as CalendarIcon, Award, Pill
} from 'lucide-react';

// --- Types & Data ---
type BatchEntry = {
  batch: string;
  semester: string;
  updatedAt: string;
  type: "Regular" | "Supplementary" | "Revised";
  pdfPath: string; // The link to the actual file
};

type AcademicCategory = {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  years: { [key: string]: BatchEntry[] };
};

const ACADEMIC_DATA: AcademicCategory[] = [
  {
    id: 'btech',
    title: 'B.Tech Programs',
    icon: <GraduationCap size={22} />,
    color: 'from-blue-600 to-indigo-600',
    years: {
      'I Year': [{ batch: '2025-29', semester: 'Sem I & II', updatedAt: 'Mar 01, 2026', type: 'Regular', pdfPath: '/files/btech_y1.pdf' }],
      'II Year': [{ batch: '2024-28', semester: 'Sem III & IV', updatedAt: 'Feb 15, 2026', type: 'Revised', pdfPath: '/files/btech_y2.pdf' }],
      'III Year': [{ batch: '2023-27', semester: 'Sem V & VI', updatedAt: 'Jan 10, 2026', type: 'Regular', pdfPath: '/files/btech_y3.pdf' }],
      'IV Year': [{ batch: '2022-26', semester: 'Project Work', updatedAt: 'Dec 05, 2025', type: 'Regular', pdfPath: '/files/btech_y4.pdf' }],
    }
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    icon: <Pill size={22} />,
    color: 'from-pink-600 to-rose-600',
    years: {
      'I Year': [{ batch: '2025-29', semester: 'Basics of Pharma', updatedAt: 'Feb 20, 2026', type: 'Regular', pdfPath: '/files/pharma_y1.pdf' }],
      'II Year': [{ batch: '2024-28', semester: 'Pharmacology I', updatedAt: 'Jan 12, 2026', type: 'Regular', pdfPath: '/files/pharma_y2.pdf' }],
      'III Year': [{ batch: '2023-27', semester: 'Medicinal Chem', updatedAt: 'Nov 30, 2025', type: 'Regular', pdfPath: '/files/pharma_y3.pdf' }],
      'IV Year': [{ batch: '2022-26', semester: 'Clinical Practice', updatedAt: 'Oct 15, 2025', type: 'Regular', pdfPath: '/files/pharma_y4.pdf' }],
    }
  },
  {
    id: 'degree',
    title: 'Degree (B.Sc/B.Com)',
    icon: <Award size={22} />,
    color: 'from-amber-500 to-orange-600',
    years: {
      'I Year': [{ batch: '2025-28', semester: 'Core Sem I', updatedAt: 'Mar 01, 2026', type: 'Regular', pdfPath: '#' }],
      'II Year': [{ batch: '2024-27', semester: 'Core Sem III', updatedAt: 'Feb 10, 2026', type: 'Regular', pdfPath: '#' }],
      'III Year': [{ batch: '2023-26', semester: 'Specialization', updatedAt: 'Jan 05, 2026', type: 'Regular', pdfPath: '#' }],
    }
  },
  {
    id: 'agri',
    title: 'Agricultural',
    icon: <Sprout size={22} />,
    color: 'from-emerald-600 to-teal-600',
    years: {
      'I Year': [{ batch: '2025-29', semester: 'Soil Science', updatedAt: 'Feb 20, 2026', type: 'Regular', pdfPath: '#' }],
      'II Year': [{ batch: '2024-28', semester: 'Entomology', updatedAt: 'Jan 12, 2026', type: 'Regular', pdfPath: '#' }],
      'III Year': [{ batch: '2023-27', semester: 'Plant Pathology', updatedAt: 'Nov 30, 2025', type: 'Regular', pdfPath: '#' }],
      'IV Year': [{ batch: '2022-26', semester: 'RAWE Program', updatedAt: 'Oct 15, 2025', type: 'Regular', pdfPath: '#' }],
    }
  },
  {
    id: 'pg',
    title: 'Post Graduate (MBA/M.Sc)',
    icon: <Briefcase size={22} />,
    color: 'from-violet-600 to-purple-600',
    years: {
      'I Year': [{ batch: '2025-27', semester: 'Trimester I', updatedAt: 'Mar 02, 2026', type: 'Regular', pdfPath: '#' }],
      'II Year': [{ batch: '2024-26', semester: 'Thesis / Intern', updatedAt: 'Feb 14, 2026', type: 'Regular', pdfPath: '#' }],
    }
  }
];

export default function AcademicCalendarPortal() {
  const [activeCat, setActiveCat] = useState(ACADEMIC_DATA[0]);
  const [activeYear, setActiveYear] = useState(Object.keys(ACADEMIC_DATA[0].years)[0]);

  const changeCategory = (cat: AcademicCategory) => {
    setActiveCat(cat);
    setActiveYear(Object.keys(cat.years)[0]);
  };

  const currentData = useMemo(() => activeCat.years[activeYear] || [], [activeCat, activeYear]);

  // DIRECT DOWNLOAD HANDLER (No window alert)
  const handleDownload = (pdfPath: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = `${fileName}_Calendar.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-200 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* --- SIDEBAR --- */}
        <nav className="lg:col-span-3 space-y-4">
          <div className="flex items-center gap-3 px-4 py-6">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <CalendarIcon className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-black tracking-tighter text-white">Academic <span className="text-blue-500">CALENDAR</span></h2>
          </div>

          <div className="space-y-2">
            {ACADEMIC_DATA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => changeCategory(cat)}
                className={`w-full group flex items-center gap-4 p-4 rounded-2xl transition-all duration-500 ${
                  activeCat.id === cat.id 
                  ? "bg-slate-900 border border-slate-700 shadow-xl" 
                  : "hover:bg-slate-900/40 text-slate-500 border border-transparent"
                }`}
              >
                <div className={`p-2 rounded-xl transition-all duration-500 ${
                  activeCat.id === cat.id ? `bg-gradient-to-br ${cat.color} text-white shadow-lg shadow-black/20 scale-110` : "bg-slate-800"
                }`}>
                  {cat.icon}
                </div>
                <span className={`font-bold text-sm tracking-wide transition-colors ${activeCat.id === cat.id ? "text-white" : "group-hover:text-slate-200"}`}>
                  {cat.title}
                </span>
                {activeCat.id === cat.id && (
                  <motion.div layoutId="nav-dot" className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* --- MAIN CONTENT --- */}
        <main className="lg:col-span-9 bg-slate-900/20 backdrop-blur-xl border border-slate-800 rounded-[2.5rem] p-6 md:p-10 relative shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
            <div>
              <motion.h1 
                key={activeCat.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-5xl font-black text-white tracking-tight"
              >
                {activeCat.title}
              </motion.h1>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-8 h-[2px] bg-blue-600 rounded-full" />
                <p className="text-slate-500 font-medium">Academic Year 2026-27 Schedules</p>
              </div>
            </div>

            {/* Sub-Tabs (Years) */}
            <div className="flex p-1.5 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner">
              {Object.keys(activeCat.years).map((year) => (
                <button
                  key={year}
                  onClick={() => setActiveYear(year)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeYear === year 
                    ? "bg-slate-800 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)]" 
                    : "text-slate-600 hover:text-slate-400"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat.id + activeYear}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-slate-800 bg-slate-950/40 backdrop-blur-md overflow-hidden"
              >
                <table className="w-full text-left">
                  <thead className="bg-slate-900/60 border-b border-slate-800">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Batch Ref</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Course Context</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Update Log</th>
                      <th className="px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Brochure</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {currentData.map((item, i) => (
                      <motion.tr 
                        key={i}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="group hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-8 py-6">
                          <span className="text-white font-black text-xl tracking-tighter group-hover:text-blue-500 transition-colors">
                            {item.batch}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-slate-200 font-bold group-hover:translate-x-1 transition-transform">{item.semester}</div>
                          <div className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded-md text-[9px] font-black bg-white/5 text-slate-400 border border-slate-800 uppercase tracking-tighter">
                            {item.type}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-slate-500 font-mono text-xs">{item.updatedAt}</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex justify-center">
                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDownload(item.pdfPath, `${activeCat.id}_${activeYear}`)}
                              className={`p-3.5 rounded-2xl bg-slate-800 text-slate-300 group-hover:bg-gradient-to-br ${activeCat.color} group-hover:text-white transition-all shadow-xl shadow-black/40`}
                            >
                              <FileDown size={22} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Decorative Background Accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 blur-[120px] -z-10 rounded-full" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-purple-600/5 blur-[100px] -z-10 rounded-full" />
        </main>
      </div>
    </div>
  );
}