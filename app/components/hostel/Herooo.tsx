"use client";

import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[40vh] flex items-center overflow-hidden">
      {/* object-[50%_75%]: 
        50% = Horizontal center.
        75% = Vertical focus point (This pushes the sky out the top 
              and centers the building/gate structure in the view).
      */}
      <Image 
        src="/home/hostels.jpg"
        alt="Campus Hostel Entrance"
        fill
        className="object-cover object-[50%_75%]" 
        priority
      />
      
      {/* Gradient Overlay: 
        Keeps text readable on the left while preserving 
        visibility of the building and gate on the right.
      */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent z-0"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="border-l-8 border-blue-500 pl-6 py-2">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wide">
            Your Home Away From Home
          </h1>
          <p className="mt-4 text-gray-100 text-lg md:text-xl max-w-lg leading-relaxed">
            Premium amenities and a vibrant community waiting for you on campus.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;