"use client";

import React from 'react';

const LibraryHero = () => {
  return (
    <main className="w-full bg-black text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[40vh] w-full overflow-hidden flex items-center border-b border-white/10">
        
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: `url('/images/library.jpg')`, // Updated path
          }}
        >
          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-xl border-l-2 border-amber-500 pl-6 py-2">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight uppercase mb-4 text-white">
              Library
            </h1>
            <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
              Explore a world of knowledge with access to thousands of volumes. <br />
              Experience a quiet, scholarly environment designed for focus and discovery.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-amber-500/50 to-transparent" />
      </section>

    </main>
  );
};

export default LibraryHero;