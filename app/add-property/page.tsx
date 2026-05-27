'use client';

import { useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { Home as HomeIcon, MapPin, DollarSign, Bed, Bath, Maximize } from 'lucide-react';
import { propertyService } from '@/services';
import { useRouter } from 'next/navigation';

export default function AddPropertyPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    address: '',
    propertyType: 'Villa',
    bedrooms: '',
    bathrooms: '',
    areaSqft: '',
    images: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await propertyService.create({
        title: form.title,
        description: form.description,
        price: Number(form.price),
        city: form.city,
        address: form.address,
        type: form.propertyType as 'Villa' | 'Apartment' | 'House' | 'Condo',
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        area: Number(form.areaSqft),
        images: form.images
          .split(',')
          .map((img) => img.trim())
          .filter(Boolean),
      });
      router.push('/my-properties');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to add property');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell title="List New Property">
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto space-y-8 pb-20 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl p-8 md:p-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Property Title</label>
            <div className="relative">
              <HomeIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="text" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">City</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="text" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Address</label>
            <input type="text" className="w-full px-4 py-4 rounded-2xl border bg-gray-50" value={form.address} onChange={(e) => handleChange('address', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Price</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="number" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.price} onChange={(e) => handleChange('price', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Property Type</label>
            <select className="w-full px-4 py-4 rounded-2xl border bg-gray-50" value={form.propertyType} onChange={(e) => handleChange('propertyType', e.target.value)}>
              <option>Villa</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Condo</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Bedrooms</label>
            <div className="relative">
              <Bed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="number" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.bedrooms} onChange={(e) => handleChange('bedrooms', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Bathrooms</label>
            <div className="relative">
              <Bath className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="number" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.bathrooms} onChange={(e) => handleChange('bathrooms', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Area (sqft)</label>
            <div className="relative">
              <Maximize className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="number" className="w-full pl-12 pr-4 py-4 rounded-2xl border bg-gray-50" value={form.areaSqft} onChange={(e) => handleChange('areaSqft', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Description</label>
            <textarea rows={5} className="w-full p-4 rounded-2xl border bg-gray-50 resize-none" value={form.description} onChange={(e) => handleChange('description', e.target.value)} required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-black uppercase text-gray-400 tracking-wider">Image URLs (comma separated)</label>
            <textarea rows={3} className="w-full p-4 rounded-2xl border bg-gray-50 resize-none" value={form.images} onChange={(e) => handleChange('images', e.target.value)} />
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end">
          <button type="submit" disabled={submitting} className="bg-[#B11226] text-white px-10 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl shadow-red-900/20">
            {submitting ? 'Publishing...' : 'Publish Listing'}
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
