import React from 'react';
import Image from 'next/image';

const PlacementHero: React.FC = () => {
  return (
    <section className="relative h-[40vh] min-h-[400px] w-full bg-slate-900 overflow-hidden">
      {/* Background Image & Lightened Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/placements/placementhero.png"
          alt="Campus Recruitment Event"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Reduced overlay opacity from /40 to /20 for better image visibility */}
        <div className="absolute inset-0 bg-black/20 z-[5]" />
        {/* Reduced gradient intensity */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-900/30 to-transparent z-[6]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div className="max-w-3xl space-y-4">
          
          {/* Badge */}
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <span className="text-white text-xs md:text-sm font-bold tracking-widest uppercase">
              Class of 2026 Recruitment!! Heelo
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight drop-shadow-md">
            Where Talent Meets Opportunity
          </h1>

          {/* Paragraph */}
          <p className="text-slate-100 text-lg md:text-xl leading-relaxed max-w-xl drop-shadow-sm">
            Connecting world-class recruiters with the industry leaders of tomorrow through our dedicated and highly efficient placement cell.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlacementHero;