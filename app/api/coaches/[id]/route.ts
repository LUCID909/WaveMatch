// app/api/coaches/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getCoach, saveCoach, deleteCoach, createCoachId } from "@/lib/db";
import { Coach } from "@/lib/types";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const coach = getCoach(params.id);
  if (!coach) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(coach);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = (await req.json()) as Coach;

  // Handle brand-new profiles created with id "new".
  if (params.id === "new") {
    const id = createCoachId(body.name || "new-coach");
    const coach: Coach = { ...body, id };
    saveCoach(coach);
    return NextResponse.json(coach);
  }

  const existing = getCoach(params.id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updated: Coach = { ...existing, ...body, id: existing.id };
  saveCoach(updated);
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  deleteCoach(params.id);
  return NextResponse.json({ deleted: true });
}
