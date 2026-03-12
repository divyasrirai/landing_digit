"use client";

import React from 'react';

const RulesHero: React.FC = () => {
  return (
    <section className="relative h-[40vh] w-full overflow-hidden flex items-center justify-start">
      {/* Background Image - Using a div with object-cover style */}
      <div 
        className="absolute inset-0 z-0 bg-no-repeat bg-center bg-cover"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2070')`,
        }}
      />

      {/* Overlay - Ensuring high contrast */}
      <div className="absolute inset-0 z-10 bg-black/70 backdrop-blur-[1px]" />

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-xl border-l-[3px] border-blue-600 pl-8 py-4 bg-black/10 backdrop-blur-sm">
          {/* Design Element: Accent Line */}
          <div className="w-12 h-[1px] bg-blue-500 mb-4" />
          
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold mb-2 block">
            Legal Framework
          </span>
          
          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-extralight text-white uppercase tracking-tighter mb-4 leading-none">
            Rules & <span className="font-black text-blue-600">Regulations</span>
          </h1>

          {/* Paragraph - Ultra Minimal */}
          <p className="text-gray-400 text-[11px] leading-relaxed max-w-xs uppercase tracking-wider opacity-90">
            Adherence to these protocols is mandatory for all active participants. 
            Non-compliance may result in immediate administrative action.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RulesHero;