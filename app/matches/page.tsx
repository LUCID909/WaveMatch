// app/matches/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, ChevronRight } from "lucide-react";
import { Coach } from "@/lib/types";

const FAVORITES_KEY = "wavematch-favorites";

export default function MatchesPage() {
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [locations, setLocations] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const favorites: string[] = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    Promise.all([
      fetch("/api/coaches").then((r) => r.json()),
      fetch("/api/locations").then((r) => r.json()),
    ]).then(([allCoaches, allLocations]) => {
      setCoaches((allCoaches as Coach[]).filter((c) => favorites.includes(c.id)));
      const map: Record<string, string> = {};
      allLocations.forEach((l: { id: string; name: string }) => (map[l.id] = l.name));
      setLocations(map);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-bg px-5 pt-5 pb-16">
      <div className="flex items-center gap-3.5 max-w-xl mx-auto mb-5">
        <Link href="/match" className="text-ink flex">
          <ArrowLeft size={20} />
        </Link>
        <h2 className="font-display text-ink m-0 text-2xl font-bold">Your matches</h2>
      </div>

      <div className="max-w-xl mx-auto flex flex-col gap-3">
        {!loading && coaches.length === 0 && (
          <p className="text-ink-muted">No matches yet — swipe right on a coach you like.</p>
        )}
        {coaches.map((c) => (
          <div
            key={c.id}
            className="flex items-center gap-3.5 bg-surface border border-line rounded-2xl p-3"
          >
            <img src={c.photo} alt="" className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1">
              <div className="font-bold text-ink">{c.name}</div>
              <div className="text-[13px] text-ink-muted flex items-center gap-1">
                <MapPin size={12} /> {locations[c.location]} · {c.price}€
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/coach/${c.id}`} className="text-sm font-semibold text-accent">
                View
              </Link>
              <Link
                href={`/booking/${c.id}`}
                className="rounded-full bg-accent px-3 py-2 text-sm font-semibold text-white"
              >
                Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
