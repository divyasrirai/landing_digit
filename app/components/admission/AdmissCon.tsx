'use client';

import React from 'react';

/**
 * AdmissionsSection Component
 * Highlights the enrollment process and the value of joining the institution.
 */
export default function AdmissCon() {
  const content = {
    body: "Begin your journey at Digit College, where academic excellence meets real-world innovation. Our admissions process is designed to identify passionate individuals who are ready to challenge the status quo and excel in their chosen fields. We offer a wide range of undergraduate and postgraduate programs, supported by world-class faculty and state-of-the-art facilities. Whether you are looking to specialize in technology, business, or the arts, we provide a streamlined enrollment path and dedicated counseling to help you make the best choice for your future career. Join a community that values curiosity, diversity, and leadership.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <h2 className="text-2xl font-bold mb-4 text-blue-800">Admissions 2026-27</h2>
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}