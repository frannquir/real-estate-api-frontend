export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  bedrooms: number;
  bathrooms: number;
  square_feet: number;
  property_type: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land';
  status: 'available' | 'sold' | 'pending' | 'off_market';
  listing_date: string;
  created_at: string;
  updated_at: string;
}

export interface PropertyFormData {
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  bedrooms: number;
  bathrooms: number;
  square_feet: number;
  property_type: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land';
  status: 'available' | 'sold' | 'pending' | 'off_market';
  listing_date: string;
}

export interface PropertyFilters {
  property_type?: string;
  status?: string;
  min_price?: number;
  max_price?: number;
  city?: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}