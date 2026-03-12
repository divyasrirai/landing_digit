"use client";

import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[40vh] flex items-center overflow-hidden">
      <Image 
        src="/home/sports.jpg"
        alt="State-of-the-art sports complex"
        fill
        /* Changed to 30% to focus higher up on the walls/structure, 
           cropping out the floor level. */
        className="object-cover object-[50%_30%]" 
        priority
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent z-0"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="border-l-8 border-orange-500 pl-6 py-2">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wide">
            Fuel Your Passion
          </h1>
          <p className="mt-4 text-gray-100 text-lg md:text-xl max-w-lg leading-relaxed">
            From competitive leagues to state-of-the-art fitness facilities, elevate your game on campus.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;