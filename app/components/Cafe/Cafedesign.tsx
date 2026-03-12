"use client";

import React from 'react';
import { motion } from 'framer-motion';

const MOMENTS = [
  { id: 1, title: "Serving Line", desc: "Energy of our peak hours.", img: "/images/can2.jpg" },
  { id: 2, title: "Communal Dining", desc: "Where students connect.", img: "/images/can1.jpg" },
  { id: 3, title: "Service Excellence", desc: "Efficient, clean standards.", img: "/images/can3.jpg" },
  { id: 4, title: "Friendly Staff", desc: "Quality nutrition service.", img: "/images/can4.jpg" },
];

export default function CompactCanteenGrid() {
  return (
    <section className="py-16 px-6 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-black text-white tracking-tighter">Campus Moments</h2>
          
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOMENTS.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-md border border-white/5 rounded-3xl p-5 hover:bg-white/10 transition-all duration-300"
            >
              {/* Dynamic Image Rendering */}
              <div className="aspect-square w-full rounded-2xl overflow-hidden mb-4 bg-white/5">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" 
                />
              </div>
              
              <div>
                <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}