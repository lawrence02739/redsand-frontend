'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const publicRoutes = ['/', '/properties', '/login', '/register'];
  const isPublic = publicRoutes.includes(pathname || '') || pathname?.startsWith('/property/');

  if (!isPublic) return null;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A] text-gray-400 border-t border-gray-800 py-4">
      <div className="container-custom text-center text-sm">@footer</div>
    </footer>
  );
}
