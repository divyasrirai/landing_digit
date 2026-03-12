import React from 'react';
import Image from 'next/image';

const AdmissionHero: React.FC = () => {
  return (
    <section className="relative w-full h-[450px] flex items-center overflow-hidden bg-[#0a0a0a] font-sans">
      
      {/* 1. Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/home/admission.png"
          alt="University Campus"
          fill
          priority
          className="object-cover"
        />
        
        {/* Layer 1: Dark Tint (Uniform) */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Layer 2: Directional Gradient (Focuses on the left side text) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
        
        {/* Layer 3: Subtle Mesh/Noise Overlay (Optional "New Design" touch) */}
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      </div>

      {/* 2. Text Content */}
      <div className="relative z-10 container mx-auto px-8 md:px-16 lg:px-24">
        <div className="max-w-xl">
          
          <h1 className="text-white font-bold tracking-tight leading-tight mb-3 text-2xl md:text-3xl">
            Empower Your Future. <br />
            <span className="text-blue-400">Admissions 2026 Now Open.</span>
          </h1>

          <p className="text-gray-200 text-base md:text-lg font-normal leading-relaxed opacity-90">
            Join a community of innovators and global leaders. <br className="hidden md:block" />
            Our holistic process finds the visionaries of tomorrow.
          </p>

        </div>
      </div>

    </section>
  );
};

export default AdmissionHero;