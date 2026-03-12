"use client";

import React from "react";
import { Search, BookOpen, Code2, GraduationCap, Award } from "lucide-react";

const Process = () => {
  const steps = [
    {
      id: "01",
      title: "Assessment",
      description: "Evaluating current skills and setting clear milestones.",
      icon: <Search className="w-8 h-8 text-[#00AFEF]" />,
      hoverBorder: "group-hover:border-[#00AFEF]",
      hoverShadow: "group-hover:shadow-[0_0_30px_rgba(0,175,239,0.3)]",
    },
    {
      id: "02",
      title: "Curriculum",
      description: "Structured modules designed for deep mastery.",
      icon: <BookOpen className="w-8 h-8 text-[#e27300]" />,
      hoverBorder: "group-hover:border-[#e27300]",
      hoverShadow: "group-hover:shadow-[0_0_30px_rgba(226,115,0,0.3)]",
    },
    {
      id: "03",
      title: "Hands-on Lab",
      description: "Applying theory through real-world build scenarios.",
      icon: <Code2 className="w-8 h-8 text-[#00AFEF]" />,
      hoverBorder: "group-hover:border-[#00AFEF]",
      hoverShadow: "group-hover:shadow-[0_0_30px_rgba(0,175,239,0.3)]",
    },
    {
      id: "04",
      title: "Exam Prep",
      description: "Final reviews and mock certification testing.",
      icon: <GraduationCap className="w-8 h-8 text-[#e27300]" />,
      hoverBorder: "group-hover:border-[#e27300]",
      hoverShadow: "group-hover:shadow-[0_0_30px_rgba(226,115,0,0.3)]",
    },
    {
      id: "05",
      title: "Certification",
      description: "Official validation of your professional expertise.",
      icon: <Award className="w-8 h-8 text-white" />,
      isLast: true,
    },
  ];

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(8deg); }
        }
        @keyframes drift {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, -20px) rotate(-8deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes icon-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .bg-glass { 
          background: rgba(255, 255, 255, 0.03); 
          backdrop-filter: blur(10px); 
        }
        .animate-float-slow { animation: float-slow 8s infinite ease-in-out; }
        .animate-drift { animation: drift 12s infinite ease-in-out; }
        .animate-icon-float { animation: icon-float 3s ease-in-out infinite; }
      `,
        }}
      />

      <section
        id="process"
        className="py-24 bg-[#050505] relative overflow-hidden"
      >
        {/* Decorative Background Code Symbols */}
        <div className="absolute text-4xl md:text-5xl top-20 left-10 text-slate-400 opacity-5 font-mono pointer-events-none animate-float-slow">
          {"{}"}
        </div>

        <div className="absolute text-5xl md:text-6xl top-40 right-10 text-slate-400 opacity-5 font-mono pointer-events-none animate-drift">
          {"</>"}
        </div>

        <div className="absolute text-4xl md:text-5xl bottom-20 left-1/4 text-slate-400 opacity-5 font-mono pointer-events-none animate-drift">
          {"#"}
        </div>

        {/* Global Glow Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Header Section */}
          <div className="text-center mb-24">
            <h2 className="text-[#00AFEF] font-black tracking-[0.25em] uppercase text-xs mb-4">
              The Learning Path
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8">
              Certification{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-600">
                Roadmap
              </span>
            </h3>
            <div className="w-24 h-1.5 bg-gradient-to-r from-[#00AFEF] to-[#e27300] mx-auto rounded-full shadow-[0_0_15px_rgba(0,175,239,0.5)]"></div>
          </div>

          {/* Steps Horizontal Grid */}
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-16 md:gap-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center group"
              >
                {/* Connector Line */}
                {!step.isLast && (
                  <div className="hidden md:block absolute top-12 left-[calc(50%+48px)] w-[calc(100%-96px)] h-[1px] bg-gradient-to-r from-white/20 to-transparent z-0 transition-all duration-500 group-hover:from-[#00AFEF]/50" />
                )}

                {/* Step Box */}
                <div
                  className={`
                  w-24 h-24 rounded-2xl flex items-center justify-center mb-8 relative z-10 transition-all duration-500 
                  ${
                    step.isLast
                      ? "bg-[#00AFEF] shadow-[0_10px_40px_rgba(0,175,239,0.4)] border-none"
                      : "bg-glass border border-white/10"
                  } 
                  ${step.hoverBorder} ${step.hoverShadow} group-hover:-translate-y-3
                `}
                >
                  <div className="animate-icon-float">{step.icon}</div>

                  {/* Badge */}
                  <span
                    className={`
                    absolute -top-3 -right-3 w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[10px] font-black tracking-tighter
                    ${
                      step.isLast
                        ? "bg-white text-[#00AFEF]"
                        : "bg-[#111] text-white"
                    }
                  `}
                  >
                    {step.isLast ? "PASS" : step.id}
                  </span>
                </div>

                {/* Text */}
                <h4 className="text-xl font-bold text-white mb-3 transition-colors duration-300 group-hover:text-[#00AFEF] text-center">
                  {step.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed text-center max-w-[180px] px-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Process;