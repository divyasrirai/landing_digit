import React from 'react';
import Image from 'next/image';

const AcademicHero: React.FC = () => {
  return (
    <section className="relative h-[40vh] w-full overflow-hidden bg-[#0a0a0a]">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/home/academic.png"
          alt="College Entrance and Students"
          fill
          priority
          /* Shifts image to hide sky while showing the entrance and people */
          style={{ objectPosition: '50% 22%' }}
          className="object-cover"
        />
        
        {/* Elegant Side Gradient: Darker on left for text, clear on right for people */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0c1a]/90 via-[#0a0c1a]/40 to-transparent" />
      </div>

      {/* Content Area */}
      <div className="relative z-10 container mx-auto h-full px-8 lg:px-20">
        <div className="flex h-full flex-col justify-center max-w-xl">
          
          {/* Label: Minimalist & Spaced */}
          <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.4em] text-blue-400">
            Institutional
          </span>

          {/* New Title Design: Smaller, refined, and using weight contrast */}
          <div className="relative">
            <h1 className="text-3xl md:text-4xl uppercase tracking-[0.1em] text-white leading-tight">
          
              <span className="font-black text-white">Academic Calendar</span>
            </h1>
            
     
            
          </div>

    
          
          
        </div>
      </div>
    </section>
  );
};

export default AcademicHero;