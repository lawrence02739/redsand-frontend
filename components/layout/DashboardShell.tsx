'use client';
import { useState, ReactNode, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Menu, Search, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

interface DashboardShellProps {
  children: ReactNode;
  title: string;
}

export function DashboardShell({ children, title }: DashboardShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [mounted, isAuthenticated, loading, router]);

  if (!mounted || loading || !isAuthenticated) {
    return (
      <div className="flex bg-gray-50 dark:bg-zinc-950 min-h-screen">
        <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
          <Sidebar />
        </aside>
        <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
          <header className="h-20 bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800 px-6 flex items-center justify-between sticky top-0 z-40">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-black tracking-tight">{title}</h1>
            </div>
          </header>
          <div className="flex-1 flex justify-center items-center">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#B11226] rounded-full animate-spin"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50 dark:bg-zinc-950 min-h-screen">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
        <Sidebar />
      </aside>

      {/* Sidebar - Mobile */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-[60] flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative w-64 h-full animate-in slide-in-from-left duration-300">
            <Sidebar onClose={() => setIsSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Dashboard Header */}
        <header className="h-20 bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800 px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 hover:bg-gray-50 rounded-lg">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-black tracking-tight">{title}</h1>
          </div>

          <div className="flex items-center gap-4">
            {/* <div className="hidden lg:flex items-center relative mr-4">
                 <Search className="absolute left-3 w-4 h-4 text-gray-400" />
                 <input 
                    type="text" 
                    placeholder="Search dashboard..." 
                    className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#B11226]/50"
                 />
              </div> */}

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">{user?.name}</p>
                <p className="text-[10px] text-gray-400 uppercase font-black">{user?.role}</p>
              </div>
              <div className="w-10 h-10 bg-[#B11226] rounded-xl flex items-center justify-center shadow-lg shadow-red-900/10">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
