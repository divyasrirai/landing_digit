import React from 'react';

const AntiRaggingHero: React.FC = () => {
  return (
    <section className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-start overflow-hidden">
      {/* 1. Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/home/anti.png')" }}
      />

      {/* 2. Full Blue Overlay (Solid & Clean) */}
      <div className="absolute inset-0 z-10 bg-blue-950/70" />

      {/* 3. Content Container */}
      <div className="relative z-20 px-10 md:px-24">
        <div className="flex flex-col gap-1">
          {/* Small Accent Tag */}
          <span className="text-blue-400 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-1">
            University Policy
          </span>
          
          {/* The Main Title (Medium & Bold) */}
          <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight leading-none uppercase">
            Anti <span className="text-blue-400">Ragging</span>
          </h1>
          
          {/* Design Element: Thick underline with a gradient fade */}
          <div className="mt-4 h-1.5 w-20 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default AntiRaggingHero;