import { NextResponse } from "next/server";
import { getAllLocations } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getAllLocations());
}
