"use client";

import React from "react";

const AboutPlacementCell: React.FC = () => {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-600">
            About <span className="text-blue-600">Placement Cell</span>
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-5 rounded-full"></div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-10 lg:p-14 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            The Placement Cell plays a key role in guiding students towards
            successful professional careers. It serves as a bridge between
            students and the corporate world by organizing campus recruitment
            drives, industry interactions, and career development programs.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Through specialized training sessions, technical workshops,
            resume-building guidance, and mock interviews, the Placement Cell
            prepares students to confidently face recruitment processes and
            meet the expectations of modern employers.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            By collaborating with leading organizations and technology
            companies, the Placement Cell continuously creates valuable
            placement opportunities, helping students begin successful and
            rewarding professional careers.
          </p>

        </div>

      </div>
    </section>
  );
};

export default AboutPlacementCell;