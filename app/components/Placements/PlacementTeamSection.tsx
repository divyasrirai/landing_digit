'use client';

import React from "react";

export default function AcaCal() {

  const content = {
    body: "The Academic Calendar at Digit College is carefully structured to balance academic excellence with student development. Each academic year is organized into two primary semesters featuring lecture periods, mid-term assessments, and final examinations. Beyond academics, the calendar also highlights institutional holidays, cultural celebrations, technical symposiums, and student engagement activities. Students are encouraged to review the schedule regularly to stay informed about important deadlines, project submissions, and examination timelines, ensuring a well-planned and successful academic journey."
  };

  return (
    <section className="relative py-16 px-4 md:px-8 lg:px-12 w-full">

      {/* subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white -z-10" />

      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Academic Calendar & <span className="text-emerald-700">Schedules</span>
          </h2>

          {/* accent divider */}
          <div className="mt-3 h-[3px] w-16 bg-emerald-600 rounded-full transition-all duration-500 hover:w-28" />
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8 transition-all duration-300 hover:shadow-md">

          <p className="text-lg leading-relaxed text-justify text-slate-700">
            {content.body}
          </p>

        </div>

      </div>

    </section>
  );
}