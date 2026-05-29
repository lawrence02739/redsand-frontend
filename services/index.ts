import { Property } from '../types';
import { apiClient } from './apiClient';

type RawProperty = {
  id: string;
  title: string;
  price: number;
  city: string;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  propertyType: string;
  description: string;
  amenities?: string[];
  images?: Array<{ imageUrl: string } | string>;
  ownerId: string;
  ownerName?: { name?: string; email?: string };
  createdAt?: string;
};

const normalizePropertyType = (type: string): Property['type'] => {
  if (type === 'Apartment' || type === 'House' || type === 'Villa' || type === 'Condo') {
    return type;
  }
  return 'House';
};

const mapProperty = (p: RawProperty): Property => ({
  id: p.id,
  title: p.title,
  price: p.price,
  city: p.city,
  bedrooms: p.bedrooms,
  bathrooms: p.bathrooms,
  area: p.areaSqft,
  type: normalizePropertyType(p.propertyType),
  description: p.description,
  amenities: Array.isArray(p.amenities) ? p.amenities.filter(Boolean) : [],
  images: Array.isArray(p.images)
    ? p.images
      .map((img: any) => typeof img === 'string' ? img : img.imageUrl)
      .filter((url: any) => url && typeof url === 'string' && url !== 'string' && (/^https?:\/\//i.test(url) || url.startsWith('/')))
    : [],
  ownerId: p.ownerId,
  ownerName: p.ownerName?.name || 'Unknown Agent',
  ownerEmail: p.ownerName?.email || 'contact@redsands.com',
  ownerPhone: '+971 50 123 4567',
  status: 'available',
  createdAt: new Date(p.createdAt || Date.now()).toLocaleDateString(),
});

export const propertyService = {
  getAll: async (params?: Record<string, string | number>) => {
    let url = '/properties';
    if (params) {
      const qs = new URLSearchParams(
        Object.entries(params).map(([key, value]) => [key, String(value)])
      ).toString();
      if (qs) url += `?${qs}`;
    }
    const res = await apiClient(url);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { ...data.data, properties: data.data.properties.map(mapProperty) };
  },

  getById: async (id: string) => {
    const res = await apiClient(`/properties/${id}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return mapProperty(data.data);
  },

  getMine: async (queryParams: Record<string, any> = {}) => {
    const params = new URLSearchParams();
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });

    const res = await apiClient(`/properties/mine?${params.toString()}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return { ...data.data, properties: data.data.properties.map(mapProperty) };
  },

  create: async (payload: Partial<Property>) => {
    const requestPayload = {
      title: payload.title,
      description: payload.description,
      price: payload.price,
      city: payload.city,
      address: payload.address || `${payload.city} - IN`,
      propertyType: payload.type,
      bedrooms: payload.bedrooms,
      bathrooms: payload.bathrooms,
      areaSqft: payload.area,
      images: payload.images || [],
    };
    const res = await apiClient('/properties', {
      method: 'POST',
      body: JSON.stringify(requestPayload),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return mapProperty(data.data);
  },

  delete: async (id: string) => {
    const res = await apiClient(`/properties/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  },

  update: async (id: string, payload: Partial<Property>) => {
    const requestPayload = {
      title: payload.title,
      description: payload.description,
      price: payload.price,
      city: payload.city,
      address: payload.address,
      propertyType: payload.type,
      bedrooms: payload.bedrooms,
      bathrooms: payload.bathrooms,
      areaSqft: payload.area,
      images: payload.images,
    };
    const res = await apiClient(`/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(requestPayload),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return mapProperty(data.data);
  },

  uploadImages: async (files: FileList | File[]) => {
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append('images', file));

    const res = await apiClient('/properties/upload-images', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  }
};

export const inquiryService = {
  getMine: async () => {
    const res = await apiClient('/inquiries/sent');
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  },
  getReceived: async () => {
    const res = await apiClient('/inquiries/received');
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  },

  getAllMine: async (queryParams: Record<string, any> = {}) => {
    const params = new URLSearchParams();
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });

    const res = await apiClient(`/inquiries/mine?${params.toString()}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  },

  submit: async (payload: { propertyId: string, message: string }) => {
    const res = await apiClient('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  }
};

export const authService = {
  login: async (payload: object) => {
    const res = await apiClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);

    // Store ONLY user in local storage, per requirements, alongside tokens
    const normalizedUser = { ...data.data.user, role: data.data.user.role || 'owner' };
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('refreshToken', data.data.refreshToken);
    localStorage.setItem('user', JSON.stringify(normalizedUser));

    return { ...data.data, user: normalizedUser };
  },

  register: async (payload: object) => {
    const res = await apiClient('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    sessionStorage.clear();
  },

  getUser: () => {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getProfile: async () => {
    const res = await apiClient('/auth/me');
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  }
};
