'use client';

import React from 'react';

/**
 * RulesReg Component
 * Maintains the same responsive design while outlining official college rules and regulations.
 */
export default function RulesReg() {
  const content = {
    body: "Digit College is committed to maintaining an orderly and productive educational environment through a comprehensive set of rules and regulations. All students are required to adhere to the prescribed dress code, maintain a minimum attendance of 75% in all subjects, and carry their valid institutional ID cards at all times. The use of mobile phones in classrooms and laboratories is strictly regulated to ensure an undistracted learning experience. Any violation of campus protocols, including damage to property or non-compliance with faculty instructions, will be subject to disciplinary review. These regulations are designed to instill a sense of responsibility and professionalism, ensuring that our campus remains a space of mutual respect and academic focus.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <h2 className="text-2xl font-bold mb-4 text-slate-900 border-b-2 border-slate-300 pb-2">
        Rules & Regulations
      </h2>
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}