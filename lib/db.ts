// lib/db.ts
//
// Data access layer. Right now this reads/writes JSON files under /data,
// which is what lets you hand-edit a coach by opening its file directly,
// or edit it through /admin and have the dashboard write the file for you.
//
// To move to Supabase later: keep every exported function name and
// signature the same, swap the body for a supabase.from(...) call, and
// nothing else in the app needs to change. See /lib/supabase.ts for the
// client setup and the matching SQL schema in /supabase/schema.sql.

import fs from "fs";
import path from "path";
import { Coach, Location, Booking } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const COACHES_DIR = path.join(DATA_DIR, "coaches");
const LOCATIONS_DIR = path.join(DATA_DIR, "locations");
const BOOKINGS_DIR = path.join(DATA_DIR, "bookings");

function readJson<T>(filePath: string): T | null {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(filePath: string, data: unknown) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

function listJsonFiles(dir: string): string[] {
  try {
    return fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
}

/* ----------------------------- Coaches ----------------------------- */

export function getAllCoaches({ includeUnpublished = false } = {}): Coach[] {
  const files = listJsonFiles(COACHES_DIR);
  const coaches = files
    .map((f) => readJson<Coach>(path.join(COACHES_DIR, f)))
    .filter((c): c is Coach => c !== null);
  return includeUnpublished ? coaches : coaches.filter((c) => c.published);
}

export function getCoach(id: string): Coach | null {
  return readJson<Coach>(path.join(COACHES_DIR, `${id}.json`));
}

export function getCoachesByLocation(locationId: string, opts?: { includeUnpublished?: boolean }): Coach[] {
  return getAllCoaches(opts).filter((c) => c.location === locationId);
}

export function saveCoach(coach: Coach) {
  coach.updatedAt = new Date().toISOString();
  writeJson(path.join(COACHES_DIR, `${coach.id}.json`), coach);
  return coach;
}

export function deleteCoach(id: string) {
  const filePath = path.join(COACHES_DIR, `${id}.json`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

export function createCoachId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
  let id = base;
  let n = 1;
  while (getCoach(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  return id;
}

/* ----------------------------- Locations ----------------------------- */

export function getAllLocations(): Location[] {
  const files = listJsonFiles(LOCATIONS_DIR);
  return files
    .map((f) => readJson<Location>(path.join(LOCATIONS_DIR, f)))
    .filter((l): l is Location => l !== null);
}

export function getLocation(id: string): Location | null {
  return readJson<Location>(path.join(LOCATIONS_DIR, `${id}.json`));
}

export function saveLocation(location: Location) {
  writeJson(path.join(LOCATIONS_DIR, `${location.id}.json`), location);
  return location;
}

/* ----------------------------- Bookings ----------------------------- */

export function getAllBookings(): Booking[] {
  const files = listJsonFiles(BOOKINGS_DIR);
  return files
    .map((f) => readJson<Booking>(path.join(BOOKINGS_DIR, f)))
    .filter((b): b is Booking => b !== null)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getBookingsForCoach(coachId: string): Booking[] {
  return getAllBookings().filter((b) => b.coachId === coachId);
}

export function saveBooking(booking: Booking) {
  writeJson(path.join(BOOKINGS_DIR, `${booking.id}.json`), booking);
  return booking;
}

export function updateBookingStatus(id: string, status: Booking["status"]) {
  const filePath = path.join(BOOKINGS_DIR, `${id}.json`);
  const booking = readJson<Booking>(filePath);
  if (!booking) return null;
  booking.status = status;
  writeJson(filePath, booking);
  return booking;
}

/* ----------------------------- Matching ----------------------------- */

export interface MatchPrefs {
  level: string;
  goals: string[];
  languages: string[];
  budget: number;
  location: string;
}

export function scoreCoach(coach: Coach, prefs: MatchPrefs): number {
  let score = 0;
  if (coach.location === prefs.location) score += 35;
  const langOverlap = coach.languages.filter((l) => prefs.languages.includes(l)).length;
  score += langOverlap * 12;
  if (coach.level.includes(prefs.level as Coach["level"][number])) score += 25;
  const budgetDiff = Math.abs(coach.price - prefs.budget);
  score += Math.max(0, 18 - budgetDiff / 4);
  if (prefs.goals.some((g) => coach.style.toLowerCase().includes(g.toLowerCase().split(" ")[0]))) {
    score += 8;
  }
  score += coach.rating * 2;
  return score;
}

export function getRankedCoaches(prefs: MatchPrefs): Coach[] {
  return getAllCoaches().sort((a, b) => scoreCoach(b, prefs) - scoreCoach(a, prefs));
}
