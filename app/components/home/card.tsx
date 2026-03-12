import React from 'react';
import Image from 'next/image';

const ContactHero = () => {
  return (
    <section className="relative w-full h-[40vh] min-h-[350px] flex items-center overflow-hidden bg-[#020617]">
      {/* Background Image */}
      <Image
        src="/home/contact.jpg"
        alt="Customer Support Office"
        fill
        priority
        quality={100}
        className="object-cover object-center"
      />

      {/* Sophisticated Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#020617] via-[#020617]/85 to-transparent" />

      {/* Content Area */}
      <div className="relative z-20 container mx-auto px-6 md:px-12">
        <div className="max-w-xl">
          {/* Smaller Accent Line */}
          <div className="w-8 h-1 bg-indigo-500 mb-4 rounded-full" />
          
          {/* Reduced Heading Size */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
            Get In <span className="text-indigo-500">Touch</span>
          </h1>
          
          {/* Compact Paragraph */}
          <p className="text-slate-300 text-base md:text-lg leading-snug max-w-md font-light">
            Our team is online and ready to help. Reach out for support 
            or project collaborations.
          </p>
        </div>
      </div>
      
      {/* Bottom Blend */}
      <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-[#020617] to-transparent z-20" />
    </section>
  );
};

export default ContactHero;