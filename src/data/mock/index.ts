import type { Destination, Promotion, Review } from "@/types";

export const mockDestinations: Destination[] = [
  { id: "dest-1", name: "Makkah", slug: "makkah", image: "/mock/makkah.jpg", tags: ["Hotels", "Flights", "Transport"] },
  { id: "dest-2", name: "Madinah", slug: "madinah", image: "/mock/madinah.jpg", tags: ["Hotels", "Flights", "Transport"] },
  { id: "dest-3", name: "Jeddah", slug: "jeddah", image: "/mock/jeddah.jpg", tags: ["Hotels", "Flights", "Transport"] },
  { id: "dest-4", name: "Riyadh", slug: "riyadh", image: "/mock/riyadh.jpg", tags: ["Hotels", "Flights", "Transport"] },
];

export const mockPromotions: Promotion[] = [
  { id: "promo-1", title: "SAUDI AIR TICKETS", subtitle: "SPECIAL FARES AVAILABLE", cta: "BOOK NOW", image: "/mock/saudi-air.jpg", theme: "blue" },
  { id: "promo-2", title: "Grab all your DEALS here!", cta: "View all", image: "/mock/deals.jpg", theme: "purple" },
];

export const mockReviews: Review[] = [
  { id: "rev-1", quote: "Excellent service from arrival to prayer. Madinah Spaces made our Umrah smooth and memorable.", author: "Omar Alkader", location: "Makkah, Saudi Arabia", rating: 5, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80", source: "Google" },
  { id: "rev-2", quote: "Professional and caring team. Highly recommend for family pilgrimage.", author: "Bara Elyan", location: "Omran, Oman", rating: 5, source: "Google" },
  { id: "rev-3", quote: "Best travel experience we have had. Will book again for Hajj.", author: "Ghoss Aladair", location: "Madinah, Saudi Arabia", rating: 5, image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&q=80", source: "Google" },
  { id: "rev-4", quote: "Really appreciate the help and support from the staff during these tough times. Shoutout to the team.", author: "Chiraz Alkarim", location: "Riyadh, Saudi Arabia", rating: 5, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80", source: "Google" },
];
