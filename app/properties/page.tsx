'use client';

import { useState } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PropertyCard } from '@/components/property/PropertyCard';
import { useProperties } from '@/hooks/use-properties';

export default function PropertiesPage() {
  const { properties, loading } = useProperties();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || property.type === typeFilter;
    
    let matchesPrice = true;
    if (priceRange === 'Low') matchesPrice = property.price < 400000;
    if (priceRange === 'Mid') matchesPrice = property.price >= 400000 && property.price < 700000;
    if (priceRange === 'High') matchesPrice = property.price >= 700000;

    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="bg-gray-50 dark:bg-zinc-950 min-h-screen">
      {/* Header Section */}
      <section className="bg-white dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-zinc-800 pt-12 pb-24">
        <div className="container-custom">
          <h1 className="text-3xl font-extrabold mb-3">Find Your Space</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl mb-10">
            Explore our curated list of exclusive properties across the UAE. Use the filters to find exactly what you're looking for.
          </p>

          {/* Search and Filters Bar */}
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by city, title, or keywords..."
                className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all font-medium text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative group min-w-[150px]">
                <select
                  className="w-full appearance-none bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 font-medium cursor-pointer text-sm"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="All">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="House">House</option>
                  <option value="Condo">Condo</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4" />
              </div>

              <div className="relative group min-w-[150px]">
                <select
                  className="w-full appearance-none bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 font-medium cursor-pointer text-sm"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  <option value="All">Any Price</option>
                  <option value="Low">Under $400k</option>
                  <option value="Mid">$400k - $700k</option>
                  <option value="High">Over $700k</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4" />
              </div>

              <button className="bg-[#B11226] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8f0e1e] transition-all flex items-center justify-center space-x-2 text-sm">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              Showing <span className="text-gray-900 dark:text-white font-bold">{filteredProperties.length}</span> properties
            </p>
            <button className="flex items-center space-x-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-[#B11226] transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Sort by: Newest</span>
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B11226]"></div>
            </div>
          ) : filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-20 text-center shadow-sm">
              <div className="w-20 h-20 bg-gray-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold mb-2">No properties found</h2>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                We couldn't find any properties matching your current filters. Try adjusting your search term or filters.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setTypeFilter('All');
                  setPriceRange('All');
                }}
                className="mt-8 text-[#B11226] font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
