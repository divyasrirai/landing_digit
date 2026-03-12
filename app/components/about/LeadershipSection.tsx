"use client";

import React, { useState } from 'react';

// Joint Kinetic Wheel with synchronized clockwise crawling outlines
const JointKineticWheel = () => (
  <div className="absolute -top-20 -right-20 opacity-[0.12] pointer-events-none select-none">
    <svg 
      width="400" 
      height="400" 
      viewBox="0 0 100 100" 
      className="text-slate-400"
    >
      <style>{`
        .outline-crawl {
          stroke-dasharray: 5;
          animation: clockwise-crawl 15s linear infinite;
        }
        @keyframes clockwise-crawl {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        .slow-rotation {
          transform-origin: center;
          animation: rotate-box 40s linear infinite;
        }
        @keyframes rotate-box {
          to { transform: rotate(360deg); }
        }
      `}</style>
      
      <g className="slow-rotation">
        {/* Outer Large Wheel */}
        <circle 
          cx="50" cy="50" r="48" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.15" 
          strokeDasharray="2,2"
        />
        <circle 
          cx="50" cy="50" r="42" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.6" 
          className="outline-crawl"
        />

        {/* Joint Connecting Spokes */}
        <path 
          d="M50 10 L50 90 M10 50 L90 50 M21.7 21.7 L78.3 78.3 M21.7 78.3 L78.3 21.7" 
          stroke="currentColor" 
          strokeWidth="0.1" 
          opacity="0.5"
        />

        {/* Inner Synchronized Wheel */}
        <circle 
          cx="50" cy="50" r="22" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.8" 
          className="outline-crawl"
        />
        <circle 
          cx="50" cy="50" r="18" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.2" 
          strokeDasharray="1,4"
        />
        
        {/* Center Hub */}
        <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.2" />
      </g>
    </svg>
  </div>
);

interface Leader {
  id: string;
  role: string;
  name: string;
  message: string[]; 
  image: string;
}

const leadershipData: Leader[] = [
  {
    id: 'principal',
    role: 'Principal',
    name: 'Dr. Elena Vance',
    message: [
      "At GDigit Engineering College, our academic philosophy is built upon the twin pillars of extreme rigor and relentless innovation. We have carefully curated an environment where every student's latent potential is not just recognized, but systematically nurtured through personalized mentorship and access to global research standards.",
      "Our commitment extends far beyond the traditional classroom walls. We are dedicated to ensuring our graduates emerge as technically proficient architects of change, equipped with the ethical grounding required to navigate and lead within the complex, rapidly shifting global technological landscape.",
      "We believe in building not just engineers, but leaders who will define the next century of progress. Through our interdisciplinary approach, we ensure that every student is prepared for the challenges of tomorrow."
    ],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'president',
    role: 'President',
    name: 'Dr. Arthur Sterling',
    message: [
      "As the President of GDigit, my vision is to redefine the traditional boundaries of technical education. We are not just building an institution; we are architecting an ecosystem where theoretical brilliance meets industrial grit. Our mission is to empower a generation that creates jobs through innovation.",
      "We have invested heavily in sustainable infrastructure and global research labs, ensuring that our students are working on solutions for the next century. My door is always open to ideas that challenge the status quo and push GDigit toward becoming a global beacon of excellence.",
      "The synergy between our board of governors and the student body is what makes us unique. We lead with empathy, transparency, and a relentless pursuit of perfection in everything we do."
    ],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'councillor',
    role: 'Councillor',
    name: 'Sarah Jenkins',
    message: [
      "In my capacity as Councillor, my primary focus is the holistic development and welfare of our student community. I believe that a student's success is not just measured by their GPA, but by their ability to lead, collaborate, and contribute ethically to society.",
      "We are committed to maintaining a transparent bridge between the administration and the students. Every policy we draft and every initiative we launch is designed to ensure that the student voice acts as the primary driver of institutional change.",
      "Our council works tirelessly to bring in diverse perspectives, fostering a campus culture where innovation is born out of inclusion and mutual respect."
    ],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'pro-councillor',
    role: 'Pro Councillor',
    name: 'Marcus Chen',
    message: [
      "Leadership at GDigit is about service and action. As Pro Councillor, I work closely with the student body to transform academic challenges into opportunities for growth. My focus is on decentralizing innovation—making sure every student has the tools to launch a project.",
      "We are currently rolling out new mentorship frameworks that pair senior students with industry veterans. This ensures that the transition from campus life to professional reality is seamless and impactful.",
      "My goal is to ensure that every student's journey at GDigit is marked by discovery, resilience, and a sense of belonging to a community of world-changers."
    ],
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'executive',
    role: 'Executive Member',
    name: 'Dr. Robert Hales',
    message: [
      "The Executive Committee is the strategic engine of GDigit. My role involves overseeing the long-term growth and global placement strategies of our institution. We are constantly analyzing global tech trends to ensure our curriculum stays ahead.",
      "We focus on 'Strategic Partnerships'—linking our labs with international research centers and tech giants. This gives our students access to high-stakes projects providing them with a massive competitive edge.",
      "By maintaining a lean and forward-thinking executive structure, we ensure that GDigit remains agile and responsive to the needs of the modern technological era."
    ],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'board',
    role: 'Board Member',
    name: 'Prof. Linda Wu',
    message: [
      "As a member of the Board, I am tasked with upholding the academic sanctity and institutional integrity of GDigit. We serve as the guardians of the college’s mission, ensuring that every decision aligns with our core values of excellence.",
      "Our board is comprised of thinkers and doers from diverse backgrounds, providing the oversight necessary to maintain our status as a premier engineering hub. We focus on faculty excellence and institutional growth.",
      "We take pride in the legacy we are building here. Every course offered is a testament to our commitment to shaping the future of engineering education."
    ],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
  }
];

const LeadershipSection = () => {
  const [activeTab, setActiveTab] = useState<Leader>(leadershipData[0]);

  return (
    <section className="min-h-screen bg-slate-950 py-12 px-6 flex items-center justify-center font-sans overflow-hidden">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.3s ease-out forwards; }
      `}</style>

      <div className="max-w-[1300px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT NAVIGATION - Increased spacing and padding */}
        <div className="lg:col-span-4 flex flex-col space-y-5">
          <div className="mb-4 pl-1">
            <h2 className="text-indigo-500 font-bold tracking-[0.25em] uppercase text-[10px] mb-2">Their Mesages</h2>
            <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            Our <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Leadership Team</span>
            </h1>
          </div>
          
          <div className="flex flex-col space-y-3">
            {leadershipData.map((member) => (
              <button
                key={member.id}
                onClick={() => setActiveTab(member)}
                className={`group relative flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 outline-none border
                  ${activeTab.id === member.id 
                    ? 'bg-indigo-600/10 border-indigo-500/50 text-white translate-x-3 shadow-[0_0_20px_rgba(79,70,229,0.1)]' 
                    : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10 hover:translate-x-1 hover:bg-white/[0.04]'}`}
              >
                <span className={`text-[11.5px] font-bold tracking-[0.15em] uppercase transition-all ${activeTab.id === member.id ? 'text-indigo-300' : 'group-hover:text-slate-200'}`}>
                  {member.role}
                </span>
                <div className={`w-2 h-2 rounded-full transition-all duration-500 ${activeTab.id === member.id ? 'bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.8)] scale-125' : 'bg-slate-800'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT CONTENT BOX */}
        <div className="lg:col-span-8 relative">
          <div className="relative bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl p-8 md:p-12 min-h-[580px]">
            
            <JointKineticWheel />

            <div key={activeTab.id} className="animate-fade-in relative z-10">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-10 mb-8 pb-8 border-b border-white/5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-2xl blur opacity-20" />
                  <img 
                    src={activeTab.image} 
                    alt={activeTab.name}
                    className="relative w-36 h-48 md:w-44 md:h-56 object-cover rounded-xl border border-white/20 shadow-2xl animate-scale-in"
                  />
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-md">
                    <p className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-[9px]">
                      {activeTab.role}
                    </p>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    {activeTab.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-8 bg-indigo-500/60" />
                    <p className="text-slate-500 font-medium italic text-[12px] tracking-widest uppercase">Institutional Authority</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <span className="text-8xl text-indigo-500/10 absolute -top-12 -left-10 font-serif select-none leading-none">“</span>
                <div className="space-y-5 relative z-10">
                  {activeTab.message.map((paragraph, index) => (
                    <p key={index} className="text-slate-300 text-[14px] md:text-[15.5px] font-light leading-relaxed text-justify md:pr-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* <div className="mt-10 flex flex-col items-end opacity-40">
                <div className="w-32 h-[1px] bg-slate-700 mb-2" />
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.25em] font-bold">Authenticated Message</p>
              </div> */}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;