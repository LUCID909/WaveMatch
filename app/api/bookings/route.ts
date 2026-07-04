// app/api/bookings/route.ts
import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { saveBooking, getAllBookings, updateBookingStatus } from "@/lib/db";
import { Booking } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getAllBookings());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const coachId = body?.coachId;
  const type = body?.type;
  const slotLabel = body?.slotLabel;
  const customerName = body?.customerName?.trim();
  const customerContact = body?.customerContact?.trim();
  const price = Number(body?.price || 0);

  if (!coachId || !type || !slotLabel || !customerName || !customerContact) {
    return NextResponse.json({ error: "Please complete every booking field." }, { status: 400 });
  }

  const booking: Booking = {
    id: nanoid(10),
    coachId,
    type,
    slotLabel,
    customerName,
    customerContact,
    price,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  saveBooking(booking);
  return NextResponse.json(booking, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const updated = updateBookingStatus(body.id, body.status);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
