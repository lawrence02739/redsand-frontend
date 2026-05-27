'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Home, LogIn, UserPlus, LayoutDashboard, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const publicRoutes = ['/', '/properties', '/login', '/register'];
  const isPublic = publicRoutes.includes(pathname || '') || pathname?.startsWith('/property/');

  if (!isPublic && isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    router.push('/properties');
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black text-white border-b border-gray-800">
      <div className="container-custom">
        <div className="h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 font-bold text-lg">
            <Home className="w-5 h-5 text-[#B11226]" />
            <span>Home</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="text-gray-300 hover:text-white text-sm font-medium flex items-center space-x-1.5">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <span className="text-sm text-gray-400">Hi, {user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-[#B11226] hover:bg-[#8f0e1e] px-4 py-2 rounded text-sm font-semibold transition-colors flex items-center space-x-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login" className="text-gray-300 hover:text-white text-sm font-medium flex items-center space-x-1.5">
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link href="/register" className="bg-[#B11226] hover:bg-[#8f0e1e] text-white px-4 py-2 rounded text-sm font-semibold flex items-center space-x-1.5">
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="px-2 py-1 rounded-md text-gray-300"
                  >
                    Dashboard
                  </Link>
                  <div className="px-2 text-sm text-gray-400">{user?.name}</div>
                  <button
                    onClick={handleLogout}
                    className="w-full bg-[#B11226] hover:bg-[#8f0e1e] px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-gray-800 text-white font-medium"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-[#B11226] text-white font-medium"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Register</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
