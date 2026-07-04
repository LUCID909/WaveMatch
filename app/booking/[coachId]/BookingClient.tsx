// app/booking/[coachId]/BookingClient.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Pill, PrimaryButton, Field, inputClass } from "@/components/ui";
import { Coach } from "@/lib/types";

export default function BookingClient({
  coach,
  locationName,
}: {
  coach: Coach;
  locationName: string;
}) {
  const router = useRouter();
  const [type, setType] = useState(coach.bookingTypes[0] || "Private Lesson");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const availableSlots = coach.availability.filter((s) => !s.booked);
  const canSubmit = Boolean(slot && name.trim() && contact.trim());

  useEffect(() => {
    if (availableSlots.length > 0 && !availableSlots.some((s) => s.label === slot)) {
      setSlot(availableSlots[0].label);
    }
  }, [availableSlots, slot]);

  const submit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coachId: coach.id,
          type,
          slotLabel: slot,
          customerName: name.trim(),
          customerContact: contact.trim(),
          price: coach.price,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Booking could not be created.");
      setBookingId(data.id);
      setConfirmed(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Booking could not be created.");
    } finally {
      setSubmitting(false);
    }
  };

  const shareBooking = async () => {
    const text = `Surf lesson request for ${coach.name}: ${type} on ${slot || "your preferred time"}. Contact ${name.trim() || "me"} at ${contact.trim() || "your preferred contact"}.`;
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({ title: `Booking request for ${coach.name}`, text });
      return;
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-6 text-center">
        <div className="w-[72px] h-[72px] rounded-full bg-accent-soft flex items-center justify-center mb-5">
          <CheckCircle2 size={36} className="text-accent" />
        </div>
        <h2 className="font-display text-ink text-2xl font-bold mb-2">Booking confirmed</h2>
        <p className="text-ink-muted max-w-xs mb-4">
          {coach.name.split(" ")[0]} will reach out{coach.whatsapp ? " on WhatsApp" : ""} to
          confirm meeting details for {slot || "your session"}.
        </p>
        <div className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink-muted mb-6">
          Booking #{bookingId || "pending"} is saved in the admin dashboard and ready for the coach to confirm.
        </div>
        <div className="flex flex-col gap-2.5 w-full max-w-sm">
          <PrimaryButton onClick={() => router.push("/matches")}>Back to matches</PrimaryButton>
          {coach.whatsapp ? (
            <a
              href={`https://wa.me/${coach.whatsapp}?text=${encodeURIComponent(`Hi ${coach.name}, I just booked a ${type} for ${slot || "tomorrow"}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-line bg-surface px-7 py-4 text-base font-semibold flex items-center justify-center gap-2 text-ink"
            >
              Message coach on WhatsApp
            </a>
          ) : (
            <button
              onClick={shareBooking}
              className="rounded-2xl border border-line bg-surface px-7 py-4 text-base font-semibold flex items-center justify-center gap-2 text-ink"
            >
              {copied ? "Booking details copied" : "Copy booking details"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg pb-[120px]">
      <header className="flex items-center px-5 pt-5">
        <Link href={`/coach/${coach.id}`} className="text-ink flex">
          <ArrowLeft size={20} />
        </Link>
      </header>

      <div className="max-w-lg mx-auto px-6 py-4">
        <div className="flex items-center gap-3 mb-7">
          <img src={coach.photo} alt="" className="rounded-2xl object-cover" style={{ width: 52, height: 52 }} />
          <div>
            <div className="font-bold text-ink">{coach.name}</div>
            <div className="text-[13px] text-ink-muted">{locationName}</div>
          </div>
        </div>

        <SectionLabel>What do you need?</SectionLabel>
        <div className="flex flex-wrap gap-2 mb-6">
          {coach.bookingTypes.map((bt) => (
            <Pill key={bt} active={type === bt} onClick={() => setType(bt)}>
              {bt}
            </Pill>
          ))}
        </div>

        <SectionLabel>Pick a time</SectionLabel>
        <div className="flex flex-wrap gap-2 mb-6">
          {availableSlots.length === 0 && (
            <p className="text-sm text-ink-muted">No open slots right now — message the coach directly.</p>
          )}
          {availableSlots.map((d) => (
            <Pill key={d.id} active={slot === d.label} onClick={() => setSlot(d.label)}>
              {d.label}
            </Pill>
          ))}
        </div>

        <SectionLabel>Your details</SectionLabel>
        <Field label="Name">
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </Field>
        <Field label="WhatsApp or email">
          <input className={inputClass} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+212... or you@email.com" />
        </Field>

        {submitError && (
          <div className="mb-4 rounded-2xl border border-red-400/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-500">
            {submitError}
          </div>
        )}

        <SectionLabel>Summary</SectionLabel>
        <div className="bg-surface border border-line rounded-2xl p-4">
          <Row label={type} value={`${coach.price}€`} />
          <Row label="Coach" value={coach.name} />
          <Row label="Time" value={slot || "Select a time"} />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-line px-5 py-3.5 max-w-lg mx-auto">
        <PrimaryButton full disabled={!canSubmit || submitting} onClick={submit}>
          {submitting ? "Booking…" : `Confirm booking — ${coach.price}€`}
        </PrimaryButton>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display text-base font-bold text-ink mb-2.5 mt-2">{children}</h3>;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2 text-sm text-ink-muted">
      <span>{label}</span>
      <span className="text-ink font-semibold">{value}</span>
    </div>
  );
}
