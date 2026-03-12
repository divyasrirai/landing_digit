"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Scale, Gavel, FileWarning, 
  Download, AlertOctagon, UserX, 
  Ban, LandPlot, LifeBuoy, AlertTriangle,
  LucideIcon // Added this type for error-free icons
} from 'lucide-react';

// --- Types ---
type PolicyDoc = {
  title: string;
  description: string;
  version: string;
  pdfPath: string;
};

type Consequence = {
  icon: LucideIcon; // Changed from ReactNode to LucideIcon to fix errors
  label: string;
  desc: string;
  color: string;
};

// --- Static Data ---
const CONSEQUENCES: Consequence[] = [
  { 
    icon: UserX, 
    label: "Expulsion", 
    desc: "Immediate removal from records.", 
    color: "text-red-500" 
  },
  { 
    icon: Ban, 
    label: "Rustication", 
    desc: "Suspension for 2+ years.", 
    color: "text-orange-500" 
  },
  { 
    icon: Scale, 
    label: "Legal Action", 
    desc: "FIR under Anti-Ragging Acts.", 
    color: "text-amber-500" 
  },
  { 
    icon: AlertOctagon, 
    label: "Monetary Fine", 
    desc: "Penalties up to ₹2.5 Lakhs.", 
    color: "text-rose-600" 
  },
];

const POLICIES: PolicyDoc[] = [
  { 
    title: "UGC Regulations 2026", 
    description: "Standard procedures for compliance.", 
    version: "V.4.2", 
    pdfPath: "/docs/ugc-2026.pdf" 
  },
  { 
    title: "Campus Safety Bylaws", 
    description: "Internal conduct rules for campus.", 
    version: "2026-B", 
    pdfPath: "/docs/safety-bylaws.pdf" 
  },
  { 
    title: "Affidavit Template", 
    description: "Mandatory undertaking form.", 
    version: "Release 1", 
    pdfPath: "/docs/affidavit.pdf" 
  },
];

export default function AntiRaggingPortal() {
  const handleDownload = (path: string, name: string) => {
    console.log(`Downloading: ${name} from ${path}`);
  };

  return (
    <div className="min-h-screen bg-[#030508] text-slate-300 p-4 md:p-8 font-sans selection:bg-red-500/30 overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- HEADER SECTION --- */}
        <header className="relative flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-800/60 pb-8">
          <div className="space-y-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[9px] font-black uppercase tracking-[0.2em]"
            >
              <AlertTriangle size={12} className="animate-pulse" /> Judicial Compliance Division
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none"
            >
              ANTI <span className="text-red-600 italic tracking-tight">RAGGING</span>
            </motion.h1>
            
            <p className="max-w-md text-slate-500 text-sm font-medium leading-relaxed">
              Ragging is a <span className="text-slate-200 uppercase text-[10px] font-bold tracking-widest">criminal offense</span>. 
              The institution operates under a strict zero-tolerance mandate.
            </p>
          </div>

          <div className="text-right space-y-1">
            <div className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600">24/7 Helpline Access</div>
            <div className="text-2xl md:text-3xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-amber-500 to-red-600">
              1800-180-5522
            </div>
          </div>

          <div className="absolute -left-10 -top-10 w-64 h-64 bg-red-600/5 blur-[100px] rounded-full -z-0" />
        </header>

        {/* --- PENALTY GRID --- */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONSEQUENCES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(15, 23, 42, 0.4)" }}
              className="bg-slate-900/30 border border-slate-800 p-6 rounded-[1.5rem] relative overflow-hidden group cursor-default"
            >
              <div className={`${item.color} mb-4 transition-transform group-hover:-translate-y-1 duration-500`}>
                <item.icon size={24} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2 tracking-tight group-hover:text-red-400 transition-colors">
                {item.label}
              </h3>
              <p className="text-xs text-slate-500 leading-normal font-medium">
                {item.desc}
              </p>
              {/* Decorative Watermark Fixed: No cloneElement needed */}
              <item.icon 
                size={80} 
                className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 text-slate-400" 
              />
            </motion.div>
          ))}
        </section>

        {/* --- DOCS AND REPORTING --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-7 space-y-4">
            <h2 className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">
              <Gavel size={14} className="text-red-600" /> Statutory Documentation
            </h2>
            
            <div className="space-y-2">
              {POLICIES.map((doc, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="group relative flex items-center justify-between p-5 rounded-[1.2rem] bg-slate-900/20 border border-slate-800/40 hover:border-red-500/40 hover:bg-red-500/[0.02] transition-all duration-300"
                >
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 text-slate-600 group-hover:text-red-500 transition-all">
                      <FileWarning size={18} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold tracking-tight text-base mb-0.5 group-hover:translate-x-1 transition-transform">{doc.title}</h4>
                      <p className="text-slate-500 text-[11px] leading-tight">{doc.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:block text-[9px] font-mono text-slate-600 bg-slate-950 px-2 py-1 rounded-full border border-slate-800">
                      {doc.version}
                    </span>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDownload(doc.pdfPath, doc.title)}
                      className="p-3 rounded-xl bg-slate-800 text-slate-400 hover:bg-red-600 hover:text-white transition-all shadow-lg"
                    >
                      <Download size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-red-600/10 to-transparent p-[1px] rounded-[2rem] shadow-xl"
            >
              <div className="bg-[#05070a] rounded-[2rem] p-8 relative overflow-hidden border border-white/5">
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)] mb-6">
                    <LandPlot size={24} className="text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-white mb-4 leading-tight tracking-tighter">
                    INSTITUTIONAL <br /> ENFORCEMENT
                  </h3>
                  
                  <p className="text-slate-500 text-[13px] leading-relaxed mb-6 font-medium">
                    University Proctorial Board conducts <span className="text-slate-300">midnight raids</span>. 
                    Anonymity is strictly guaranteed for reporters.
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {[
                      'Non-Bailable FIR Registration', 
                      'Immediate Cancellation', 
                      'Heavy Monetary Penalty'
                    ].map((text, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-600" /> 
                        {text}
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-xl hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
                    <LifeBuoy size={16} className="group-hover:rotate-45 transition-transform" /> 
                    Emergency Incident Report
                  </button>
                </div>

                <div className="absolute inset-0 opacity-5 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle, #ff0000 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
                />
              </div>
            </motion.div>
          </div>
        </div>

        <footer className="pt-6 border-t border-slate-800/40 text-center">
          <p className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.4em]">
            Strictly Confidential • Govt Directives • 2026
          </p>
        </footer>
      </div>
    </div>
  );
}