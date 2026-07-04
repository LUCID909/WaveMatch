// app/coach/[id]/page.tsx
import { notFound } from "next/navigation";
import { getCoach, getLocation } from "@/lib/db";
import { Metadata } from "next";
import CoachProfileClient from "./CoachProfileClient";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const coach = getCoach(params.id);
  if (!coach) return {};
  const location = getLocation(coach.location);
  return {
    title: `${coach.name} | Surf Coach ${location?.name || ""} | WaveMatch`,
    description: `Book ${coach.name}, a verified surf coach in ${location?.name}. ${coach.style}`,
  };
}

export default function CoachProfilePage({ params }: { params: { id: string } }) {
  const coach = getCoach(params.id);
  if (!coach || !coach.published) notFound();
  const location = getLocation(coach.location);

  return <CoachProfileClient coach={coach} locationName={location?.name || ""} />;
}
