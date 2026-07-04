// app/coach/[id]/CoachProfileClient.tsx
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  ShieldCheck,
  Star,
  Clock,
  Award,
  Calendar,
  MessageCircle,
} from "lucide-react";
import { ALL_TAGS, Coach } from "@/lib/types";

export default function CoachProfileClient({
  coach,
  locationName,
}: {
  coach: Coach;
  locationName: string;
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  return (
    <div className="min-h-screen bg-bg pb-[110px]">
      <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line flex items-center px-5 py-4">
        <Link href="/match" className="text-ink flex">
          <ArrowLeft size={20} />
        </Link>
        <div className="ml-3.5 font-semibold text-ink">{coach.name}</div>
      </header>

      <div className="relative h-80">
        <img src={coach.gallery[galleryIdx] || coach.photo} alt="" className="w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.6))" }}
        />
        {coach.gallery.length > 1 && (
          <div className="absolute bottom-3 right-4 flex gap-1.5">
            {coach.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setGalleryIdx(i)}
                className="w-2 h-2 rounded-full"
                style={{ background: i === galleryIdx ? "#fff" : "rgba(255,255,255,0.4)" }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="max-w-xl mx-auto px-5 py-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="font-display text-[30px] font-bold text-ink mb-1">{coach.name}</h1>
            <div className="flex items-center gap-1.5 text-ink-muted text-sm">
              <MapPin size={14} /> {locationName} · {coach.nationality} · {coach.years} yrs surfing
            </div>
          </div>
          {coach.verified && (
            <div className="bg-accent-soft text-accent text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck size={13} /> Verified
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 my-4">
          {coach.tags.map((tg) => (
            <span key={tg} className="text-xs bg-surface-alt text-ink px-2.5 py-1.5 rounded-full font-medium">
              {ALL_TAGS[tg].emoji} {ALL_TAGS[tg].label}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-5">
          <MiniStat icon={<Star size={16} className="text-sand" />} value={String(coach.rating)} label={`${coach.reviewCount} reviews`} />
          <MiniStat icon={<Clock size={16} className="text-teal" />} value={coach.responseTime} label="response" />
          <MiniStat icon={<span className="font-bold text-accent">{coach.price}€</span>} label="per lesson" />
        </div>

        <Section title="About">
          <p className="text-ink-muted leading-relaxed text-[15px]">{coach.bio}</p>
        </Section>

        <Section title="Teaching philosophy">
          <p className="text-ink-muted leading-relaxed text-[15px] mb-2">{coach.philosophy}</p>
          <p className="text-ink-muted leading-relaxed text-[15px]">
            Favorite wave: <strong className="text-ink">{coach.favoriteWave}</strong>. Speaks{" "}
            {coach.languages.join(", ")}.
          </p>
        </Section>

        <Section title="Certifications">
          <div className="flex flex-col gap-2">
            {coach.certifications.map((c) => (
              <div key={c} className="flex items-center gap-2 text-ink text-sm">
                <Award size={15} className="text-accent" /> {c}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Boards & extras">
          <div className="flex flex-wrap gap-2">
            {[...coach.boards, ...coach.extras].map((b) => (
              <span key={b} className="text-[13px] border border-line text-ink px-3 py-1.5 rounded-[10px]">
                {b}
              </span>
            ))}
          </div>
        </Section>

        {coach.reviews.length > 0 && (
          <Section title="What students say">
            <div className="flex flex-col gap-3">
              {coach.reviews.map((r) => (
                <div key={r.id} className="bg-surface border border-line rounded-2xl p-4">
                  <div className="flex gap-0.5 mb-1.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        size={13}
                        className="text-sand"
                        fill={s < Math.round(r.rating) ? "var(--sand)" : "none"}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed m-0">{r.text}</p>
                  <p className="text-xs text-ink-muted mt-1.5 opacity-70">— {r.author}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-line px-5 py-3.5 flex gap-2.5 max-w-xl mx-auto">
        {coach.whatsapp ? (
          <a
            href={`https://wa.me/${coach.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-[1.5px] bg-surface flex items-center justify-center w-[60px] h-[60px]"
            style={{ borderColor: "var(--teal)55", color: "var(--teal)" }}
          >
            <MessageCircle size={20} />
          </a>
        ) : (
          <div className="w-[60px]" />
        )}
        <Link href={`/booking/${coach.id}`} className="flex-1">
          <span
            className="rounded-2xl px-7 py-4 text-base font-semibold flex items-center justify-center gap-2 text-white w-full"
            style={{ background: "linear-gradient(135deg, var(--accent), #C8492A)" }}
          >
            <Calendar size={17} /> Book a lesson
          </span>
        </Link>
      </div>
    </div>
  );
}

function MiniStat({ icon, value, label }: { icon: ReactNode; value?: string; label: string }) {
  return (
    <div className="bg-surface border border-line rounded-2xl px-2.5 py-3 text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      {value && <div className="font-bold text-ink text-[15px]">{value}</div>}
      <div className="text-[11px] text-ink-muted mt-0.5">{label}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="my-6">
      <h3 className="font-display text-base font-bold text-ink mb-2.5">{title}</h3>
      {children}
    </div>
  );
}
