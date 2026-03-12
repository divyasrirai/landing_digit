"use client";

import React from 'react';
import { Users, MapPin } from 'lucide-react';

const digitHostelData = [
  { id: 1, campus: 'DIGIT Central Hub', name: 'Girls Hostel – Kamala Nehru', occupancy: 450, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
  { id: 2, campus: 'DIGIT Central Hub', name: 'Girls Hostel – Saraswathi', occupancy: 232, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
  { id: 3, campus: 'DIGIT Central Hub', name: 'Girls Hostel – Gayathri', occupancy: 300, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
  { id: 4, campus: 'DIGIT Regional A', name: 'Girls Hostel', occupancy: 550, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
  { id: 5, campus: 'DIGIT Regional B', name: 'Girls Hostel', occupancy: 400, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
  { id: 6, campus: 'DIGIT Regional C', name: 'Girls Hostel', occupancy: 270, facilities: 'TV Hall, Dining Hall, Gymnasium, Computer Room, Reading Room' },
];

export default function DigitHostelPortalDark() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <div className="mb-10 border-l-4 border-white pl-6">
          <h1 className="text-4xl font-black text-white mb-2">DIGIT Hostel Infrastructure</h1>
          <p className="text-slate-400 text-lg">Centralized residential capacity and facility oversight module.</p>
        </div>

        {/* Table Section */}
        <div className="bg-black rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white text-black">
                  <th className="p-6 font-bold uppercase tracking-wider text-sm">Location</th>
                  <th className="p-6 font-bold uppercase tracking-wider text-sm">Hostel Unit</th>
                  <th className="p-6 font-bold uppercase tracking-wider text-sm">Capacity</th>
                  <th className="p-6 font-bold uppercase tracking-wider text-sm">Amenities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {digitHostelData.map((hostel) => (
                  <tr key={hostel.id} className="hover:bg-slate-900 transition-colors">
                    <td className="p-6 font-medium flex items-center gap-2">
                      <MapPin size={16} className="text-white" />
                      {hostel.campus}
                    </td>
                    <td className="p-6 font-bold">{hostel.name}</td>
                    <td className="p-6">
                        <span className="flex items-center gap-2 font-mono font-bold text-black bg-white w-fit px-3 py-1 rounded-lg">
                            <Users size={16}/> {hostel.occupancy}
                        </span>
                    </td>
                    <td className="p-6 text-sm text-slate-400 max-w-sm">{hostel.facilities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}