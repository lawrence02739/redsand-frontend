'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Home as HomeIcon,
  MessageSquare,
  PlusCircle,
  User,
  X,
  LogOut
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
    if (onClose) onClose();
  };

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/my-properties', label: 'My Properties', icon: HomeIcon },
    { href: '/inquiries', label: 'Inquiries', icon: MessageSquare },
    { href: '/add-property', label: 'Add Property', icon: PlusCircle },
  ];

  // const bottomLinks = [
  //   { href: '/profile', label: 'Profile', icon: User },
  // ];

  return (
    <div className="flex flex-col h-full bg-black dark:bg-zinc-900 border-r border-gray-100 dark:border-zinc-800 w-full md:w-64">
      <div className="p-6 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#B11226] rounded flex items-center justify-center">
            <HomeIcon className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Redsands</span>
        </Link>
        {/* <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dashboard</h2> */}
        <button onClick={onClose} className="md:hidden">
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={cn(
              "flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold transition-all group",
              pathname === link.href
                ? "bg-[#B11226] text-white shadow-lg shadow-red-900/20"
                : "text-gray-500 hover:text-[#B11226] hover:bg-red-50 dark:hover:bg-red-900/10"
            )}
          >
            <link.icon className={cn("w-5 h-5", pathname === link.href ? "text-white" : "text-gray-400 group-hover:text-[#B11226]")} />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-gray-100 dark:border-zinc-800">
        <div className="space-y-1">
          {/* {bottomLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all group",
                pathname === link.href
                  ? "bg-gray-100 dark:bg-zinc-800 text-[#B11226]"
                  : "text-gray-500 hover:text-[#B11226] hover:bg-gray-50 dark:hover:bg-zinc-800"
              )}
            >
              <link.icon className={cn("w-5 h-5", pathname === link.href ? "text-[#B11226]" : "text-gray-400 group-hover:text-[#B11226]")} />
              <span>{link.label}</span>
            </Link>
          ))} */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all text-gray-400 hover:text-[#B11226] hover:bg-red-50 dark:hover:bg-red-900/10"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* <div className="mt-6 p-4 bg-[#B11226] rounded-2xl text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-white/20 rounded-full -mr-8 -mt-8"></div>
          <p className="text-xs font-bold uppercase opacity-80 mb-1">Upgrade Plans</p>
          <p className="text-sm font-black mb-3 leading-tight">Get more exposure for your listings</p>
          <button className="text-xs bg-white text-[#B11226] px-3 py-1.5 rounded-lg font-bold">Pro Plan</button>
        </div> */}
      </div>
    </div>
  );
}
