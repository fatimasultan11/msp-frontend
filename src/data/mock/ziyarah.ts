import type {
  ManasikGuideSection,
  SpiritualRecommendation,
  ZiyarahCategory,
  ZiyarahTour,
} from "@/types/ziyarah";

export const ZIYARAH_CATEGORIES: { id: ZiyarahCategory; label: string }[] = [
  { id: "historical", label: "Historical" },
  { id: "spiritual", label: "Spiritual" },
  { id: "family", label: "Family Friendly" },
  { id: "guided_scholarly", label: "Scholarly Guided" },
];

export const ZIYARAH_TOURS: ZiyarahTour[] = [
  {
    id: "tour-qiba-uhud",
    title: "Quba, Uhud & Seven Mosques Journey",
    city: "Madinah",
    category: "historical",
    duration: "4h",
    language: "Arabic / English",
    price: 180,
    rating: 4.8,
    reviews: 246,
    highlights: ["Masjid Quba", "Mount Uhud", "Historical narration onboard"],
    guideName: "Ustadh Kareem",
  },
  {
    id: "tour-makkah-sites",
    title: "Makkah Sacred Sites Reflection Tour",
    city: "Makkah",
    category: "spiritual",
    duration: "5h",
    language: "Arabic / Urdu / English",
    price: 220,
    rating: 4.9,
    reviews: 310,
    highlights: ["Jabal Al-Nour", "Jannat Al-Mualla", "Guided duas and reminders"],
    guideName: "Sheikh Noman",
  },
  {
    id: "tour-family-madinah",
    title: "Family Ziyarah Essentials in Madinah",
    city: "Madinah",
    category: "family",
    duration: "3h 30m",
    language: "Arabic / English",
    price: 160,
    rating: 4.7,
    reviews: 189,
    highlights: ["Family pace itinerary", "Wheelchair access", "Child friendly stops"],
    guideName: "Mariam Al-Huda",
  },
  {
    id: "tour-scholarly-seerah",
    title: "Seerah Deep-Dive with Scholar Guide",
    city: "Makkah",
    category: "guided_scholarly",
    duration: "6h",
    language: "Arabic / English",
    price: 290,
    rating: 4.9,
    reviews: 143,
    highlights: ["Context-rich Seerah lectures", "Small group format", "Q&A sessions"],
    guideName: "Dr. Ibrahim Yusuf",
  },
];

export const MANASIK_GUIDE_SECTIONS: ManasikGuideSection[] = [
  {
    id: "intent-prep",
    title: "Niyyah and Preparation",
    phase: "Before Journey",
    summary: "Understand intention, packing essentials, and health readiness checklist.",
    actions: ["Prepare Ihram kit", "Review travel duas", "Store emergency contacts"],
  },
  {
    id: "arrival-orientation",
    title: "Arrival Orientation",
    phase: "Arrival",
    summary: "First-day orientation for hotel check-in, prayer planning, and transport usage.",
    actions: ["Confirm permit timing", "Set prayer/visit schedule", "Locate nearest transport hub"],
  },
  {
    id: "core-rituals",
    title: "Core Rituals Sequence",
    phase: "Core Rituals",
    summary: "Step-by-step practical guidance for rituals with common mistake prevention tips.",
    actions: ["Tawaf and Sa'i order", "Mina/Arafat timeline", "Dua checkpoints per ritual"],
  },
  {
    id: "completion-reflection",
    title: "Completion and Reflection",
    phase: "After Completion",
    summary: "Post-ritual reflection, gratitude practices, and community follow-up resources.",
    actions: ["Reflection journal", "Family debrief prompts", "Recommended post-journey lessons"],
  },
];

export const SPIRITUAL_RECOMMENDATIONS: SpiritualRecommendation[] = [
  {
    id: "rec-1",
    title: "Daily Dua Companion for Pilgrims",
    type: "Dua",
    readTime: "6 min",
    audience: "All pilgrims",
  },
  {
    id: "rec-2",
    title: "Mindful Movement Between Ritual Sites",
    type: "Reminder",
    readTime: "4 min",
    audience: "Elderly-friendly",
  },
  {
    id: "rec-3",
    title: "Seerah Lesson: Mercy in Pilgrimage",
    type: "Lesson",
    readTime: "9 min",
    audience: "Family groups",
  },
  {
    id: "rec-4",
    title: "Before-You-Leave Spiritual Checklist",
    type: "Checklist",
    readTime: "3 min",
    audience: "First-time pilgrims",
  },
];
