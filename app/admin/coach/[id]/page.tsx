import { notFound } from "next/navigation";
import { getCoach, getAllLocations } from "@/lib/db";
import { Coach } from "@/lib/types";
import CoachEditorClient from "./CoachEditorClient";

const BLANK_COACH: Coach = {
  id: "new",
  name: "",
  age: 25,
  nationality: "",
  location: "taghazout",
  languages: [],
  years: 1,
  rating: 5,
  reviewCount: 0,
  price: 35,
  responseTime: "~30 min",
  verified: false,
  tags: [],
  style: "",
  favoriteWave: "",
  funFact: "",
  bio: "",
  philosophy: "",
  photo: "",
  gallery: [],
  introVideoUrl: "",
  certifications: [],
  boards: [],
  extras: [],
  level: [],
  bookingTypes: [],
  whatsapp: "",
  availability: [],
  reviews: [],
  published: false,
  updatedAt: new Date().toISOString(),
};

export default function CoachEditorPage({ params }: { params: { id: string } }) {
  const locations = getAllLocations();

  if (params.id === "new") {
    return <CoachEditorClient initialCoach={BLANK_COACH} locations={locations} isNew />;
  }

  const coach = getCoach(params.id);
  if (!coach) notFound();
  return <CoachEditorClient initialCoach={coach} locations={locations} isNew={false} />;
}
