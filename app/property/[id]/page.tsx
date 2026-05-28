import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bed, Bath, Maximize, MapPin, Calendar, User, Phone, Mail, CheckCircle2, ImageOff } from 'lucide-react';
import { propertyService } from '@/services';

interface Props {
  params: Promise<{ id: string }>;
}

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/800x600?text=No+Image';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  let property;
  try {
    property = await propertyService.getById(id);
  } catch {
    property = null;
  }

  if (!property) {
    return {
      title: 'Property Not Found',
    };
  }

  const imageUrl = property.images[0] || PLACEHOLDER_IMAGE;

  return {
    title: `${property.title} | Redsands Real Estate`,
    description: property.description?.substring(0, 160) || `${property.title} in ${property.city}`,
    openGraph: {
      title: property.title,
      description: property.description?.substring(0, 160) || `${property.title} in ${property.city}`,
      images: [{ url: imageUrl }],
    },
  };
}

export default async function PropertyDetailsPage({ params }: Props) {
  const { id } = await params;

  let property = null;
  try {
    property = await propertyService.getById(id);
  } catch (e) {
    console.error(e);
  }

  if (!property) {
    notFound();
  }

  const galleryImages = property.images.length > 0 ? property.images : [];
  const hasAmenities = property.amenities.length > 0;

  return (
    <div className="bg-white dark:bg-zinc-950 min-h-screen pb-20">
      <section className="container-custom py-8">
        {galleryImages.length === 0 ? (
          <div className="relative h-[320px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-4">
            <ImageOff className="w-16 h-16 text-gray-400" />
            <p className="text-gray-500 font-medium">No image available</p>
            <div className="absolute top-6 left-6 flex gap-3">
              <span className="bg-[#B11226] text-white px-4 py-2 rounded-full font-bold shadow-lg">{property.type}</span>
            </div>
          </div>
        ) : galleryImages.length === 1 ? (
          <div className="relative h-[320px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={galleryImages[0]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6 flex gap-3">
              <span className="bg-[#B11226] text-white px-4 py-2 rounded-full font-bold shadow-lg">{property.type}</span>
              <span className="bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white px-4 py-2 rounded-full font-bold shadow-lg uppercase text-sm tracking-wider">
                For Sale
              </span>
            </div>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-4 h-[320px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl ${
              galleryImages.length >= 2 ? 'md:grid-cols-2' : ''
            }`}
          >
            <div className="relative md:col-span-1 md:row-span-2 min-h-[200px]">
              <img
                src={galleryImages[0]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 flex gap-3">
                <span className="bg-[#B11226] text-white px-4 py-2 rounded-full font-bold shadow-lg">{property.type}</span>
                <span className="bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white px-4 py-2 rounded-full font-bold shadow-lg uppercase text-sm tracking-wider">
                  For Sale
                </span>
              </div>
            </div>
            {galleryImages.slice(1, 5).map((src, index) => (
              <div key={`${src}-${index}`} className="hidden md:block relative min-h-[120px]">
                <img src={src} alt={`${property.title} ${index + 2}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="container-custom mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center text-gray-500 font-medium">
                  <MapPin className="w-5 h-5 text-[#B11226] mr-2" />
                  <span>{property.city}, UAE</span>
                </div>
                <div className="flex items-center text-gray-500 font-medium border-l border-gray-200 dark:border-zinc-800 pl-4">
                  <Calendar className="w-5 h-5 text-[#B11226] mr-2" />
                  <span>Added on {property.createdAt}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                {property.title}
              </h1>
              <div className="flex gap-8 py-8 border-y border-gray-100 dark:border-zinc-800">
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm uppercase font-bold tracking-widest mb-1">Price</span>
                  <span className="text-3xl font-black text-[#B11226]">${property.price.toLocaleString()}</span>
                </div>
                <div className="hidden sm:flex items-center gap-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-50 dark:bg-red-950/20 rounded-xl flex items-center justify-center mr-3">
                      <Bed className="w-6 h-6 text-[#B11226]" />
                    </div>
                    <div>
                      <p className="font-bold">{property.bedrooms}</p>
                      <p className="text-xs text-gray-400 uppercase font-bold">Beds</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-50 dark:bg-red-950/20 rounded-xl flex items-center justify-center mr-3">
                      <Bath className="w-6 h-6 text-[#B11226]" />
                    </div>
                    <div>
                      <p className="font-bold">{property.bathrooms}</p>
                      <p className="text-xs text-gray-400 uppercase font-bold">Baths</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-50 dark:bg-red-950/20 rounded-xl flex items-center justify-center mr-3">
                      <Maximize className="w-6 h-6 text-[#B11226]" />
                    </div>
                    <div>
                      <p className="font-bold">{property.area}</p>
                      <p className="text-xs text-gray-400 uppercase font-bold">sqft</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {hasAmenities && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                  {property.amenities.map((amenity: string) => (
                    <div key={amenity} className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <div className="bg-green-100 dark:bg-green-900/30 p-1 rounded-full">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 shadow-2xl">
                <h3 className="text-xl font-bold mb-6">Contact Agent</h3>
                <div className="flex items-center mb-8 p-4 bg-gray-50 dark:bg-zinc-950/50 rounded-2xl border border-gray-100 dark:border-zinc-800">
                  <div className="w-16 h-16 bg-[#B11226] rounded-full flex items-center justify-center mr-4 shadow-lg ring-4 ring-red-50 dark:ring-red-900/20">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">{property.ownerName}</p>
                    <p className="text-sm text-gray-500">Certified Listing Agent</p>
                  </div>
                </div>

                <form className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Message</label>
                    <textarea
                      rows={4}
                      placeholder="I'm interested in this property..."
                      className="w-full px-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-[#B11226]/50 transition-all resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="button"
                    className="w-full bg-[#B11226] hover:bg-[#8f0e1e] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-red-900/20 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4"
                  >
                    Send Inquiry
                  </button>
                </form>

                {/* <div className="mt-8 pt-8 border-t border-gray-100 dark:border-zinc-800 grid grid-cols-2 gap-4">
                  <a
                    href={`tel:${property.ownerPhone}`}
                    className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-zinc-950/50 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:border-[#B11226] hover:bg-white dark:hover:bg-zinc-900 transition-all group"
                  >
                    <Phone className="w-6 h-6 text-[#B11226] mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Call Now</span>
                  </a>
                  <a
                    href={`mailto:${property.ownerEmail}`}
                    className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-zinc-950/50 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:border-[#B11226] hover:bg-white dark:hover:bg-zinc-900 transition-all group"
                  >
                    <Mail className="w-6 h-6 text-[#B11226] mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Email agent</span>
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
