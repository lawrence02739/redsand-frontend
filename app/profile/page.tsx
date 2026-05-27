'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { useAuth } from '@/lib/auth-context';
import { authService } from '@/services';
import { User, Mail, Shield, MapPin, Camera } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<{ id: string; name: string; email: string; role?: string } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        setProfile(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to fetch profile');
      }
    };
    fetchProfile();
  }, []);

  const displayUser = profile || user;

  return (
    <DashboardShell title="My Profile">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Card */}
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-[#B11226] to-black relative"></div>
          <div className="px-10 pb-10 relative">
            <div className="flex flex-col md:flex-row md:items-end -mt-16 mb-8 gap-6">
              <div className="relative group">
                <div className="w-32 h-32 bg-white dark:bg-zinc-950 rounded-3xl p-1.5 shadow-2xl">
                  <div className="w-full h-full bg-[#B11226] rounded-2xl flex items-center justify-center text-white text-4xl font-black">
                    {displayUser?.name?.[0]?.toUpperCase()}
                  </div>
                </div>
                <button className="absolute bottom-2 right-2 p-2 bg-white dark:bg-zinc-800 rounded-lg shadow-lg hover:bg-gray-50 transition-all">
                  <Camera className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
              <div className="pb-2">
                <h2 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">{displayUser?.name}</h2>
                <p className="text-[#B11226] font-bold uppercase text-sm tracking-widest">{displayUser?.role || 'owner'} Account</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-50 dark:border-zinc-800">
               <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                     <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5 text-gray-400" />
                     </div>
                     <div>
                        <p className="text-xs font-black uppercase text-gray-400 tracking-wider">Email Address</p>
                        <p className="font-bold">{displayUser?.email}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                     <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Shield className="w-5 h-5 text-gray-400" />
                     </div>
                     <div>
                        <p className="text-xs font-black uppercase text-gray-400 tracking-wider">Security Status</p>
                        <p className="font-bold text-green-500 flex items-center gap-2">
                           Two-Factor Active <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        </p>
                     </div>
                  </div>
               </div>
               
               <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                     <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <MapPin className="w-5 h-5 text-gray-400" />
                     </div>
                     <div>
                        <p className="text-xs font-black uppercase text-gray-400 tracking-wider">Location</p>
                        <p className="font-bold">Dubai, UAE</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                     <div className="w-12 h-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <User className="w-5 h-5 text-gray-400" />
                     </div>
                     <div>
                        <p className="text-xs font-black uppercase text-gray-400 tracking-wider">Member Since</p>
                        <p className="font-bold">June 2023</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex justify-end pt-4">
           <button className="bg-black dark:bg-[#B11226] text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-900/10 uppercase tracking-widest text-xs">
              Edit Account Info
           </button>
        </div>
      </div>
    </DashboardShell>
  );
}
