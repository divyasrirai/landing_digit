'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
// Updated icons to match your specific content
import { Smile, BookOpen, Users, GraduationCap } from 'lucide-react';

const stats = [
  { label: "CSAT", value: 90, suffix: "%", text: "text-web-pink", bg: "bg-web-pink", icon: Smile },
  { label: "Courses", value: 30, suffix: "+", text: "text-web-orange", bg: "bg-web-orange", icon: BookOpen },
  { label: "Learners", value: 5000, suffix: "+", text: "text-web-green", bg: "bg-web-green", icon: Users },
  { label: "Experts", value: 50, suffix: "+", text: "text-web-blue", bg: "bg-web-blue", icon: GraduationCap },
];

const ANIMATION_DURATION = 2;

function Counter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return Math.round(latest).toLocaleString() + suffix;
  });

  useEffect(() => {
    if (inView) {
      animate(count, value, { duration: ANIMATION_DURATION, ease: "easeInOut" });
    }
  }, [inView, count, value]);

  return <motion.span>{rounded}</motion.span>;
}

export default function ServiceStats() {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = circumference * 0.75;

  return (
    <section className="flex flex-wrap justify-center gap-16 py-20 bg-background">
      {stats.map((item, index) => {
        const containerRef = useRef(null);
        const isInView = useInView(containerRef, { once: true, margin: "-50px" });

        return (
          <motion.div 
            key={index} 
            ref={containerRef}
            className="relative w-48 h-48 flex items-center justify-center cursor-pointer group"
            initial="initial"
            whileHover="hover"
          >
            {/* Animated SVG Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-[110deg]" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r={radius}
                stroke="currentColor"
                strokeWidth="10"
                fill="transparent"
                className="text-white/10"
              />
              <motion.circle
                cx="100"
                cy="100"
                r={radius}
                stroke="currentColor"
                strokeWidth="10"
                fill="transparent"
                strokeLinecap="round"
                className={item.text}
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={isInView ? { strokeDasharray: `${strokeDash} ${circumference}` } : {}}
                transition={{ 
                    duration: ANIMATION_DURATION, 
                    delay: index * 0.1, 
                    ease: "easeInOut" 
                }}
              />
            </svg>

            {/* White Card Circle */}
            <motion.div 
              variants={{ initial: { scale: 1 }, hover: { scale: 1.05 } }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative z-10 w-36 h-36 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center px-4 text-center"
            >
              <span className={`text-[10px] font-black tracking-tighter leading-tight mb-1 uppercase ${item.text}`}>
                {item.label}
              </span>
              <span className={`text-3xl font-bold ${item.text}`}>
                <Counter value={item.value} suffix={item.suffix} inView={isInView} />
              </span>
            </motion.div>

            {/* Floating Icon Badge */}
            <motion.div 
              variants={{
                initial: { scale: 1, x: 0, y: 0 },
                hover: { scale: 1.2, x: -5, y: -5 }
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className={`absolute top-0 left-0 w-12 h-12 rounded-full border-2 border-white shadow-lg flex items-center justify-center z-20 ${item.bg}`}
            >
              <item.icon className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
        );
      })}
    </section>
  );
}