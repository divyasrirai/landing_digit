"use client";

import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hero-gradient { 
          background: radial-gradient(circle at center, #1e3a8a 0%, #050505 70%); 
        }

        .animate-float-hero { 
          animation: float 6s ease-in-out infinite; 
        }

        .animate-gradient-flow { 
          background-size: 200% auto;
          animation: flow 4s linear infinite; 
        }
      `}} />

      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
      >
        {/* Carbon Fibre Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left Content Side */}
          <div className={`transition-all duration-1000 delay-300 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              Engineering 
              <br/>
              {/* Removed ml-3 to keep the left edge perfectly flush */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e27300] via-[#00AFEF] to-[#e27300] animate-gradient-flow">
                Digital
              </span> Excellence
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
              We transform complex business challenges into seamless digital experiences using cutting-edge technology and human-centric design.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-[#00AFEF] hover:text-white transition-all transform hover:-translate-y-1">
                Explore Work
              </button>
              <button className="px-8 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image/Animation Side */}
          <div className={`hidden md:block relative transition-all duration-1000 delay-500 transform ${isLoaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="animate-float-hero">
              {/* Soft Blue Glow Background */}
              <div className="w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] absolute -top-10 -right-10"></div>
              
              {/* Main Image Container */}
              <div className="relative w-full max-w-lg ml-auto rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,175,239,0.3)] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop" 
                  alt="Internship Team Collaboration" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Badge Overlay */}
              <div className="absolute -bottom-6 -left-6 bg-[#00AFEF] p-5 rounded-xl shadow-2xl hidden lg:block border border-white/10">
                <p className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-2">Status: Active</p>
                <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                        <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                        <span className="w-2 h-2 bg-white/30 rounded-full"></span>
                        <span className="w-2 h-2 bg-white/30 rounded-full"></span>
                    </div>
                    <span className="text-white text-xs font-bold uppercase">Top Rated Provider</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Hero;