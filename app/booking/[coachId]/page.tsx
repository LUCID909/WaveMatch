import { notFound } from "next/navigation";
import { getCoach, getLocation } from "@/lib/db";
import BookingClient from "./BookingClient";

export default function BookingPage({ params }: { params: { coachId: string } }) {
  const coach = getCoach(params.coachId);
  if (!coach) notFound();
  const location = getLocation(coach.location);
  return <BookingClient coach={coach} locationName={location?.name || ""} />;
}
