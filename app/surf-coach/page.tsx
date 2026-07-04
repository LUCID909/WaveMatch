// app/surf-coach/page.tsx
import Link from "next/link";
import { Metadata } from "next";
import { getAllLocations } from "@/lib/db";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Surf Coaches Across South Morocco | WaveMatch",
  description:
    "Browse verified surf coaches by location across South Morocco: Taghazout, Tamraght, Imsouane, Agadir and more.",
};

export default function LocationsIndex() {
  const locations = getAllLocations();
  return (
    <div className="min-h-screen bg-bg px-6 py-14">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-ink-muted text-sm mb-4 inline-block">
          ← WaveMatch
        </Link>
        <h1 className="font-display text-4xl font-bold text-ink mb-3">Surf coaches by location</h1>
        <p className="text-ink-muted mb-10 max-w-xl">
          Every coast we cover in South Morocco, each with its own wave type, season and verified
          local coaches.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {locations.map((l) => (
            <Link
              key={l.id}
              href={`/surf-coach/${l.id}`}
              className="relative rounded-2xl overflow-hidden h-44 group"
            >
              <img src={l.heroImage} alt={l.name} className="w-full h-full object-cover" />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75))" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white flex justify-between items-end">
                <div>
                  <div className="font-display font-bold text-lg">{l.name}</div>
                  <div className="text-xs opacity-85">{l.tagline}</div>
                </div>
                <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
