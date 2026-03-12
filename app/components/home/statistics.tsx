"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion';

const Counter = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 40, stiffness: 70 });
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) ref.current.textContent = Math.floor(latest).toLocaleString();
    });
  }, [springValue]);

  return <span ref={ref} className="tabular-nums">0</span>;
};

export default function DigitStatsGrid() {
  const [hoverRect, setHoverRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const stats = [
    { label: "CSAT", value: 90, suffix: "%", desc: "User Satisfaction" },
    { label: "Courses", value: 30, suffix: "+", desc: "Expert Modules" },
    { label: "Learners", value: 5000, suffix: "+", desc: "Active Community" },
    { label: "Experts", value: 50, suffix: "+", desc: "World-class Mentors" },
  ];

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();

    if (containerRect) {
      setHoverRect({
        left: rect.left - containerRect.left,
        top: rect.top - containerRect.top,
        width: rect.width,
        height: rect.height,
      });
    }
  };

  return (
    <section className="bg-white py-24 px-4 sm:px-8 flex justify-center items-center">
      <div className="max-w-6xl w-full">
        
        {/* Decorative Top Label */}
        <div className="flex justify-between items-end mb-6 px-2">
          <div>
            <span className="text-[10px] font-bold tracking-[0.5em] text-zinc-400 uppercase">Analytics Engine v2.0</span>
            <h2 className="text-2xl font-black text-black tracking-tighter">
              DIGIT <span className="text-[#00d1ff] italic">INNOVATIONS</span>
            </h2>
          </div>
          <div className="hidden md:block h-[1px] flex-1 mx-8 bg-zinc-100 mb-2" />
          <div className="text-right">
            <span className="text-[10px] font-mono text-zinc-400">EST. 2024 // 001-ALPHA</span>
          </div>
        </div>

        {/* THE MAIN BOX */}
        <div 
          ref={containerRef}
          className="relative grid grid-cols-2 lg:grid-cols-4 bg-[#0a0a0a] rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-zinc-800 p-1"
          onMouseLeave={() => setHoverRect(null)}
        >
          {/* Inner Border Ring */}
          <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none z-20" />

          {/* THE TRAVELING BACKGROUND */}
          <motion.div
            initial={false}
            animate={{
              opacity: hoverRect ? 1 : 0,
              x: hoverRect?.left || 0,
              y: hoverRect?.top || 0,
              width: hoverRect?.width || 0,
              height: hoverRect?.height || 0,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="absolute z-0 bg-gradient-to-br from-[#00d1ff]/[0.15] to-transparent border border-[#00d1ff]/30 rounded-lg shadow-[0_0_30px_rgba(0,209,255,0.1)]"
          />

          {stats.map((stat, index) => (
            <div
              key={index}
              onMouseEnter={handleMouseEnter}
              className="relative z-10 p-10 md:p-14 border border-transparent cursor-crosshair group transition-all duration-300"
            >
              {/* Stat Number with Glow on Hover */}
              <div className="flex flex-col">
                <span className="text-xs font-mono text-zinc-600 group-hover:text-[#00d1ff] transition-colors mb-2">
                  0{index + 1} //
                </span>
                
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-7xl font-light text-white tracking-tighter group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all">
                    <Counter value={stat.value} />
                  </span>
                  <span className="text-2xl font-black text-[#00d1ff]">{stat.suffix}</span>
                </div>
              </div>

              {/* Description Tag */}
              <div className="mt-6">
                <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase group-hover:text-zinc-300 transition-colors">
                  {stat.label}
                </p>
                <p className="text-[10px] text-zinc-700 font-medium mt-1 group-hover:text-zinc-500">
                  {stat.desc}
                </p>
              </div>

              {/* Animated Bottom Bar */}
              <div className="absolute bottom-4 left-10 right-10 h-[2px] bg-zinc-900 overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 1 }}
                  className="h-full w-full bg-[#ff6b00]"
                />
              </div>

              {/* Tech Corner Brace */}
              <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-zinc-800 group-hover:border-[#00d1ff] transition-colors" />
            </div>
          ))}
        </div>
        
        {/* Bottom Shadow Bleed */}
        <div className="w-[80%] h-4 bg-[#00d1ff]/10 blur-[60px] mx-auto mt-[-10px] rounded-full" />
      </div>
    </section>
  );
}