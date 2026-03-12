'use client';

import React from 'react';

/**
 * AntiRaggingSection Component
 * Maintains the same responsive design while outlining the campus safety policy.
 */
export default function RagCon() {
  const content = {
    body: "Digit College maintains a strict zero-tolerance policy toward ragging in any form. We are committed to providing a safe, respectful, and inclusive environment where every student can pursue their education without fear or intimidation. In compliance with statutory regulations, our campus is monitored by a dedicated Anti-Ragging Committee and Vigilance Squad. Any act of indiscipline, whether physical, verbal, or psychological, is met with immediate and stringent disciplinary action. We believe that a healthy campus culture is built on mutual respect, and we empower our students to report any grievances through our 24/7 confidential helpline.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <h2 className="text-2xl font-bold mb-4 text-red-700">Anti-Ragging Policy</h2>
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}