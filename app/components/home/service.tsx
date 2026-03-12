import React from 'react';

// 1. Define Types
interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string; 
  hoverBg: string;  
  borderColor: string; 
}

const Services = () => {
  const services: ServiceItem[] = [
    {
      title: "Web Development",
      description: "High-performance, responsive websites built with the latest frameworks like React and Tailwind.",
      accentColor: "text-[#00AFEF]",
      hoverBg: "group-hover:bg-[#00AFEF]",
      borderColor: "hover:border-blue-500/50",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
      )
    },
    {
      title: "UI/UX Design",
      description: "Creating intuitive interfaces that provide meaningful and relevant experiences to users.",
      accentColor: "text-[#e27300]",
      hoverBg: "group-hover:bg-[#e27300]",
      borderColor: "hover:border-[#e27300]/50",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.5 1.5"/><path d="M7 11l5-5"/></svg>
      )
    },
    {
      title: "Digital Marketing",
      description: "Result-oriented strategies to boost your brand's presence and conversion rates across platforms.",
      accentColor: "text-blue-500",
      hoverBg: "group-hover:bg-blue-600",
      borderColor: "hover:border-blue-500/50",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.5-1 1-4c2 0 3 0 4.5 2z"/><path d="M12 15v5s1-.5 4-1c0-2 0-3-2-4.5z"/></svg>
      )
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      {/* Header */}
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Our Core Expertise</h2>
        <div className="w-20 h-1 bg-[#00AFEF] mx-auto"></div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index}
            className={`p-8 rounded-3xl border border-white/5 transition-all duration-300 group 
              ${service.borderColor} 
              bg-[rgba(255,255,255,0.03)] backdrop-blur-[10px]`}
          >
            {/* Icon Wrapper */}
            <div className={`w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${service.hoverBg}`}>
              <div className={`transition-colors duration-300 animate-bounce-slow ${service.accentColor} group-hover:text-white`}>
                {service.icon}
              </div>
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold text-white mb-3">
              {service.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* Adding a small global style block for the float animation only if needed */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes customFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: customFloat 3s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default Services;