import React from 'react';

const HeroSection: React.FC = () => {
  return (
    /* Height adjusted to 55vh - middle ground for better presence */
    <section className="relative h-[55vh] w-full flex items-center overflow-hidden font-sans">
      
      {/* 1. MAIN BACKGROUND IMAGE + OVERLAY */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/home/ManageHero.png')" }}
      >
        {/* Global Image Overlay - dark enough to make white text pop */}
        <div className="absolute inset-0 bg-black/40 z-0" />
      </div>

      {/* 2. SUBTLE CORNER GRADIENT & LIGHT BLUR */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-y-0 left-0 w-full md:w-2/5 bg-black/30 backdrop-blur-[1px] [mask-image:linear-gradient(to_right,black_20%,transparent)]" />
      </div>

      {/* 3. CONTENT LAYER */}
      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="relative max-w-xl">
          
          {/* Vertical Pink Line Accent */}
          <div className="absolute -left-6 top-0 h-full w-[2px] bg-pink-600" />

          {/* Small Title */}
          <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-3 drop-shadow-md">
            <span className="text-pink-600">MANAGEMENT</span> 
            <span className="text-white ml-2">OF COLLEGE</span>
          </h2>

          {/* Ghost Box - Moderate padding (p-5) for a balanced look */}
          <div className="border border-white/15 p-4 md:p-5 rounded-sm bg-black/5">
            <p className="text-sm md:text-base text-white leading-relaxed font-medium italic drop-shadow-sm">
              Our administrative framework is dedicated to optimizing campus 
              operations and academic workflows. We ensure excellence through 
              strategic resource planning and institutional growth.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;