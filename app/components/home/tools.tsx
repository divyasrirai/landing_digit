"use client";

import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { BsDatabaseFill } from "react-icons/bs";

export default function Page() {
  return (
    <>
      {/* Animation */}
      <style jsx global>{`
        @keyframes subtleFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .animate-subtle {
          animation: subtleFloat 4s ease-in-out infinite;
        }
      `}</style>

      <section
        id="core-foundation"
        className="py-24 bg-[#050505] overflow-hidden"
      >
        {/* 🔥 Parent Group Added Here */}
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center group">
          
          {/* LEFT CONTENT */}
          <div className="z-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Core <span className="text-[#00AFEF]">Foundation</span>
            </h2>

            <p className="text-gray-400 text-lg mb-8 max-w-sm">
              Built on a stable, high-performance architecture. Hover here to
              explore the stack.
            </p>

            <div className="h-[1px] w-20 bg-white/20 group-hover:w-32 transition-all duration-500"></div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative h-[500px] w-full flex items-center justify-center">
            
            {/* Diamond Outer */}
            <div className="w-[360px] h-[360px] bg-[rgba(15,23,42,0.4)] backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] rotate-45 rounded-[40px] flex items-center justify-center p-5 transition-all duration-500">
              
              {/* Diamond Inner */}
              <div className="-rotate-45 flex flex-col justify-center items-center gap-8 w-full">

                {/* Row 1 */}
                <div className="flex justify-center items-center gap-9 w-full">
                  
                  <Icon label="React">
                    <FaReact className="text-[#61DAFB] text-xl" />
                  </Icon>

                  <Icon label="JavaScript" delay="0.4s">
                    <SiJavascript className="text-[#F7DF1E] text-xl" />
                  </Icon>
                </div>

                {/* Row 2 */}
                <div className="flex justify-center items-center gap-9 w-full">
                  
                  <Icon label="Node.js" delay="0.2s">
                    <FaNodeJs className="text-[#68A063] text-xl" />
                  </Icon>

                  <Icon label="Python" delay="0.6s">
                    <FaPython className="text-[#3776AB] text-xl" />
                  </Icon>

                  <Icon label="PostgreSQL" delay="0.1s">
                    <BsDatabaseFill className="text-white/50 text-lg" />
                  </Icon>
                </div>

                {/* Row 3 */}
                <div className="flex justify-center items-center gap-9 w-full">
                  
                  <Icon label="Docker" delay="0.3s">
                    <FaDocker className="text-[#2496ED] text-xl" />
                  </Icon>

                  <Icon label="Git" delay="0.5s">
                    <FaGitAlt className="text-[#F05032] text-xl" />
                  </Icon>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ✅ Reusable Icon Component */
type IconProps = {
  children: React.ReactNode;
  label: string;
  delay?: string;
};

function Icon({ children, label, delay }: IconProps) {
  return (
    <div
      className="relative w-12 h-12 bg-white/[0.03] border border-white/10 rounded-xl flex items-center justify-center animate-subtle"
      style={{ animationDelay: delay }}
    >
      {children}

      {/* 🔥 Now controlled by LEFT SIDE HOVER */}
      <span className="absolute -bottom-6 text-[9px] font-bold text-white uppercase tracking-wide opacity-0 transition duration-400 group-hover:opacity-100">
        {label}
      </span>
    </div>
  );
}
