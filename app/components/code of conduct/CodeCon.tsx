'use client';

import React from 'react';

/**
 * CodeCon Component
 * Maintains the same responsive design while outlining the institutional code of conduct.
 */
export default function CodeCon() {
  const content = {
    body: "Digit College is dedicated to maintaining an environment where discipline and academic integrity are paramount. Our Code of Conduct serves as the foundation for a respectful and professional campus culture. All students are expected to uphold the highest standards of personal behavior, including punctuality, regular attendance, and respect for both peers and faculty. Any form of academic dishonesty, damage to institutional property, or disruptive behavior is strictly prohibited. By adhering to these guidelines, students contribute to a harmonious learning atmosphere that prepares them for the ethical demands of their future careers.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <h2 className="text-2xl font-bold mb-4 text-slate-900 border-b-2 border-slate-200 pb-2">
        Student Code of Conduct
      </h2>
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}