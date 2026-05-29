'use client';

import { useEffect, useMemo, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { propertyService } from '@/services';
import { Edit2, Trash2, Eye, PlusCircle, Search, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types';

export default function MyPropertiesPage() {
  const [myProperties, setMyProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMine = async () => {
    try {
      const data = await propertyService.getMine();
      setMyProperties(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch your properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchMine();
  }, []);

  const filteredProperties = useMemo(() => {
    const q = search.toLowerCase();
    return myProperties.filter((property) =>
      property.title.toLowerCase().includes(q) || property.city.toLowerCase().includes(q)
    );
  }, [myProperties, search]);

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
      <div className="space-y-8">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search my listings..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-xl text-sm focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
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
        <div className="grid grid-cols-1 gap-6">
          {filteredProperties.map((property) => (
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
                      <span>{property.city}, UAE</span>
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
        </div>
        {loading && <p className="text-sm text-gray-500">Loading properties...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!loading && !error && filteredProperties.length === 0 && (
          <p className="text-sm text-gray-500">No properties found.</p>
        )}
      </div>
    </DashboardShell>
  );
}
