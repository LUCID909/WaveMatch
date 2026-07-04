// app/admin/page.tsx
import Link from "next/link";
import { getAllCoaches, getAllBookings } from "@/lib/db";
import { Waves, Plus, Star, ShieldCheck, EyeOff } from "lucide-react";

export default function AdminDashboard() {
  const coaches = getAllCoaches({ includeUnpublished: true });
  const bookings = getAllBookings();
  const pending = bookings.filter((b) => b.status === "pending");

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-line px-6 py-5 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <Waves size={20} className="text-accent" /> WaveMatch <span className="text-ink-muted font-normal">/ Admin</span>
        </Link>
        <Link
          href="/admin/coach/new"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, var(--accent), #C8492A)" }}
        >
          <Plus size={16} /> New coach profile
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-3 gap-4 mb-10">
          <StatCard label="Coach profiles" value={String(coaches.length)} />
          <StatCard label="Pending bookings" value={String(pending.length)} accent />
          <StatCard label="Total bookings" value={String(bookings.length)} />
        </div>

        <section className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-display text-xl font-bold text-ink">Coach profiles</h2>
            <span className="text-sm text-ink-muted">{coaches.length} total</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {coaches.map((c) => (
              <Link
                key={c.id}
                href={`/admin/coach/${c.id}`}
                className="flex items-center gap-4 bg-surface border border-line rounded-2xl p-3.5 hover:border-accent/40 transition-colors"
              >
                <img src={c.photo} alt="" className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-ink">{c.name}</span>
                    {c.verified && <ShieldCheck size={14} className="text-accent" />}
                    {!c.published && (
                      <span className="text-[11px] bg-surface-alt text-ink-muted px-2 py-0.5 rounded-full flex items-center gap-1">
                        <EyeOff size={10} /> Draft
                      </span>
                    )}
                  </div>
                  <div className="text-[13px] text-ink-muted flex items-center gap-1 mt-0.5">
                    <Star size={11} className="text-sand" /> {c.rating} · {c.price}€ / lesson
                  </div>
                </div>
                <span className="text-sm text-accent font-medium">Edit →</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-display text-xl font-bold text-ink">Recent bookings</h2>
            <Link href="/admin/bookings" className="text-sm text-accent font-medium">
              View all →
            </Link>
          </div>
          <div className="flex flex-col gap-2.5">
            {bookings.slice(0, 5).map((b) => {
              const coach = coaches.find((c) => c.id === b.coachId);
              return (
                <div
                  key={b.id}
                  className="flex items-center justify-between bg-surface border border-line rounded-2xl p-4"
                >
                  <div>
                    <div className="font-semibold text-ink text-sm">
                      {b.type} with {coach?.name || b.coachId}
                    </div>
                    <div className="text-[13px] text-ink-muted mt-0.5">
                      {b.customerName} · {b.slotLabel} · {b.price}€
                    </div>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
              );
            })}
            {bookings.length === 0 && <p className="text-ink-muted text-sm">No bookings yet.</p>}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="bg-surface border border-line rounded-2xl p-5">
      <div className={`font-display text-3xl font-bold ${accent ? "text-accent" : "text-ink"}`}>
        {value}
      </div>
      <div className="text-sm text-ink-muted mt-1">{label}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-sand/20 text-sand",
    accepted: "bg-teal/20 text-teal",
    rejected: "bg-red-500/15 text-red-400",
    completed: "bg-accent-soft text-accent",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${colors[status] || ""}`}>
      {status}
    </span>
  );
}
