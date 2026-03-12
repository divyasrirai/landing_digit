"use client";

import React from "react";
import { FaShieldAlt, FaBolt } from "react-icons/fa";

export default function Page() {
  return (
    <section
      id="why-us"
      className="py-24 bg-[#0a0a0a] text-white overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="group relative rounded-3xl p-12 bg-[#111111] border border-white/5 transition-all duration-500 hover:border-blue-500/30">
          
          {/* Radial Hover Glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at center, rgba(37, 99, 235, 0.05) 0%, transparent 70%)",
            }}
          ></div>

          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            
            {/* LEFT SIDE */}
            <div>
              <h2 className="text-4xl font-light tracking-tight mb-8">
                Why Partner{" "}
                <span className="text-[#00AFEF] font-medium">With Us?</span>
              </h2>

              <div className="space-y-10">
                
                {/* Item 1 */}
                <div className="flex items-start space-x-5 group/item">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover/item:border-blue-500/50 transition-colors duration-300">
                    <FaShieldAlt className="text-blue-400 text-lg" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Trust & Security
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                      We prioritize your data security and build long-term trust
                      through transparent processes.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start space-x-5 group/item">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover/item:border-blue-500/50 transition-colors duration-300">
                    <FaBolt className="text-blue-400 text-lg" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      Fast Implementation
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                      Agile methodologies that ensure quick turnaround times
                      without compromising quality.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative">
              
              {/* Vertical Divider */}
              <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-500/20 to-transparent hidden md:block"></div>

              {/* Testimonial Card */}
              <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm">
                <p className="text-gray-300 text-lg leading-relaxed mb-6 font-light">
                  "Digit It didn't just build our app; they{" "}
                  <span className="text-white font-normal">
                    redefined how we talk to our customers
                  </span>
                  . Their technical depth is unmatched."
                </p>

                <div className="flex items-center space-x-4">
                  
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/30"></div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>

                  <div>
                    <h5 className="font-bold text-white text-sm">
                      Sarah Jenkins
                    </h5>
                    <p className="text-xs text-[#00AFEF] uppercase tracking-widest font-bold">
                      CEO, TechFlow Global
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
