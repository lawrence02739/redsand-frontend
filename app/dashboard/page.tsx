'use client';

import { DashboardShell } from '@/components/layout/DashboardShell';
import { Calendar } from 'lucide-react';

export default function DashboardPage() {
  return (
    <DashboardShell title="Dashboard">
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm p-8 md:p-10">
        <h3 className="text-2xl font-black tracking-tight mb-2">Upcoming</h3>
        <p className="text-gray-500 mb-8">Your upcoming property events and viewing reminders.</p>
        <div className="space-y-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="relative pl-6 py-2 border-l-2 border-[#B11226] rounded-sm"
            >
              <p className="text-xs font-black text-[#B11226] uppercase mb-1">Tomorrow, 10:00 AM</p>
              <p className="font-bold text-sm">Property Viewing Appointment</p>
              <div className="flex items-center text-xs text-gray-400 mt-1">
                <Calendar className="w-3 h-3 mr-1" />
                <span>Dubai, UAE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
