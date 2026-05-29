'use client';

import { useState, useEffect } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { Home as HomeIcon, MapPin, DollarSign, Bed, Bath, Maximize, UploadCloud } from 'lucide-react';
import { propertyService } from '@/services';
import { useRouter, useParams } from 'next/navigation';
import { ImageUploadArea } from '@/components/property/ImageUploadArea';

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const propertyId = params.id as string;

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
  });
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [uploadedIds, setUploadedIds] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (propertyId) {
      loadProperty();
    }
  }, [propertyId]);

  const loadProperty = async () => {
    try {
      const property = await propertyService.getById(propertyId);
      setForm({
        title: property.title || '',
        description: property.description || '',
        price: property.price ? property.price.toString() : '',
        city: property.city || '',
        address: property.city || '',
        propertyType: property.type || 'Villa',
        bedrooms: property.bedrooms ? property.bedrooms.toString() : '',
        bathrooms: property.bathrooms ? property.bathrooms.toString() : '',
        areaSqft: property.area ? property.area.toString() : '',
      });
      if (property.images && property.images.length > 0) {
        setUploadedIds(property.images);
      }
    } catch (err: unknown) {
      setError('Failed to load property details');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadImages = async () => {
    if (imageFiles.length === 0) return;
    setIsUploading(true);
    setError('');
    try {
      const uploaded = await propertyService.uploadImages(imageFiles);
      setUploadedIds(uploaded);
      setSuccessMsg('Images uploaded successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to upload images');
    } finally {
      setIsUploading(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (imageFiles.length > 0 && uploadedIds.length === 0) {
      setError('Please upload the selected images by clicking "Upload Images" before publishing.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await propertyService.update(propertyId, {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        city: form.city,
        address: form.address,
        type: form.propertyType as 'Villa' | 'Apartment' | 'House' | 'Condo',
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        area: Number(form.areaSqft),
        images: uploadedIds,
      });
      router.push('/my-properties');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update property');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardShell title="Edit Property">
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 font-medium">Loading property details...</p>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell title="Edit Property">
      <form
        onSubmit={handleSubmit}
        className="max-w-5xl mx-auto space-y-8 pb-20 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl p-8 md:p-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Property Title <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <HomeIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="text" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">City <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="text" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.city} onChange={(e) => handleChange('city', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Address <span className="text-[#B11226] ml-0.5">*</span></label>
            <input type="text" className="w-full px-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.address} onChange={(e) => handleChange('address', e.target.value)} required />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Price <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="number" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.price} onChange={(e) => handleChange('price', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Property Type <span className="text-[#B11226] ml-0.5">*</span></label>
            <select className="w-full px-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.propertyType} onChange={(e) => handleChange('propertyType', e.target.value)}>
              <option>Villa</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Condo</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Bedrooms <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <Bed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="number" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.bedrooms} onChange={(e) => handleChange('bedrooms', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Bathrooms <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <Bath className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="number" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.bathrooms} onChange={(e) => handleChange('bathrooms', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Area (sqft) <span className="text-[#B11226] ml-0.5">*</span></label>
            <div className="relative">
              <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input type="number" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-50 text-sm" value={form.areaSqft} onChange={(e) => handleChange('areaSqft', e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Description <span className="text-[#B11226] ml-0.5">*</span></label>
            <textarea rows={5} className="w-full p-3 rounded-xl border bg-gray-50 resize-none text-sm" value={form.description} onChange={(e) => handleChange('description', e.target.value)} required />
          </div>

          <div className="md:col-span-2">
            <ImageUploadArea
              files={imageFiles}
              onChange={(files) => {
                setImageFiles(files);
              }}
              maxFiles={10}
              onUpload={handleUploadImages}
              isUploading={isUploading}
            />
            {uploadedIds.length > 0 && (
              <div className="mt-4 p-4 bg-gray-50 dark:bg-zinc-950 rounded-2xl border border-gray-100 dark:border-zinc-800">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Currently attached ({uploadedIds.length})</p>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {uploadedIds.map((url, i) => (
                    <img key={i} src={url} alt={`Attached ${i + 1}`} className="h-24 w-36 object-cover rounded-xl shadow-sm flex-shrink-0" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {error && <p className="text-sm text-red-600 text-center">{error}</p>}
        {successMsg && (
          <div className="fixed bottom-10 right-10 bg-green-600 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 z-50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            <span className="font-medium">{successMsg}</span>
          </div>
        )}

        <div className="flex justify-end mt-8 border-t border-gray-100 dark:border-zinc-800 pt-8">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#B11226] text-white px-10 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl shadow-red-900/20"
          >
            {submitting ? 'Updating...' : 'Update Property'}
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
