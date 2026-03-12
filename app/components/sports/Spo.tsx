"use client";

import React from 'react';
import { Trophy, Calendar, MapPin, Users, Medal, Star } from 'lucide-react';

const EVENTS = [
  { title: "Inter-College Cricket", winner: "Dept of EEE", date: "Feb 2026", loc: "Main Ground", icon: <Trophy size={20} /> },
  { title: "Basketball League", winner: "Team Titans", date: "Jan 2026", loc: "Indoor Court", icon: <Users size={20} /> },
  { title: "Badminton Open", winner: "Rahul & Team", date: "Jan 2026", loc: "Sports Complex", icon: <Medal size={20} /> },
  { title: "Annual Marathon", winner: "Athletics Dept", date: "Dec 2025", loc: "Campus Road", icon: <Star size={20} /> },
  { title: "Table Tennis Cup", winner: "Mechanical Eng", date: "Dec 2025", loc: "Student Center", icon: <Trophy size={20} /> },
  { title: "Chess Tournament", winner: "Computer Science", date: "Nov 2025", loc: "Library Hall", icon: <Medal size={20} /> },
];

export default function SportsGrid() {
  return (
    <section className="bg-[#05070A] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((event, i) => (
            <div
              key={i}
              className="group relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Subtle accent light */}
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-2xl bg-white/5 text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                  {event.icon}
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-blue-300">
                  {event.date}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {event.title}
              </h3>
              <p className="text-sm text-slate-400 mb-6 flex items-center gap-2">
                <span className="text-white font-semibold">Winner:</span> {event.winner}
              </p>

              <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wider">
                <MapPin size={12} /> {event.loc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}