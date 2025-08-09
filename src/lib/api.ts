import axios from 'axios';
import { Property, PropertyFormData, PropertyFilters, ApiResponse, PaginatedResponse } from '@/types/property';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Health check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

// Properties API
export const propertiesApi = {
  // Get all properties with optional filters
  getAll: async (filters?: PropertyFilters, page: number = 1) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });
    }
    params.append('page', page.toString());

    const response = await api.get(`/properties?${params.toString()}`);
    return response.data as ApiResponse<PaginatedResponse<Property>>;
  },

  // Get single property
  getById: async (id: number) => {
    const response = await api.get(`/properties/${id}`);
    return response.data as ApiResponse<Property>;
  },

  // Create property
  create: async (data: PropertyFormData) => {
    const response = await api.post('/properties', data);
    return response.data as ApiResponse<Property>;
  },

  // Update property
  update: async (id: number, data: Partial<PropertyFormData>) => {
    const response = await api.patch(`/properties/${id}`, data);
    return response.data as ApiResponse<Property>;
  },

  // Delete property
  delete: async (id: number) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data as ApiResponse<null>;
  },

  // Search properties
  search: async (term: string) => {
    const response = await api.get(`/properties/search/${encodeURIComponent(term)}`);
    return response.data as ApiResponse<Property[]>;
  },
};

// Error handling interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

export default api;