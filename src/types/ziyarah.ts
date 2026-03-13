export type ZiyarahCategory =
  | "historical"
  | "spiritual"
  | "family"
  | "guided_scholarly";

export interface ZiyarahTour {
  id: string;
  title: string;
  city: "Makkah" | "Madinah" | "Jeddah";
  category: ZiyarahCategory;
  duration: string;
  language: string;
  price: number;
  rating: number;
  reviews: number;
  highlights: string[];
  guideName: string;
}

export interface ManasikGuideSection {
  id: string;
  title: string;
  phase: "Before Journey" | "Arrival" | "Core Rituals" | "After Completion";
  summary: string;
  actions: string[];
}

export interface SpiritualRecommendation {
  id: string;
  title: string;
  type: "Dua" | "Reminder" | "Lesson" | "Checklist";
  readTime: string;
  audience: string;
}
