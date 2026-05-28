import Link from 'next/link';
import { Bed, Bath, Maximize, MapPin, Heart } from 'lucide-react';
import { Property } from '@/types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  return (
    <div className={cn("group card bg-white dark:bg-zinc-900", className)}>
      <Link href={`/property/${property.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-[#B11226] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
            {property.type}
          </span>
          {property.status !== 'available' && (
            <span className="bg-gray-900/80 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm uppercase">
              {property.status}
            </span>
          )}
        </div>
        <button 
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white transition-all hover:text-[#B11226]"
          aria-label="Add to favorites"
        >
          <Heart className="w-5 h-5" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-12">
           <p className="text-white font-bold text-2xl">
             ${property.price.toLocaleString()}
           </p>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1.5 text-[#B11226]" />
          <span>{property.city}</span>
        </div>
        
        <Link href={`/property/${property.id}`}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-1 group-hover:text-[#B11226] transition-colors leading-tight">
            {property.title}
          </h3>
        </Link>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Bed className="w-5 h-5 mr-2 text-[#B11226]" />
            <span className="text-sm font-medium">{property.bedrooms} <span className="hidden sm:inline">Beds</span></span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Bath className="w-5 h-5 mr-2 text-[#B11226]" />
            <span className="text-sm font-medium">{property.bathrooms} <span className="hidden sm:inline">Baths</span></span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Maximize className="w-5 h-5 mr-2 text-[#B11226]" />
            <span className="text-sm font-medium">{property.area} <span className="hidden sm:inline">sqft</span></span>
          </div>
        </div>
        
        <div className="mt-6 flex gap-3">
            <Link 
                href={`/property/${property.id}`}
                className="flex-1 bg-zinc-900 dark:bg-zinc-800 text-white text-center py-3 rounded-lg font-semibold hover:bg-black transition-colors"
            >
                Details
            </Link>
            {/* <button className="flex-1 border-2 border-primary text-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all">
                Quick View
            </button> */}
        </div>
      </div>
    </div>
  );
}
