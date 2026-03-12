"use client";

import React from 'react';
import { 
  Download, 
  TrendingUp, 
  AlertTriangle,
  ArrowUpRight,
  FileText,
  LucideIcon,
  Award,
  Scale,
  Zap,
  Clock
} from 'lucide-react';

interface RegulationItem {
  title: string;
  id: string;
  summary: string;
  rules: string[];
  Icon: LucideIcon;
  gradient: string;
  pdfUrl: string;
}

const JNTUH_EXPANDED_DATA: RegulationItem[] = [
  {
    title: "Attendance Framework",
    id: "REG-01",
    summary: "Mandatory compliance for semester examination eligibility and condonation.",
    rules: ["75% Aggregate attendance required", "65% Minimum for medical condonation", "Detention applied below 65%"],
    Icon: Clock,
    gradient: "from-emerald-500/20 to-transparent",
    pdfUrl: "#"
  },
  {
    title: "Promotion Strategy",
    id: "REG-02",
    summary: "Credit-based progression metrics for B.Tech R22 vertical movement.",
    rules: ["1st to 2nd Year: 20/40 Credits", "2nd to 3rd Year: 48/80 Credits", "3rd to 4th Year: 76/120 Credits"],
    Icon: TrendingUp,
    gradient: "from-blue-500/20 to-transparent",
    pdfUrl: "#"
  },
  {
    title: "Grading System",
    id: "REG-03",
    summary: "The 10-point Letter Grade system used for SGPA and CGPA calculation.",
    rules: ["O (Outstanding): 90-100% [10 pts]", "A+ (Excellent): 80-89% [9 pts]", "F (Fail): < 40% [0 pts]"],
    Icon: Award,
    gradient: "from-purple-500/20 to-transparent",
    pdfUrl: "#"
  },
  {
    title: "Examination Ethics",
    id: "REG-04",
    summary: "Strict protocols against academic malpractice and impersonation.",
    rules: ["Impersonation: Police Handover", "Copying: All subject cancellation", "Gadgets: Expulsion from Hall"],
    Icon: AlertTriangle,
    gradient: "from-red-500/20 to-transparent",
    pdfUrl: "#"
  },
  {
    title: "Grace Marks Policy",
    id: "REG-05",
    summary: "Provision for marginal marks required to pass or change class.",
    rules: ["Max 0.25% of total marks allowed", "Applicable for theory subjects only", "Helps in securing degree/class"],
    Icon: Scale,
    gradient: "from-amber-500/20 to-transparent",
    pdfUrl: "#"
  },
  {
    title: "Project & Industry",
    id: "REG-06",
    summary: "Guidelines for Industrial Projects, Internships, and Viva-Voce.",
    rules: ["Mandatory 4-week Summer Internship", "Internal & External Project Eval", "Industry project viva in 8th Sem"],
    Icon: Zap,
    gradient: "from-cyan-500/20 to-transparent",
    pdfUrl: "#"
  }
];

export default function RegulationsGrid() {
  return (
    <section className="relative bg-[#020408] py-24 px-6 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* REFINED HEADER DESIGN */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-2 border-blue-600/30 pl-8">
            <div className="space-y-2">
                <span className="text-blue-500 font-mono text-[10px] font-bold tracking-[0.5em] uppercase block mb-2">
                  Statutory Records
                </span>
                <h2 className="text-white text-4xl md:text-5xl font-medium tracking-tight font-sans">
                  Regulatory <span className="text-slate-500 font-light italic">Index.</span>
                </h2>
            </div>
            <p className="text-slate-500 text-sm font-medium max-w-xs leading-relaxed italic border-l border-slate-800 pl-6">
                Official DIGIT  R22 Academic Guidelines & Compliance Protocols.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {JNTUH_EXPANDED_DATA.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative flex flex-col h-full min-h-[460px] bg-slate-900/30 border border-slate-800/60 rounded-[2.5rem] p-8 backdrop-blur-xl transition-all duration-500 hover:border-blue-500/40 hover:-translate-y-2 hover:shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-tr-[2.5rem]" />
              
              {/* Header Icon & ID */}
              <div className="flex justify-between items-center mb-8">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl group-hover:bg-blue-600 group-hover:border-blue-400 transition-all duration-500 group-hover:rotate-[10deg]">
                  <item.Icon 
                    className="text-blue-400 group-hover:text-white transition-colors duration-500" 
                    size={24} 
                  />
                </div>
                <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 group-hover:border-blue-500/30 transition-colors">
                  <span className="font-mono text-[9px] font-bold text-slate-500 group-hover:text-blue-400 tracking-[0.2em]">
                    {item.id}
                  </span>
                </div>
              </div>

              {/* Title Section with Font Change */}
              <div className="mb-6 space-y-3">
                <h3 className="text-xl md:text-2xl font-medium text-white tracking-tight font-sans group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed min-h-[40px] font-normal">
                  {item.summary}
                </p>
              </div>

              {/* Rules List */}
              <div className="flex-grow space-y-4 mb-8">
                {item.rules.map((rule, rIdx) => (
                  <div key={rIdx} className="flex items-center gap-3 group/rule">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover/rule:bg-blue-500 group-hover/rule:scale-125 transition-all duration-300" />
                    <p className="text-sm text-slate-400 group-hover/rule:text-slate-100 transition-colors font-normal">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Link */}
              <a 
                href={item.pdfUrl}
                className="inline-flex items-center justify-between w-full p-4 mt-auto rounded-xl bg-white/5 border border-white/5 hover:bg-white hover:text-black transition-all duration-300 group/btn"
              >
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-blue-500 group-hover/btn:text-black" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Download PDF</span>
                </div>
                <ArrowUpRight size={14} className="opacity-40 group-hover/btn:opacity-100 transition-opacity" />
              </a>

              {/* Dynamic Glow Base */}
              <div className={`absolute inset-0 bg-gradient-to-b ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] pointer-events-none -z-10`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}