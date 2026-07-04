// app/api/coaches/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getAllCoaches, getRankedCoaches } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const location = searchParams.get("location");

  // If matching params are present, return ranked results.
  if (searchParams.get("level") || searchParams.get("location")) {
    const prefs = {
      level: searchParams.get("level") || "",
      goals: (searchParams.get("goals") || "").split(",").filter(Boolean),
      languages: (searchParams.get("languages") || "").split(",").filter(Boolean),
      budget: Number(searchParams.get("budget") || 50),
      location: location || "",
    };
    return NextResponse.json(getRankedCoaches(prefs));
  }

  return NextResponse.json(getAllCoaches());
}
