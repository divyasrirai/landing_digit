"use client";

import React from 'react';

const CompactHero = () => {
  return (
    /* Removed min-h-screen to prevent forced empty space at the bottom */
    <main className="w-full bg-black text-white">
      
      {/* 1. HERO SECTION - Set to 70vh with no bottom margin */}
      <section className="relative h-[40vh] w-full overflow-hidden flex items-center border-b border-white/10">
        
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop')`,
          }}
        >
          {/* Professional Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
        </div>

        {/* Hero Content - Left Aligned */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-xl border-l-2 border-amber-500 pl-6 py-2">
            
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-4 text-white">
              Cafeteria
            </h1>

            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              A curated space where premium beans meet modern aesthetics. <br />
              Experience the ritual of perfect brewing, delivered with precision.
            </p>

          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-amber-500/50 to-transparent" />
      </section>

      {/* 2. TRANSPORT SECTION - Starts immediately after Hero */}
      

    </main>
  );
};

export default CompactHero;