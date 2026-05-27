import Link from 'next/link';
import { Home, Search, Building2 } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center container-custom text-center">
      <div className="relative mb-8">
        <h1 className="text-[12rem] font-black text-gray-50 dark:text-zinc-900 leading-none">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-24 h-24 bg-[#B11226] rounded-3xl flex items-center justify-center shadow-2xl rotate-12">
              <Building2 className="w-12 h-12 text-white -rotate-12" />
           </div>
        </div>
      </div>
      
      <h2 className="text-4xl font-black mb-4 tracking-tight">Oops! Listing Not Found.</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg">
        The property or page you are looking for has been moved or doesn't exist anymore. Let's get you back on track.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          href="/" 
          className="flex items-center justify-center space-x-2 bg-[#B11226] text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-xl shadow-red-900/10"
        >
          <Home className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>
        <Link 
          href="/properties" 
          className="flex items-center justify-center space-x-2 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-gray-900 dark:text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all shadow-sm"
        >
          <Search className="w-5 h-5" />
          <span>Search Properties</span>
        </Link>
      </div>
    </div>
  );
}
