"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Users, 
  Scale, 
  Clock, 
  Zap, 
  EyeOff, 
  HandMetal,
  FileWarning
} from 'lucide-react';

interface ConductItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const CONDUCT_RULES: ConductItem[] = [
  {
    title: "Academic Integrity",
    description: "Uphold the highest standards of honesty. Plagiarism, cheating, or data falsification will result in immediate disciplinary action.",
    icon: <ShieldCheck className="text-emerald-400" size={24} />,
    tag: "Core Value"
  },
  {
    title: "Inclusion & Respect",
    description: "Maintain a zero-tolerance policy towards harassment, discrimination, or bullying. Every voice deserves a safe space.",
    icon: <Users className="text-blue-400" size={24} />,
    tag: "Community"
  },
  {
    title: "Professional Decorum",
    description: "Students are expected to adhere to the prescribed dress code and maintain professional etiquette during campus hours.",
    icon: <Scale className="text-purple-400" size={24} />,
    tag: "Standard"
  },
  {
    title: "Punctuality & Presence",
    description: "Minimum 75% attendance is mandatory. Consistent tardiness affects both internal grading and laboratory access.",
    icon: <Clock className="text-amber-400" size={24} />,
    tag: "Attendance"
  },
  {
    title: "Digital Ethics",
    description: "Responsible use of campus Wi-Fi and computing resources. Cybersecurity breaches are handled with legal protocols.",
    icon: <Zap className="text-rose-400" size={24} />,
    tag: "IT Policy"
  },
  {
    title: "Substance Policy",
    description: "The campus is a strictly tobacco, alcohol, and drug-free zone. Possession leads to immediate suspension.",
    icon: <EyeOff className="text-slate-400" size={24} />,
    tag: "Safety"
  }
];

export default function CodeOfConduct() {
  return (
    <section className="bg-[#05070A] py-24 px-6 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="mb-16 md:mb-24 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Institutional Standards</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
            CODE OF <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">CONDUCT</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our campus thrives on mutual respect and professional excellence. All students are expected to harmonize their behavior with the following pillars of our community.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-800/50 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          {CONDUCT_RULES.map((rule, idx) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#0A0C10] p-8 md:p-10 hover:bg-[#0E1117] transition-all group relative"
            >
              {/* Card Content */}
              <div className="relative z-10">
                <div className="mb-6 p-3 rounded-2xl bg-slate-900 w-fit group-hover:scale-110 group-hover:bg-slate-800 transition-all duration-500">
                  {rule.icon}
                </div>
                
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2 block">
                  {rule.tag}
                </span>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {rule.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors">
                  {rule.description}
                </p>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <HandMetal className="text-slate-800" size={40} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Warning/Note */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-[2rem] bg-gradient-to-r from-red-500/5 to-transparent border border-red-500/10"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-500/20 rounded-xl text-red-500">
              <FileWarning size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold">Non-Compliance Notice</h4>
              <p className="text-slate-500 text-sm">Violations are reviewed by the Academic Board and may lead to permanent expulsion.</p>
            </div>
          </div>
          <button className="px-8 py-3 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-lg">
            Download Handbook PDF
          </button>
        </motion.div>

      </div>
    </section>
  );
}