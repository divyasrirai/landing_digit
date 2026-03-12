'use client';

import React from 'react';

/**
 * BusServiceSection Component
 */
export default function BusServiceSection() {
  return (
    <section className="py-12 px-4 md:px-8 lg:px-12 w-full text-left text-slate-800">
      <h2 className="text-2xl font-bold mb-4">Ride with Ease: Your Campus Bus Service</h2>
      
      <p className="text-lg leading-relaxed text-justify text-slate-700 mb-6">
        Navigating campus life just got smoother. We are pleased to provide all enrolled students with reliable, convenient, and safe Campus Bus Services. Whether you are rushing to an early morning lecture or heading to the cafeteria for a well-deserved break, we ensure you get where you need to be on time.
      </p>

      {/* Image moved to the left, text will wrap around it */}
      <figure className="my-2 mr-6 mb-4 float-left">
        <img 
          src="/images/bus.jpg" 
          alt="Campus Bus Service" 
          className="w-full max-w-xs h-auto rounded-lg shadow-md"
        />
      </figure>

      <h3 className="text-xl font-semibold mb-2">Why Ride the Campus Bus?</h3>
      <ul className="list-disc pl-5 mb-6 space-y-2">
        <li><strong>Convenience:</strong> Multiple pickup and drop-off points located near major campus hubs, including the library, faculty buildings, and the cafeteria.</li>
        <li><strong>Reliability:</strong> Frequent, scheduled routes designed to align with your academic timetable.</li>
        <li><strong>Safety & Comfort:</strong> Our fleet is well-maintained, hygienically cleaned, and operated by professional, friendly drivers.</li>
        <li><strong>Cost-Effective:</strong> Save on fuel, parking fees, and the stress of navigating campus traffic.</li>
      </ul>

      {/* New Library Transport Section */}
      <h3 className="text-xl font-semibold mb-2">Library & Study Transport</h3>
      <p className="text-lg text-slate-700 mb-4">
        Late-night study session? Our shuttle service includes dedicated stops at the main library entrance, ensuring safe and direct transport back to campus dormitories and residential zones until late evening.
      </p>

      <h3 className="text-xl font-semibold mb-2">How to Access the Service</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Eligibility:</strong> All currently enrolled students can utilize the service by simply presenting their valid College ID card upon boarding.</li>
        <li><strong>Stay Informed:</strong> Download the [Insert App Name/Link] to track bus locations in real-time and view updated route maps.</li>
        <li><strong>Schedule:</strong> Detailed route timings are posted on the official campus portal and at every designated bus shelter.</li>
      </ul>
    </section>
  );
}