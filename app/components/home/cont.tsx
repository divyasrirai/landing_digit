"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, Scale, Gavel, FileWarning, 
  Download, AlertOctagon, UserX, 
  Ban, LandPlot, LifeBuoy, Info
} from 'lucide-react';

// --- Types ---
type PolicyDoc = {
  title: string;
  description: string;
  version: string;
  pdfPath: string;
};

const CONSEQUENCES = [
  { icon: <UserX size={20} />, label: "Expulsion", desc: "Permanent removal from rolls.", color: "text-blue-400" },
  { icon: <Ban size={20} />, label: "Rustication", desc: "Suspension for 2+ years.", color: "text-indigo-400" },
  { icon: <Scale size={20} />, label: "Legal Action", desc: "FIR under Anti-Ragging Act.", color: "text-cyan-400" },
  { icon: <AlertOctagon size={20} />, label: "Fine", desc: "Penalties up to ₹2.5 Lakhs.", color: "text-blue-500" },
];

const POLICIES: PolicyDoc[] = [
  { title: "UGC Regulations", description: "Standard compliance procedures.", version: "V4.2", pdfPath: "#" },
  { title: "Campus Bylaws", description: "Internal hostel & lab rules.", version: "2026", pdfPath: "#" },
  { title: "Mandatory Affidavit", description: "Student/Parent undertaking.", version: "R1", pdfPath: "#" },
];

export default function AntiRaggingPortal() {
  return (
    <div className="min-h-screen bg-[#020408] text-slate-400 p-4 md:p-8 font-sans selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/50 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[9px] font-black uppercase tracking-wider mb-2">
              <ShieldCheck size={12} /> Institutional Security
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
              ANTI <span className="text-blue-600">RAGGING</span> PORTAL
            </h1>
          </div>

          <div className="text-left md:text-right">
            <div className="text-[9px] font-bold uppercase tracking-widest text-slate-600">24/7 Helpline</div>
            <div className="text-xl font-bold text-white tracking-tight">1800-180-5522</div>
          </div>
        </header>

        {/* --- COMPACT PENALTY GRID --- */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CONSEQUENCES.map((item, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl group hover:bg-slate-900/60 transition-colors">
              <div className={`${item.color} mb-2`}>{item.icon}</div>
              <h3 className="text-white font-bold text-sm mb-1">{item.label}</h3>
              <p className="text-[11px] text-slate-500 leading-tight">{item.desc}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* --- DOCUMENTS (Condensed) --- */}
          <div className="lg:col-span-7 space-y-3">
            <h2 className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4">
              <Gavel size={14} className="text-blue-500" /> Regulatory Docs
            </h2>
            
            {POLICIES.map((doc, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-900/20 border border-slate-800/50 hover:border-blue-500/30 transition-all group">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 text-slate-500 group-hover:text-blue-500 transition-colors">
                    <FileWarning size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-bold text-sm">{doc.title}</h4>
                    <p className="text-slate-600 text-[11px]">{doc.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-mono text-slate-700">{doc.version}</span>
                  <button className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-blue-600 hover:text-white transition-colors">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* --- ENFORCEMENT CARD (Condensed) --- */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <LandPlot className="text-blue-500" size={24} />
                  <h3 className="text-lg font-bold text-white tracking-tight">Enforcement</h3>
                </div>
                
                <p className="text-[12px] text-slate-500 leading-relaxed mb-4">
                  Strict surveillance protocols are active. All reports are 
                  <span className="text-slate-300"> 100% confidential</span> and handled by the Proctorial Board.
                </p>
                
                <div className="space-y-2 mb-6 text-[11px] font-medium">
                  {['Non-Bailable Offense', 'Admission Cancellation', 'Blacklisting'].map((text, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-600" /> {text}
                    </div>
                  ))}
                </div>

                <button className="w-full py-3 bg-blue-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20">
                  <LifeBuoy size={14} /> Emergency Report
                </button>
              </div>
              
              {/* Subtle Blue Glow */}
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-blue-600/10 blur-[50px] rounded-full" />
            </div>
            
            <div className="mt-4 p-3 rounded-xl border border-dashed border-slate-800 flex gap-3 items-start">
               <Info size={14} className="text-slate-600 mt-0.5" />
               <p className="text-[10px] text-slate-600 italic">
                 "Ragging is any act of physical or mental abuse (including bullying and exclusion) targeting students."
               </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}