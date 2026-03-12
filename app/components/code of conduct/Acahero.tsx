import React from 'react';

const Acahero = () => {
  return (
    <div className="relative w-full overflow-hidden bg-slate-900">
      {/* 1. Background Image - Height increased slightly */}
      <div className="absolute inset-0 z-0 h-full w-full max-h-[450px] md:max-h-[500px]">
        <img
          src="/home/code of conduct.png" 
          alt="Community background"
          className="h-full w-full object-cover object-center"
        />
        {/* 2. Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" 
          aria-hidden="true"
        />
      </div>

      {/* 3. Content Container - Increased py (padding-top/bottom) for more height */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Side Content */}
          <div className="max-w-2xl lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 ring-1 ring-indigo-500/30">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M16 16c0-3.314-1.79-6-4-6s-4 2.686-4 6" />
                  <rect width="20" height="2" x="2" y="16" rx="1" />
                  <path d="M12 2v8" />
                  <path d="M12 18v4" />
                  <path d="M12 12h.01" />
                </svg>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400">
                Community Standards
              </span>
            </div>
            
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Code of Conduct
            </h1>
            
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300">
              We are committed to providing a friendly, safe, and welcoming environment for all. 
              This document outlines our expectations for participant behavior and the 
              consequences for unacceptable behavior.
            </p>
          </div>

          {/* Right Side remains empty for alignment */}
          <div className="hidden lg:block lg:col-span-4"></div>
        </div>
      </div>
    </div>
  );
};

export default Acahero;