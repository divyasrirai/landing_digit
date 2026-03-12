'use client';

import React from 'react';

/**
 * CafeteriaSection Component
 * Maintains the same responsive design while highlighting campus dining.
 */
export default function CafeteriaSection() {
  const content = {
    body: "The Digit College Cafeteria is more than just a place to eat—it's the social hub of our campus. We offer a diverse range of nutritious, hygienically prepared meals that cater to various palates and dietary preferences. From quick snacks between lectures to hearty traditional meals, our facility ensures students stay fueled and energized. With its modern seating, vibrant ambiance, and focus on health and cleanliness, the cafeteria provides the perfect setting for students to unwind, brainstorm ideas, and build lasting friendships over great food.",
  };

  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      {/* Maintains your original responsive padding: 
          px-4 (mobile), md:px-8 (tablets), lg:px-12 (desktops)
      */}
      <p className="text-lg leading-relaxed text-justify text-slate-700">
        {content.body}
      </p>
    </section>
  );
}