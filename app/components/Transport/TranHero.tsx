"use client";

import React from 'react';

const CompactHero = () => {
  return (
    <main className="w-full bg-black text-white">
      
      {/* 1. HERO SECTION */}
      {/* items-center keeps content vertically centered */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-center border-b border-white/10">
        
        {/* Background Image Layer: bg-bottom ensures the buses are visible at the base */}
        <div 
          className="absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: `url('/images/transport.jpg')`,
          }}
        >
          {/* Gradient set to horizontal (to-r) to keep text readable on the left */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
        </div>

        {/* Hero Content: Stays on the left, now vertically centered */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-xl border-l-2 border-amber-500 pl-6 py-2">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-4 text-white">
              Transport
            </h1>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              Seamless travel connecting every corner of the city to our campus. <br />
              Experience safe, punctual, and reliable transit, delivered with precision.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-amber-500/50 to-transparent" />
      </section>

    </main>
  );
};

export default CompactHero;
export { CompactHero as TranHero };