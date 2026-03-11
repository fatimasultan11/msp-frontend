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
  { id: "rev-1", quote: "Excellent service from arrival to prayer. Madinah Spaces made our Umrah smooth and memorable.", author: "Omar Alkader", location: "Madina, Saudi Arabia", rating: 5, image: "/mock/review-1.jpg" },
  { id: "rev-2", quote: "Professional and caring team. Highly recommend for family pilgrimage.", author: "Bara Alyus", location: "Olypia", rating: 5, image: "/mock/review-2.jpg" },
  { id: "rev-3", quote: "Best travel experience we have had. Will book again for Hajj.", author: "Ghoss Alkader", location: "Google", rating: 5, image: "/mock/review-3.jpg" },
];
