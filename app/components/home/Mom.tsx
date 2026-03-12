import React from 'react';

// Types for easy future changes
interface MeetingMember {
  id: string;
  name: string;
  role: string;
  status: 'Present' | 'Absent' | 'Remote';
}

const MinutesOfMeeting = () => {
  // Centralized data for easy future updates
  const meta = {
    docType: "OFFICIAL MINUTES",
    refID: "ADM-2026-089",
    subject: "Strategic Infrastructure & Campus Expansion",
    date: "March 06, 2026",
    startTime: "09:00 AM",
    endTime: "11:30 AM",
    location: "Executive Hall A / Virtual Node 4"
  };

  const members: MeetingMember[] = [
    { id: '1', name: "Dr. Alistair Vance", role: "Principal", status: 'Present' },
    { id: '2', name: "Prof. Helena Reed", role: "HOD Computer Science", status: 'Present' },
    { id: '3', name: "Marcus Thorne", role: "Finance Director", status: 'Remote' },
    { id: '4', name: "Julian Solano", role: "Student Liaison", status: 'Present' },
  ];

  return (
    <div className="min-h-screen bg-[#050810] text-slate-300 font-sans p-6 lg:p-16 selection:bg-emerald-500/30">
      
      {/* High-End Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-500/5 blur-[160px] rounded-full translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-600/5 blur-[160px] rounded-full -translate-x-1/4 translate-y-1/4" />
      </div>

      <main className="max-w-6xl mx-auto relative z-10">
        
        {/* TOP INTERACTIVE SECTION: Meta & Time */}
        <div className="group relative mb-12 rounded-[2.5rem] bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-10 backdrop-blur-2xl transition-all duration-500 hover:border-emerald-500/40">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            
            <div className="space-y-6 flex-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold tracking-[0.3em] text-emerald-400 uppercase">{meta.docType}</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-tight group-hover:tracking-normal transition-all duration-700">
                {meta.subject}
              </h1>

              {/* Timing & Logistics Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/5">
                {[
                  { label: "Session Date", val: meta.date },
                  { label: "Interval", val: `${meta.startTime} - ${meta.endTime}` },
                  { label: "Reference", val: meta.refID },
                  { label: "Venue", val: meta.location },
                ].map((stat, i) => (
                  <div key={i} className="space-y-1 group/stat">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 group-hover/stat:text-emerald-400 transition-colors">{stat.label}</p>
                    <p className="text-sm font-semibold text-white">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* DOWNLOAD & ACTIONS */}
            <div className="flex flex-col gap-3 w-full lg:w-auto">
              <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold text-sm hover:bg-emerald-400 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 hover:shadow-[0_20px_40px_-10px_rgba(52,211,153,0.3)]">
                Export Records
              </button>
              <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all">
                Archive View
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Members & Points */}
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Members Column */}
          <section className="lg:col-span-1 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400/80 px-2">Attendance Board</h3>
            <div className="space-y-3">
              {members.map((member) => (
                <div key={member.id} className="group/card flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5 transition-all hover:bg-white/[0.07] hover:border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center border border-white/10 text-xs font-bold text-emerald-400 group-hover/card:scale-110 transition-transform">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-none">{member.name}</p>
                      <p className="text-[11px] text-slate-500 mt-1">{member.role}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] px-2 py-1 rounded-md border ${
                    member.status === 'Present' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5' : 'border-slate-700 text-slate-500'
                  }`}>
                    {member.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Points/Content Column */}
          <section className="lg:col-span-2 space-y-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400/80 px-2">Minutes Of Discussion</h3>
            {[1, 2].map((i) => (
              <div key={i} className="group relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-emerald-500/20 transition-all duration-500">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 group-hover:text-emerald-400 transition-all">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">Point {i}: Campus Digital Integration</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  The committee reviewed the final blueprint for the high-speed fiber backbone. Dr. Vance noted that the budget must account for 2027 scalability requirements.
                </p>
                <div className="mt-6 flex gap-4">
                   <div className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-mono text-slate-500">TAG: #INFRASTRUCTURE</div>
                   <div className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-mono text-slate-500">OWNER: ADMIN</div>
                </div>
              </div>
            ))}
          </section>

        </div>
      </main>
    </div>
  );
};

export default MinutesOfMeeting;