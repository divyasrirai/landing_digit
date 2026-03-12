'use client';

import React from 'react';

/**
 * AcaCal Component
 * Maintains the same responsive design while outlining the college academic calendar.
 */
export default function AcaCal() {
  const content = {
    body: "The Academic Calendar at Digit College is meticulously structured to ensure a balanced approach to learning, assessment, and personal growth. Our academic year is divided into two primary semesters, each featuring dedicated periods for intensive lectures, mid-term evaluations, and final examinations. In addition to core curriculum timelines, the calendar highlights official institutional holidays, cultural fests, and technical symposiums. We encourage students to consult this schedule regularly to stay ahead of registration deadlines, project submissions, and preparatory breaks, ensuring a smooth and organized transition throughout their educational journey.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <h2 className="text-2xl font-bold mb-4 text-emerald-800 border-b-2 border-emerald-100 pb-2">
        Academic Calendar & Schedules
      </h2>
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}