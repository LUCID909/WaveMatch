// app/surf-coach/[location]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { getLocation, getCoachesByLocation, getAllLocations } from "@/lib/db";
import { ArrowRight, MapPin, Star, ShieldCheck } from "lucide-react";
import { ALL_TAGS } from "@/lib/types";

export async function generateStaticParams() {
  return getAllLocations().map((l) => ({ location: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { location: string };
}): Promise<Metadata> {
  const location = getLocation(params.location);
  if (!location) return {};
  return {
    title: location.seoTitle,
    description: location.seoDescription,
  };
}

export default function LocationPage({ params }: { params: { location: string } }) {
  const location = getLocation(params.location);
  if (!location) notFound();
  const coaches = getCoachesByLocation(location.id);

  return (
    <div className="min-h-screen bg-bg">
      <div className="relative h-[42vh] min-h-[320px]">
        <img src={location.heroImage} alt={location.name} className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.2), var(--bg) 95%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-6 pb-8">
          <Link href="/" className="text-white/80 text-sm font-medium mb-3 inline-block">
            ← WaveMatch
          </Link>
          <h1 className="font-display text-[clamp(32px,5vw,48px)] font-bold text-white tracking-tight">
            Surf Coaches in {location.name}
          </h1>
          <p className="text-white/85 mt-2 max-w-xl">{location.tagline}</p>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <p className="text-ink-muted leading-relaxed text-[15px] mb-6">{location.description}</p>

        <div className="grid grid-cols-3 gap-3 mb-10">
          <InfoCard label="Wave type" value={location.waveType} />
          <InfoCard label="Best season" value={location.bestSeason} />
          <InfoCard label="Best for" value={location.bestFor.join(", ")} />
        </div>

        <h2 className="font-display text-2xl font-bold text-ink mb-5">
          {coaches.length} verified coach{coaches.length === 1 ? "" : "es"} in {location.name}
        </h2>

        <div className="flex flex-col gap-3">
          {coaches.map((c) => (
            <Link
              key={c.id}
              href={`/coach/${c.id}`}
              className="flex items-center gap-4 bg-surface border border-line rounded-2xl p-4 hover:border-accent/40 transition-colors"
            >
              <img src={c.photo} alt={c.name} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-ink">{c.name}</span>
                  {c.verified && <ShieldCheck size={14} className="text-accent" />}
                </div>
                <div className="text-[13px] text-ink-muted flex items-center gap-1 mt-0.5">
                  <Star size={12} className="text-sand" /> {c.rating} ({c.reviewCount}) ·{" "}
                  {c.languages.join(", ")}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {c.tags.slice(0, 3).map((tg) => (
                    <span key={tg} className="text-[11px] bg-surface-alt text-ink px-2 py-1 rounded-full">
                      {ALL_TAGS[tg].emoji} {ALL_TAGS[tg].label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-bold text-ink">{c.price}€</div>
                <div className="text-xs text-ink-muted">/ lesson</div>
              </div>
            </Link>
          ))}
          {coaches.length === 0 && (
            <p className="text-ink-muted">No coaches published in {location.name} yet.</p>
          )}
        </div>

        <div className="mt-10 text-center">
          <Link href="/onboarding">
            <span className="inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-[15px] font-semibold text-white" style={{ background: "linear-gradient(135deg, var(--accent), #C8492A)" }}>
              Find your match <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface border border-line rounded-2xl p-3.5 text-center">
      <div className="font-semibold text-ink text-sm">{value}</div>
      <div className="text-[11px] text-ink-muted mt-1 uppercase tracking-wide">{label}</div>
    </div>
  );
}
