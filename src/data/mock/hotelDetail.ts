import type { HotelDetail, DateAvailability } from "@/types/hotelDetail";

export const MOCK_HOTEL_DETAIL: HotelDetail = {
  id: "1",
  slug: "intercontinental-riyadh",
  name: "InterContinental Riyadh by IHG",
  location: "Riyadh",
  address: "King Saud Road, Al Olaya District, Riyadh 12331",
  description:
    "InterContinental Riyadh by IHG is a luxury 5-star hotel and retreat, set in landscaped gardens on King Saud Road in Riyadh, offering a tranquil retreat in the heart of Saudi Arabia's vibrant capital. A landmark urban destination, designed to serve and surprise with an abundance of facilities, including a spa, outdoor pool, and fitness center. The hotel features elegant rooms and suites with modern amenities, multiple dining options, and exceptional service that defines the InterContinental brand.",
  rating: 7.8,
  ratingLabel: "Good",
  reviewCount: 89,
  price: 4215,
  originalPrice: 4500,
  starRating: 5,
  images: [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      alt: "Hotel pool area",
      category: "Pool",
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      alt: "Hotel room",
      category: "Room",
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      alt: "Hotel bedroom",
      category: "Room",
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
      alt: "Hotel bathroom",
      category: "Bathroom",
    },
    {
      id: "5",
      url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      alt: "Hotel exterior",
      category: "Exterior",
    },
    {
      id: "6",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      alt: "Hotel lobby",
      category: "Lobby",
    },
    {
      id: "7",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      alt: "Hotel restaurant",
      category: "Restaurant",
    },
    {
      id: "8",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      alt: "Hotel suite",
      category: "Suite",
    },
  ],
  highlights: [
    "Outdoor Pool",
    "Free Parking",
    "Breakfast",
    "Restaurants",
    "Gym",
    "Room Service",
    "Hourly Availability",
    "Fitness Center",
    "Shuttle Service",
    "24-Hour Front Desk",
  ],
  amenities: [
    "airport-shuttle",
    "gym",
    "hot-tub",
    "spa",
    "pool",
    "wifi",
    "parking",
    "restaurant",
    "room-service",
    "laundry",
    "business-center",
    "concierge",
  ],
  rooms: [
    {
      id: "room-1",
      name: "Deluxe Room",
      type: "Standard",
      bedType: "1 King Bed",
      size: "45 m²",
      maxGuests: 2,
      price: 4215,
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
      features: ["City View", "Free WiFi", "Air Conditioning", "Mini Bar"],
      available: true,
    },
    {
      id: "room-2",
      name: "Executive Suite",
      type: "Suite",
      bedType: "1 King Bed",
      size: "65 m²",
      maxGuests: 3,
      price: 5500,
      originalPrice: 6000,
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
      features: [
        "Pool View",
        "Free WiFi",
        "Living Area",
        "Mini Bar",
        "Balcony",
      ],
      available: true,
    },
    {
      id: "room-3",
      name: "Family Room",
      type: "Family",
      bedType: "2 Queen Beds",
      size: "55 m²",
      maxGuests: 4,
      price: 4800,
      image:
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80",
      features: ["Garden View", "Free WiFi", "Air Conditioning", "Sofa Bed"],
      available: true,
    },
  ],
  reviews: [
    {
      id: "review-1",
      author: "Ahmed Al-Rashid",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 9,
      date: "2026-01-15",
      title: "Excellent stay, highly recommended",
      content:
        "The hotel exceeded our expectations. The staff was incredibly helpful and the room was spotless. The pool area is beautiful and the breakfast buffet had a great variety.",
      helpful: 12,
    },
    {
      id: "review-2",
      author: "Sarah Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 8,
      date: "2026-01-10",
      title: "Great location and service",
      content:
        "Perfect location for business travelers. The rooms are comfortable and well-equipped. Only minor issue was the slow elevator during peak hours.",
      helpful: 8,
    },
    {
      id: "review-3",
      author: "Mohammed Hassan",
      rating: 7,
      date: "2026-01-05",
      title: "Good value for money",
      content:
        "Decent hotel with good amenities. The gym is well-equipped and the restaurant serves quality food. Room service was a bit slow.",
      helpful: 5,
    },
  ],
  nearbyPlaces: [
    { id: "np-1", name: "Mall of Arabia", type: "mall", distance: "10 min walk" },
    { id: "np-2", name: "Metro Bus Station", type: "metro", distance: "2 Min drive" },
    { id: "np-3", name: "Airport", type: "airport", distance: "25 min drive" },
    { id: "np-4", name: "Al Faisaliah Tower", type: "attraction", distance: "15 min walk" },
  ],
  ratingCategories: [
    { name: "Service", score: 8.2 },
    { name: "Location", score: 9.0 },
    { name: "Cleanliness", score: 8.5 },
    { name: "Comfort", score: 8.0 },
    { name: "Value", score: 7.5 },
  ],
  policies: {
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    cancellation:
      "Free cancellation up to 24 hours before check-in. After that, the first night will be charged.",
    paymentMethods: ["Credit Card", "Debit Card", "Cash", "Bank Transfer"],
    houseRules: [
      "No smoking in rooms",
      "Pets not allowed",
      "Quiet hours: 10 PM - 7 AM",
      "Valid ID required at check-in",
      "Minimum age for check-in: 21 years",
    ],
  },
  coordinates: {
    lat: 24.7136,
    lng: 46.6753,
  },
};

export const DATE_AVAILABILITY: DateAvailability[] = [
  { startDate: "2026-01-27", endDate: "2026-01-28", price: null, available: false },
  { startDate: "2026-01-28", endDate: "2026-01-29", price: null, available: false },
  { startDate: "2026-01-29", endDate: "2026-01-30", price: 4215, available: true },
  { startDate: "2026-01-30", endDate: "2026-01-31", price: 4100, available: true },
  { startDate: "2026-01-31", endDate: "2026-02-01", price: 4300, available: true },
  { startDate: "2026-02-01", endDate: "2026-02-02", price: null, available: false },
];

export function getHotelBySlug(slug: string): HotelDetail | null {
  if (slug === MOCK_HOTEL_DETAIL.slug || slug === MOCK_HOTEL_DETAIL.id) {
    return MOCK_HOTEL_DETAIL;
  }
  return MOCK_HOTEL_DETAIL; // Return mock for any slug for demo
}
