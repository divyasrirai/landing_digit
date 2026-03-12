'use client';

import React from 'react';

/**
 * HostelSection Component
 * Adds subtle horizontal padding for better readability.
 */
export default function HostelSection() {
  const content = {
    body: "At Digit College of Engineering, we prioritize your comfort and academic success by providing separate, secure, and modern hostel facilities for men and women. Our campus residences are designed to foster a vibrant community atmosphere while ensuring a tranquil environment conducive to focused study and personal growth. Equipped with essential amenities and round-the-clock security, our hostels serve as a true home away from home for every student. Experience a seamless balance of convenience and camaraderie as you embark on your engineering journey with us.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Responsive padding: 
         px-4 (mobile)
         md:px-8 (tablets)
         lg:px-12 (desktop screens)
      */}
      <p className="text-lg leading-relaxed text-justify">
        {content.body}
      </p>
    </section>
  );
}