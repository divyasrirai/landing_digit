"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp } from 'lucide-react';

interface FeatureProps {
  title: string;
  description: string;
  icon: React.ElementType;
  accentColor: string;
}

const FEATURES: FeatureProps[] = [
  {
    title: "Global Industry Recognition",
    description: "Our certifications are well-regarded in the software industry, providing valuable opportunities for career advancement.",
    icon: Shield,
    accentColor: "#3b82f6",
  },
  {
    title: "Practical Skill Validation",
    description: "Our certifications validate your skills through practical application, equipping you for the workforce.",
    icon: Zap,
    accentColor: "#f59e0b",
  },
  {
    title: "Career Advancement",
    description: "Achieve new heights in your professional journey with our certifications and specialized training programs.",
    icon: TrendingUp,
    accentColor: "#10b981",
  },
];

const FeatureCard = ({ title, description, icon: Icon, accentColor }: FeatureProps) => {
  return (
    <motion.div
      whileHover="hover"
      initial="initial"
      // Added h-full and flex-col to ensure content can be spaced out
      className="group relative w-full max-w-[320px] aspect-square bg-[#0c0c0c] border border-white/[0.08] p-8 flex flex-col items-start overflow-hidden transition-colors duration-300 hover:border-white/20"
    >
      {/* Corner Highlight */}
      <motion.div 
        variants={{
          initial: { width: 0, height: 0 },
          hover: { width: '40px', height: '40px' }
        }}
        className="absolute top-0 right-0 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ borderColor: accentColor }}
      />

      {/* Icon Container */}
      <div className="relative z-10">
        <div 
          className="w-12 h-12 flex items-center justify-center rounded-lg bg-white/[0.03] border border-white/[0.05] group-hover:scale-110 transition-transform duration-500"
          style={{ color: accentColor }}
        >
          <Icon size={24} />
        </div>
      </div>

      {/* 1. Spacing after Icon to Title (mt-8) */}
      <h3 className="relative z-10 mt-8 text-xl font-semibold text-white tracking-tight leading-tight">
        {title}
      </h3>

      {/* 2. Spacing Title to Content (mt-4) + flex-grow to push footer down */}
      <p className="relative z-10 mt-4 text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-300 transition-colors flex-grow">
        {description}
      </p>
      
      {/* 3. Spacing Content to Footer Line (mt-6) */}
      <div className="relative z-10 mt-6 w-full">
         <div 
           className="h-[2px] w-8 transition-all duration-500 group-hover:w-full" 
           style={{ backgroundColor: accentColor }} 
         />
      </div>

      {/* Background Gradient Pulse */}
      <div 
        className="absolute -bottom-12 -left-12 w-32 h-32 blur-[60px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700"
        style={{ backgroundColor: accentColor }} 
      />
    </motion.div>
  );
};

export default function NovaGrid() {
  return (
    <div className="bg-[#050505] min-h-screen w-full flex items-center justify-center p-6">
      {/* Ensure grid spans full width for the 3 boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl">
        {FEATURES.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </div>
  );
}