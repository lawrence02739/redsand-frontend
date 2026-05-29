'use client';

import { useEffect, useMemo, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { propertyService } from '@/services';
import { Edit2, Trash2, Eye, PlusCircle, Search, MapPin, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types';

export default function MyPropertiesPage() {
  const [myProperties, setMyProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  // Filters
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [propertyType, setPropertyType] = useState<string>('');
  const [bedrooms, setBedrooms] = useState<string>('');
  const [bathrooms, setBathrooms] = useState<string>('');
  const [areaSqft, setAreaSqft] = useState<string>('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchMine = async () => {
    setLoading(true);
    try {
      const data = await propertyService.getMine({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearch,
        minPrice,
        maxPrice,
        propertyType,
        bedrooms,
        bathrooms,
        areaSqft
      });
      setMyProperties(data.properties);
      setTotalPages(data.pagination.totalPages);
      setTotalItems(data.pagination.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch your properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchMine();
  }, [currentPage, itemsPerPage, debouncedSearch]);

  const applyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
    fetchMine();
  };

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setPropertyType('');
    setBedrooms('');
    setBathrooms('');
    setAreaSqft('');
    setCurrentPage(1);
    setShowFilters(false);
    // fetchMine will be triggered by state updates if needed, but since we call it here directly it's better
    setTimeout(fetchMine, 0);
  };

  const handleDelete = async (id: string) => {
    try {
      await propertyService.delete(id);
      setMyProperties((prev) => prev.filter((item) => item.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete property');
    }
  };

  return (
    <DashboardShell title="My Properties">
      <div className="flex flex-col h-[calc(100vh-140px)]">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm">
          <div className="relative w-full sm:w-96 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search my listings..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-xl text-sm focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors h-full"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
              </button>

              {showFilters && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 p-4 z-50">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <select 
                        value={propertyType} 
                        onChange={e => setPropertyType(e.target.value)}
                        className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950"
                      >
                        <option value="">Property Type</option>
                        <option value="Apartment">Apartment</option>
                        <option value="House">House</option>
                        <option value="Villa">Villa</option>
                        <option value="Condo">Condo</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input type="number" placeholder="Min Price" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950" />
                      <input type="number" placeholder="Max Price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input type="number" placeholder="Bedrooms" value={bedrooms} onChange={e => setBedrooms(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950" />
                      <input type="number" placeholder="Bathrooms" value={bathrooms} onChange={e => setBathrooms(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950" />
                    </div>

                    <div>
                      <input type="number" placeholder="Min Area (Sqft)" value={areaSqft} onChange={e => setAreaSqft(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm bg-gray-50 dark:bg-zinc-950" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button onClick={resetFilters} className="flex-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Reset</button>
                      <button onClick={applyFilters} className="flex-1 px-4 py-2 text-sm text-white bg-[#0A6C74] rounded-lg hover:bg-teal-700 transition-colors">Apply</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <Link
            href="/add-property"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#B11226] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-900/10"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Property</span>
          </Link>
        </div>

        {/* Properties List */}
        <div className="flex-1 overflow-y-auto pr-2 mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-6">
          {myProperties.map((property) => (
            <div key={property.id} className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col md:flex-row group">
              <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
                <Image
                  src={property.images?.[0] || 'https://via.placeholder.com/640x400?text=Property'}
                  alt={property.title || "Property image"}
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-black uppercase bg-red-50 dark:bg-red-900/20 text-[#B11226] px-2 py-1 rounded">
                        {property.type}
                      </span>
                      <span className="text-[10px] font-black uppercase bg-green-50 dark:bg-green-900/20 text-green-600 px-2 py-1 rounded">
                        Active
                      </span>
                    </div>
                    <h3 className="text-xl font-black mb-2 tracking-tight">{property.title}</h3>
                    <div className="flex items-center text-gray-400 text-sm">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#B11226]" />
                      <span>{property.city}, IN</span>
                    </div>
                  </div>
                  <p className="text-2xl font-black text-[#B11226]">
                    ${property.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-gray-50 dark:border-zinc-800">
                  <div className="flex gap-6 text-sm text-gray-500 font-bold">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase">Inquiries</span>
                      <span>12 Total</span>
                    </div>
                    <div className="flex flex-col border-l border-gray-100 dark:border-zinc-800 pl-6">
                      <span className="text-[10px] text-gray-400 uppercase">Views</span>
                      <span>452 Total</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/property/${property.id}`}
                      className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors"
                      title="View Live"
                    >
                      <Eye className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </Link>
                    <Link
                      href={`/edit-property/${property.id}`}
                      className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group/edit"
                      title="Edit Listing"
                    >
                      <Edit2 className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover/edit:text-blue-600" />
                    </Link>
                    <button
                      onClick={() => handleDelete(property.id)}
                      className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group/delete"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover/delete:text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {loading && <p className="text-sm text-gray-500">Loading properties...</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {!loading && !error && myProperties.length === 0 && (
            <p className="text-sm text-gray-500">No properties found.</p>
          )}
        </div>
        </div>

        {/* Pagination */}
        {!loading && (
          <div className="mt-8">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 sm:mb-0">
              <span>Showing</span>
              <select 
                value={itemsPerPage} 
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-lg px-2 py-1 outline-none focus:ring-1 focus:ring-[#B11226]"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <span>per page</span>
            </div>
            
            <div className="text-sm text-gray-400 font-medium hidden md:block">
              Total {totalItems} properties
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-gray-400 hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#B11226] text-white font-bold text-sm shadow-md">
                {currentPage}
              </div>
              
              <button
                onClick={() => setCurrentPage(p => Math.min(Math.max(1, totalPages), p + 1))}
                disabled={currentPage >= Math.max(1, totalPages)}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-gray-400 hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
