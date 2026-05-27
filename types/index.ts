export interface Property {
  id: string;
  title: string;
  price: number;
  city: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: 'Apartment' | 'House' | 'Villa' | 'Condo';
  description: string;
  amenities: string[];
  images: string[];
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  status: 'available' | 'sold' | 'rented';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userName: string;
  userPhone: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'responded';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'owner';
}
