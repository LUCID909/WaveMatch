import { getAllBookings, getAllCoaches } from "@/lib/db";
import BookingsClient from "./BookingsClient";

export default function AdminBookingsPage() {
  const bookings = getAllBookings();
  const coaches = getAllCoaches({ includeUnpublished: true });
  return <BookingsClient initialBookings={bookings} coaches={coaches} />;
}
