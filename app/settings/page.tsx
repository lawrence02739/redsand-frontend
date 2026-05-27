'use client';

import { DashboardShell } from '@/components/layout/DashboardShell';
import { Bell, Shield, Eye, Globe, Moon, Database } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardShell title="Platform Settings">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* Section: Account */}
           <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                 <Shield className="w-5 h-5 text-[#B11226]" />
                 <h3 className="font-black text-sm uppercase tracking-widest">Account & Security</h3>
              </div>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="font-bold">Two-Factor Auth</p>
                       <p className="text-xs text-gray-400">Added layer of security</p>
                    </div>
                    <div className="w-12 h-6 bg-[#B11226] rounded-full relative p-1 cursor-pointer">
                       <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                    </div>
                 </div>
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="font-bold">Public Profile</p>
                       <p className="text-xs text-gray-400">Allow others to see your listings</p>
                    </div>
                    <div className="w-12 h-6 bg-gray-200 dark:bg-zinc-800 rounded-full relative p-1 cursor-pointer">
                       <div className="w-4 h-4 bg-white rounded-full absolute left-1"></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Section: Notifications */}
           <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                 <Bell className="w-5 h-5 text-[#B11226]" />
                 <h3 className="font-black text-sm uppercase tracking-widest">Notifications</h3>
              </div>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="font-bold">Email Alerts</p>
                       <p className="text-xs text-gray-400">New inquiry notifications</p>
                    </div>
                    <div className="w-12 h-6 bg-[#B11226] rounded-full relative p-1 cursor-pointer">
                       <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                    </div>
                 </div>
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="font-bold">Desktop Push</p>
                       <p className="text-xs text-gray-400">Real-time browser notifications</p>
                    </div>
                    <div className="w-12 h-6 bg-gray-200 dark:bg-zinc-800 rounded-full relative p-1 cursor-pointer">
                       <div className="w-4 h-4 bg-white rounded-full absolute left-1"></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Section: Appearance */}
           <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                 <Moon className="w-5 h-5 text-[#B11226]" />
                 <h3 className="font-black text-sm uppercase tracking-widest">Appearance</h3>
              </div>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="font-bold">Dark Mode</p>
                       <p className="text-xs text-gray-400">System preference default</p>
                    </div>
                    <div className="w-12 h-6 bg-black rounded-full relative p-1 cursor-pointer">
                       <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Section: Data */}
           <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                 <Database className="w-5 h-5 text-[#B11226]" />
                 <h3 className="font-black text-sm uppercase tracking-widest">Data & Privacy</h3>
              </div>
              <p className="text-sm text-gray-500 mb-6 font-medium">Export your data or manage what you share with Redsands partners.</p>
              <button className="text-sm font-black text-[#B11226] uppercase tracking-wider hover:underline">Download Data Usage Report</button>
           </div>
        </div>
      </div>
    </DashboardShell>
  );
}
