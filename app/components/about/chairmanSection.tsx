import React from 'react';
import { User, Award } from 'lucide-react'; // Added Award for variety

const ChairmanSection = () => {
  return (
    <section className="relative max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden">
      
      {/* LEFT SIDE: CONTENT */}
      <div className="flex-1 space-y-8 z-10 w-full">
        <div className="space-y-3">
          <h3 className="text-blue-600 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
            Leadership
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-[1.1]">
            College Chairman
          </h2>
        </div>

        {/* Content 3 Lines */}
        <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-blue-500 pl-6 italic max-w-xl">
          "Empowering the next generation of innovators through excellence in education 
          and a commitment to holistic development. We don't just build careers; 
          we build the future leaders of our global society."
        </p>

        {/* ICON + TITLE BOX - Fixed Visibility */}
        <div className="group flex items-center gap-5 p-5 rounded-2xl bg-white shadow-lg shadow-slate-200/50 border border-slate-100 
                        hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer min-w-[280px] w-fit">
          
          {/* Icon Container */}
          <div className="flex-shrink-0 p-4 bg-blue-50 rounded-xl group-hover:bg-blue-600 group-hover:rotate-12 transition-all duration-500">
            <User className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
          </div>

          {/* Text Container - Forced Visibility */}
          <div className="flex flex-col justify-center pr-4">
            <h4 className="font-black text-xl text-slate-800 group-hover:text-black-600 transition-colors duration-300 whitespace-nowrap">
              Dr. Harrison Reed
            </h4>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mt-0.5">
              Founding Chairman
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: IMAGE WITH EFFECTS */}
      <div className="flex-1 relative group w-full">
        {/* Background Decorative Element */}
        <div className="absolute -inset-4 bg-blue-400 rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
        
        <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-700 hover:scale-[1.01] hover:-rotate-1">
          <img
            src="/home/chairman.png" 
            alt="College Chairman"
            className="w-full h-[500px] object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
          />
          
          {/* Glassmorphism Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        
        {/* Floating Badge */}
        <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-2xl border border-slate-50 hidden lg:flex flex-col items-center justify-center min-w-[120px]
                        animate-bounce hover:animate-none transition-all duration-300">
          <span className="text-blue-600 font-black text-3xl">25+</span>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Years of Impact</p>
        </div>
      </div>

    </section>
  );
};

export default ChairmanSection;