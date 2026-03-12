"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, Shield, Globe, Cpu, 
  Layers, Rocket, Star, BarChart3 
} from "lucide-react";

/**
 * CONFIGURATION:
 * - Section BG: White (#FFFFFF)
 * - Box BG: Dark Black/Navy (#0F172A)
 * - Left Accent Line: Orange (#e27300)
 * - Fold & Heading: Blue (#2979FF)
 * - Icons: White (#FFFFFF)
 * - Hover Icon BG: Yellowish-Orange (#f5a623)
 */

const features = [
  { title: "Real-time Trainers", icon: <Zap size={22} /> },
  { title: "Low Student-Teacher Ratio", icon: <Shield size={22} /> },
  { title: "Online/Classroom Training", icon: <Globe size={22} /> },
  { title: "Comprehensive Curriculum", icon: <Cpu size={22} /> },
  { title: "LMS Portal & Personalized Attention", icon: <Layers size={22} /> },
  { title: "Internship & Live Projects", icon: <Rocket size={22} /> },
  { title: "Recognized Certifications", icon: <Star size={22} /> },
  { title: "Placement Support", icon: <BarChart3 size={22} /> },
];

const ServiceCard = ({ title, icon }: { title: string; icon: React.ReactNode }) => {
  return (
    <motion.div
      whileHover="hover"
      initial="initial"
      className="group relative cursor-pointer"
    >
      <motion.div
        variants={{
          initial: { y: 0 },
          hover: { y: -8 }
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative bg-[#0F172A] p-8 h-48 w-full flex flex-col justify-between overflow-hidden rounded-xl shadow-2xl border border-white/5"
      >
        {/* 1. LEFT SIDE ORANGE LINE (#e27300) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-[#e27300] rounded-r-full group-hover:h-24 transition-all duration-500 z-30" />

        {/* 2. ICON CONTAINER (Updated Hover Color to Yellowish-Orange) */}
        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:bg-[#f5a623] group-hover:shadow-[0_0_20px_rgba(245,166,35,0.4)] transition-all duration-300">
            {icon}
          </div>
        </div>

        {/* 3. TITLE (White) */}
        <div className="relative z-10">
          <h3 className="text-white font-bold text-lg leading-tight tracking-tight">
            {title}
          </h3>
        </div>

        {/* 4. BOTTOM RIGHT CORNER DESIGN (FOLD) - Blue (#2979FF) */}
        <div 
          className="absolute bottom-0 right-0 w-12 h-12 bg-[#2979FF]/20 group-hover:bg-[#2979FF]/40 transition-colors duration-300 z-20" 
          style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }} 
        />

        {/* Subtle Blue Glow Strip at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#2979FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.div>

      {/* OUTER SHADOW GLOW */}
      <div className="absolute -bottom-2 inset-x-6 h-8 bg-[#2979FF]/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

export default function TrainingSection() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">
        {/* 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <ServiceCard key={i} title={f.title} icon={f.icon} />
          ))}
        </div>
      </div>
    </section>
  );
}