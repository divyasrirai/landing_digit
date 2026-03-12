'use client';

import React from 'react';

/**
 * LibraryContentSection Component
 */
export default function LibraryContentSection() {
  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-24 bg-white">
      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .shimmer-effect {
          position: relative;
          overflow: hidden;
        }
        .shimmer-effect::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: 0.5s;
        }
        .shimmer-effect:hover::after {
          left: 100%;
        }
      `}</style>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 lg:gap-16 items-center">
        
        {/* Left Side: Image Container */}
        <div className="w-full md:w-1/3 shrink-0">
          <div className="aspect-square bg-slate-200 rounded-2xl overflow-hidden shadow-lg animate-float shimmer-effect cursor-pointer">
            <img 
              src="/images/lib1.jpg" 
              alt="University Library" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full md:w-2/3 self-start">
          <h2 className="text-3xl font-bold mb-8 text-slate-900">The University Library Hub</h2>
          
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-slate-700">
              The university library serves as a central academic hub, providing students with essential 
              resources and specialized spaces to support their learning journey. It offers 
              <strong> Quiet Study Zones</strong>, which are silent, distraction-free environments 
              specifically designed for deep individual focus and intensive reading.
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              For research needs, the <strong>Digital Commons</strong> provides high-speed access to 
              premium academic databases, e-journals, and peer-reviewed articles necessary for 
              high-level coursework. To support group work, <strong>Collaboration Suites</strong> 
              offer soundproofed meeting spaces equipped with whiteboards and digital displays for 
              team projects and brainstorming.
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              Finally, the library provides <strong>Expert Support</strong>, where professional 
              librarians offer guidance on research methodology, citation management, and 
              navigating complex scholarly archives to ensure students can effectively utilize 
              all available information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}