export interface HotelImage {
  id: string;
  url: string;
  alt: string;
  category?: string;
}

export interface HotelRoom {
  id: string;
  name: string;
  type: string;
  bedType: string;
  size: string;
  maxGuests: number;
  price: number;
  originalPrice?: number;
  image: string;
  features: string[];
  available: boolean;
}

export interface HotelReview {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
}

export interface NearbyPlace {
  id: string;
  name: string;
  type: "mall" | "metro" | "airport" | "attraction" | "restaurant";
  distance: string;
}

export interface RatingCategory {
  name: string;
  score: number;
}

export interface DateAvailability {
  startDate: string;
  endDate: string;
  price: number | null;
  available: boolean;
}

export interface HotelPolicy {
  checkIn: string;
  checkOut: string;
  cancellation: string;
  paymentMethods: string[];
  houseRules: string[];
}

export interface HotelDetail {
  id: string;
  slug: string;
  name: string;
  location: string;
  address: string;
  description: string;
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  starRating: number;
  images: HotelImage[];
  highlights: string[];
  amenities: string[];
  rooms: HotelRoom[];
  reviews: HotelReview[];
  nearbyPlaces: NearbyPlace[];
  ratingCategories: RatingCategory[];
  policies: HotelPolicy;
  coordinates: {
    lat: number;
    lng: number;
  };
}
