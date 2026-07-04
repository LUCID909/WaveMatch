// app/admin/bookings/BookingsClient.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { Booking, Coach } from "@/lib/types";

export default function BookingsClient({
  initialBookings,
  coaches,
}: {
  initialBookings: Booking[];
  coaches: Coach[];
}) {
  const [bookings, setBookings] = useState(initialBookings);
  const [filter, setFilter] = useState<string>("all");

  const updateStatus = async (id: string, status: Booking["status"]) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-line px-6 py-5 flex items-center gap-3.5">
        <Link href="/admin" className="text-ink flex">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-display text-xl font-bold text-ink">Bookings</h1>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-6">
          {["all", "pending", "accepted", "rejected", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium capitalize border ${
                filter === f ? "border-accent bg-accent-soft text-accent" : "border-line text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((b) => {
            const coach = coaches.find((c) => c.id === b.coachId);
            return (
              <div key={b.id} className="bg-surface border border-line rounded-2xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-ink">{b.type}</div>
                    <div className="text-[13px] text-ink-muted">with {coach?.name || b.coachId}</div>
                  </div>
                  <span className="font-bold text-ink">{b.price}€</span>
                </div>
                <div className="text-sm text-ink-muted mb-3">
                  {b.customerName} · {b.customerContact} · {b.slotLabel}
                </div>
                {b.status === "pending" ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(b.id, "accepted")}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold text-white"
                      style={{ background: "var(--teal)" }}
                    >
                      <Check size={15} /> Accept
                    </button>
                    <button
                      onClick={() => updateStatus(b.id, "rejected")}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold border border-line text-ink"
                    >
                      <X size={15} /> Decline
                    </button>
                  </div>
                ) : (
                  <span className="text-xs font-semibold capitalize text-ink-muted">{b.status}</span>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && <p className="text-ink-muted text-sm">No bookings here.</p>}
        </div>
      </main>
    </div>
  );
}
