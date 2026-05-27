'use client';

import { useState, useEffect } from 'react';
import { Property } from '@/types';
import { propertyService } from '@/services';

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProperties() {
      try {
        const data = await propertyService.getAll();
        setProperties(data.properties || data);
      } catch {
        setError('Failed to fetch properties');
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, []);

  return { properties, loading, error };
}
