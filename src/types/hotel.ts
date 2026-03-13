export interface Hotel {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  description: string;
  rating: number;
  ratingLabel: string;
  reviews: number;
  price: number;
  originalPrice?: number;
  priceLabel?: string;
  image: string;
  images: string[];
  amenities: string[];
  isFavorite?: boolean;
  promoBadge?: string;
  starRating: number;
  hasPool?: boolean;
  hasHotTub?: boolean;
  isRefundable?: boolean;
  roomsLeft?: number;
  distanceToHaramMeters?: number;
  permitAvailable?: boolean;
  instantBook?: boolean;
  haramView?: boolean;
}

export interface SearchFilters {
  location: string;
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
  priceRange: [number, number];
  priceType: 'per-day' | 'hourly';
  rating: number | null;
  amenities: string[];
  neighborhoods: string[];
  propertyName: string;
  popularFilters: string[];
  sortBy: SortOption;
  propertyType: 'all' | 'hotels' | 'apartments';
  distanceToHaramMax: number;
  permitOnly: boolean;
  instantBookOnly: boolean;
  haramViewOnly: boolean;
}

export type SortOption =
  | 'recommended'
  | 'price-low'
  | 'price-high'
  | 'rating'
  | 'distance-haram'
  | 'proximity-score';

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}
