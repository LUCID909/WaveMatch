// lib/types.ts
// Central schema for the whole app. This is the single source of truth
// for what a "coach" or "location" looks like — both the JSON files in
// /data and the eventual Supabase tables should match this shape 1:1.

export type Level = "beginner" | "intermediate" | "advanced";

export type TagKey =
  | "chill"
  | "energy"
  | "video"
  | "bigwave"
  | "coffee"
  | "legend";

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  text: string;
  date: string; // ISO date
}

export interface AvailabilitySlot {
  id: string;
  label: string; // e.g. "Tomorrow, 8:00"
  isoDate: string;
  booked: boolean;
}

export interface Coach {
  id: string; // slug, used in URLs — keep stable once published
  name: string;
  age: number;
  nationality: string;
  location: string; // location id, references Location.id
  languages: string[];
  years: number;
  rating: number;
  reviewCount: number;
  price: number; // EUR per lesson, base private-lesson price
  responseTime: string;
  verified: boolean;
  tags: TagKey[];
  style: string; // teaching style description
  favoriteWave: string;
  funFact: string;
  bio: string; // longer "about me"
  philosophy: string;
  photo: string; // hero/portrait image URL
  gallery: string[]; // additional photo URLs
  introVideoUrl?: string;
  certifications: string[];
  boards: string[];
  extras: string[]; // equipment rental, drone filming, sunrise sessions, etc.
  level: Level[];
  bookingTypes: string[]; // which of the global booking types this coach offers
  whatsapp?: string; // phone number, digits only, for wa.me links
  availability: AvailabilitySlot[];
  reviews: Review[];
  published: boolean; // unpublished coaches don't show in matching/SEO pages
  updatedAt: string;
}

export interface Location {
  id: string;
  name: string;
  tagline: string;
  description: string; // longer SEO-friendly description
  heroImage: string;
  seoTitle: string;
  seoDescription: string;
  bestFor: string[]; // e.g. ["Beginners", "Longboarding"]
  waveType: string; // e.g. "Right-hand point break"
  bestSeason: string;
}

export interface Booking {
  id: string;
  coachId: string;
  type: string;
  slotLabel: string;
  customerName: string;
  customerContact: string;
  price: number;
  status: "pending" | "accepted" | "rejected" | "completed";
  createdAt: string;
}

export const ALL_TAGS: Record<TagKey, { label: string; emoji: string }> = {
  chill: { label: "Chill", emoji: "🏄" },
  energy: { label: "High Energy", emoji: "🔥" },
  video: { label: "Video Coach", emoji: "📹" },
  bigwave: { label: "Big Wave Expert", emoji: "🌊" },
  coffee: { label: "Coffee Lover", emoji: "☕" },
  legend: { label: "Local Legend", emoji: "🤙" },
};

export const BOOKING_TYPES = [
  "Private Lesson",
  "Group Lesson",
  "Surf Guiding",
  "Surf Photography",
  "Surf Camp",
  "Airport Pickup",
  "Video Analysis",
  "Multi-day package",
];

export const GOALS = [
  "Learn basics",
  "Improve technique",
  "Catch bigger waves",
  "Longboard",
  "Shortboard",
  "Surf trip",
  "Family lessons",
  "Private coaching",
  "Video analysis",
];

export const LANGUAGES = ["English", "French", "Arabic", "Spanish", "German"];
