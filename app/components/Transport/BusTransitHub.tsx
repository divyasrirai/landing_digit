'use client';

import React from 'react';

const TransportSection = () => {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950" />

      <div className="relative max-w-6xl mx-auto px-8">
        <header className="mb-16">
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            Institutional Transport <br />
            <span className="text-indigo-400">Network & Logistics</span>
          </h2>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Card 1: Contact Details */}
          <div className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/10 p-10 rounded-[2rem] transition-all duration-700 hover:border-indigo-500/50 hover:bg-white/[0.04]">
            <h3 className="text-lg font-bold text-indigo-400 uppercase tracking-widest mb-8">Contact Authority</h3>
            <div className="space-y-8">
              {[
                { name: 'A. Vijay Kumar', role: 'Transport Coordinator', phone: '+91 9121177698' },
                { name: 'Mr. K. Thirmal Reddy', role: 'Transport Associate', phone: '+91 7780550400' }
              ].map((contact, i) => (
                <div key={i} className="flex flex-col gap-1 border-l-2 border-white/10 pl-6 group-hover:border-indigo-500 transition-colors duration-500">
                  <span className="text-xl font-medium text-white">{contact.name}</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wide">{contact.role}</span>
                  <span className="text-indigo-300 font-semibold mt-2">{contact.phone}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Schedule Info */}
          <div className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/10 p-10 rounded-[2rem] transition-all duration-700 hover:border-indigo-500/50 hover:bg-white/[0.04]">
            <h3 className="text-lg font-bold text-indigo-400 uppercase tracking-widest mb-8">Route Logistics</h3>
            <p className="text-slate-300 leading-relaxed mb-8">
              Our campus transit system serves major routes across the Hyderabad and Sangareddy regions, ensuring synchronized arrivals for all faculty and students.
            </p>
            <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5">
              <p className="text-white font-semibold mb-2">Public Transit Connection</p>
              <p className="text-slate-400 text-sm">Board at Jubilee Bus Station (JBS) for Narsapur, Medak, or Bodhan lines.</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .group:hover { transform: scale(1.01); }
      `}</style>
    </section>
  );
};

export default TransportSection;