// app/admin/coach/[id]/CoachEditorClient.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { nanoid } from "nanoid";
import {
  ArrowLeft,
  Save,
  Trash2,
  Plus,
  X,
  Eye,
  EyeOff,
  Image as ImageIcon,
} from "lucide-react";
import { Field, inputClass, Pill, PrimaryButton, SecondaryButton } from "@/components/ui";
import { ALL_TAGS, BOOKING_TYPES, Coach, Location, TagKey } from "@/lib/types";

const LANGUAGE_OPTIONS = ["English", "French", "Arabic", "Spanish", "German", "Portuguese", "Italian"];
const LEVEL_OPTIONS = ["beginner", "intermediate", "advanced"] as const;

export default function CoachEditorClient({
  initialCoach,
  locations,
  isNew,
}: {
  initialCoach: Coach;
  locations: Location[];
  isNew: boolean;
}) {
  const router = useRouter();
  const [coach, setCoach] = useState<Coach>(initialCoach);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [listInput, setListInput] = useState<Record<string, string>>({});

  const update = <K extends keyof Coach>(key: K, value: Coach[K]) =>
    setCoach((c) => ({ ...c, [key]: value }));

  const toggleArrayItem = (key: keyof Coach, value: string) => {
    setCoach((c) => {
      const arr = (c[key] as unknown as string[]) || [];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...c, [key]: next };
    });
  };

  const addToList = (key: "gallery" | "certifications" | "boards" | "extras") => {
    const val = (listInput[key] || "").trim();
    if (!val) return;
    setCoach((c) => ({ ...c, [key]: [...(c[key] as string[]), val] }));
    setListInput((s) => ({ ...s, [key]: "" }));
  };

  const removeFromList = (key: "gallery" | "certifications" | "boards" | "extras", idx: number) => {
    setCoach((c) => ({ ...c, [key]: (c[key] as string[]).filter((_, i) => i !== idx) }));
  };

  const addSlot = () => {
    const label = (listInput.slot || "").trim();
    if (!label) return;
    setCoach((c) => ({
      ...c,
      availability: [
        ...c.availability,
        { id: nanoid(6), label, isoDate: new Date().toISOString(), booked: false },
      ],
    }));
    setListInput((s) => ({ ...s, slot: "" }));
  };

  const removeSlot = (id: string) => {
    setCoach((c) => ({ ...c, availability: c.availability.filter((s) => s.id !== id) }));
  };

  const save = async () => {
    setSaving(true);
    const res = await fetch(`/api/coaches/${isNew ? "new" : coach.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(coach),
    });
    const data = await res.json();
    setSaving(false);
    setSavedAt(new Date().toLocaleTimeString());
    if (isNew) {
      router.push(`/admin/coach/${data.id}`);
    } else {
      setCoach(data);
    }
  };

  const remove = async () => {
    if (!confirm(`Delete ${coach.name}'s profile permanently?`)) return;
    await fetch(`/api/coaches/${coach.id}`, { method: "DELETE" });
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-bg pb-24">
      <header className="sticky top-0 z-10 bg-bg/95 backdrop-blur border-b border-line px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <Link href="/admin" className="text-ink flex">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-display text-lg font-bold text-ink">
            {isNew ? "New coach profile" : coach.name || "Edit profile"}
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          {savedAt && <span className="text-xs text-ink-muted hidden sm:inline">Saved {savedAt}</span>}
          {!isNew && (
            <button
              onClick={remove}
              className="text-red-400 border border-red-400/30 rounded-xl p-2.5 hover:bg-red-400/10"
            >
              <Trash2 size={16} />
            </button>
          )}
          <PrimaryButton onClick={save} disabled={saving}>
            <Save size={16} /> {saving ? "Saving…" : "Save"}
          </PrimaryButton>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Publish toggle */}
        <div className="flex items-center justify-between bg-surface border border-line rounded-2xl p-4 mb-7">
          <div className="flex items-center gap-2.5">
            {coach.published ? (
              <Eye size={18} className="text-accent" />
            ) : (
              <EyeOff size={18} className="text-ink-muted" />
            )}
            <div>
              <div className="font-semibold text-ink text-sm">
                {coach.published ? "Published" : "Draft"}
              </div>
              <div className="text-xs text-ink-muted">
                {coach.published
                  ? "Visible in matching and location pages"
                  : "Hidden from travelers until published"}
              </div>
            </div>
          </div>
          <button
            onClick={() => update("published", !coach.published)}
            className={`w-12 h-7 rounded-full relative transition-colors ${
              coach.published ? "bg-accent" : "bg-line"
            }`}
          >
            <span
              className="absolute top-1 w-5 h-5 rounded-full bg-white transition-all"
              style={{ left: coach.published ? 26 : 4 }}
            />
          </button>
        </div>

        <SectionTitle>Basics</SectionTitle>
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Full name">
            <input className={inputClass} value={coach.name} onChange={(e) => update("name", e.target.value)} />
          </Field>
          <Field label="Age">
            <input
              type="number"
              className={inputClass}
              value={coach.age}
              onChange={(e) => update("age", Number(e.target.value))}
            />
          </Field>
          <Field label="Nationality">
            <input
              className={inputClass}
              value={coach.nationality}
              onChange={(e) => update("nationality", e.target.value)}
            />
          </Field>
          <Field label="Years surfing">
            <input
              type="number"
              className={inputClass}
              value={coach.years}
              onChange={(e) => update("years", Number(e.target.value))}
            />
          </Field>
          <Field label="Price per lesson (€)">
            <input
              type="number"
              className={inputClass}
              value={coach.price}
              onChange={(e) => update("price", Number(e.target.value))}
            />
          </Field>
          <Field label="Response time">
            <input
              className={inputClass}
              value={coach.responseTime}
              onChange={(e) => update("responseTime", e.target.value)}
              placeholder="~10 min"
            />
          </Field>
        </div>

        <Field label="Location">
          <select
            className={inputClass}
            value={coach.location}
            onChange={(e) => update("location", e.target.value)}
          >
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex items-center gap-2.5 mb-6 mt-1">
          <input
            type="checkbox"
            id="verified"
            checked={coach.verified}
            onChange={(e) => update("verified", e.target.checked)}
            className="w-4 h-4 accent-accent"
          />
          <label htmlFor="verified" className="text-sm text-ink">
            Verified badge
          </label>
        </div>

        <SectionTitle>Languages & level</SectionTitle>
        <FieldLabel>Languages spoken</FieldLabel>
        <div className="flex flex-wrap gap-2 mb-5">
          {LANGUAGE_OPTIONS.map((l) => (
            <Pill key={l} active={coach.languages.includes(l)} onClick={() => toggleArrayItem("languages", l)}>
              {l}
            </Pill>
          ))}
        </div>
        <FieldLabel>Teaches levels</FieldLabel>
        <div className="flex flex-wrap gap-2 mb-6">
          {LEVEL_OPTIONS.map((l) => (
            <Pill key={l} active={coach.level.includes(l)} onClick={() => toggleArrayItem("level", l)}>
              {l}
            </Pill>
          ))}
        </div>

        <SectionTitle>Personality tags</SectionTitle>
        <div className="flex flex-wrap gap-2 mb-7">
          {(Object.keys(ALL_TAGS) as TagKey[]).map((tg) => (
            <Pill key={tg} active={coach.tags.includes(tg)} onClick={() => toggleArrayItem("tags", tg)}>
              {ALL_TAGS[tg].emoji} {ALL_TAGS[tg].label}
            </Pill>
          ))}
        </div>

        <SectionTitle>Story</SectionTitle>
        <Field label="Teaching style (one-liner, shown on swipe cards)">
          <textarea
            className={inputClass}
            rows={2}
            value={coach.style}
            onChange={(e) => update("style", e.target.value)}
          />
        </Field>
        <Field label="About me (full bio)">
          <textarea
            className={inputClass}
            rows={4}
            value={coach.bio}
            onChange={(e) => update("bio", e.target.value)}
          />
        </Field>
        <Field label="Teaching philosophy">
          <textarea
            className={inputClass}
            rows={3}
            value={coach.philosophy}
            onChange={(e) => update("philosophy", e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Favorite wave">
            <input
              className={inputClass}
              value={coach.favoriteWave}
              onChange={(e) => update("favoriteWave", e.target.value)}
            />
          </Field>
          <Field label="Fun fact">
            <input className={inputClass} value={coach.funFact} onChange={(e) => update("funFact", e.target.value)} />
          </Field>
        </div>

        <SectionTitle>Photos</SectionTitle>
        <Field label="Main portrait photo URL">
          <input className={inputClass} value={coach.photo} onChange={(e) => update("photo", e.target.value)} />
        </Field>
        {coach.photo && (
          <img src={coach.photo} alt="" className="w-24 h-24 rounded-xl object-cover mb-4 border border-line" />
        )}
        <ListEditor
          label="Gallery photo URLs"
          items={coach.gallery}
          inputValue={listInput.gallery || ""}
          onInputChange={(v) => setListInput((s) => ({ ...s, gallery: v }))}
          onAdd={() => addToList("gallery")}
          onRemove={(i) => removeFromList("gallery", i)}
          placeholder="https://images.unsplash.com/..."
          icon={<ImageIcon size={13} />}
        />

        <SectionTitle>Certifications & equipment</SectionTitle>
        <ListEditor
          label="Certifications"
          items={coach.certifications}
          inputValue={listInput.certifications || ""}
          onInputChange={(v) => setListInput((s) => ({ ...s, certifications: v }))}
          onAdd={() => addToList("certifications")}
          onRemove={(i) => removeFromList("certifications", i)}
          placeholder="ISA Level 2 Instructor"
        />
        <ListEditor
          label="Boards available"
          items={coach.boards}
          inputValue={listInput.boards || ""}
          onInputChange={(v) => setListInput((s) => ({ ...s, boards: v }))}
          onAdd={() => addToList("boards")}
          onRemove={(i) => removeFromList("boards", i)}
          placeholder="Soft-top longboards"
        />
        <ListEditor
          label="Extras (drone filming, sunrise sessions, etc.)"
          items={coach.extras}
          inputValue={listInput.extras || ""}
          onInputChange={(v) => setListInput((s) => ({ ...s, extras: v }))}
          onAdd={() => addToList("extras")}
          onRemove={(i) => removeFromList("extras", i)}
          placeholder="Drone filming"
        />

        <SectionTitle>Booking</SectionTitle>
        <FieldLabel>Booking types offered</FieldLabel>
        <div className="flex flex-wrap gap-2 mb-6">
          {BOOKING_TYPES.map((bt) => (
            <Pill key={bt} active={coach.bookingTypes.includes(bt)} onClick={() => toggleArrayItem("bookingTypes", bt)}>
              {bt}
            </Pill>
          ))}
        </div>
        <Field label="WhatsApp number (digits only, with country code)">
          <input
            className={inputClass}
            value={coach.whatsapp || ""}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="212600000000"
          />
        </Field>

        <FieldLabel>Available time slots</FieldLabel>
        <div className="flex flex-col gap-2 mb-3">
          {coach.availability.map((slot) => (
            <div
              key={slot.id}
              className="flex items-center justify-between bg-surface border border-line rounded-xl px-3.5 py-2.5"
            >
              <span className="text-sm text-ink">
                {slot.label} {slot.booked && <span className="text-xs text-ink-muted">(booked)</span>}
              </span>
              <button onClick={() => removeSlot(slot.id)} className="text-ink-muted">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mb-8">
          <input
            className={inputClass}
            value={listInput.slot || ""}
            onChange={(e) => setListInput((s) => ({ ...s, slot: e.target.value }))}
            placeholder="e.g. Tomorrow, 8:00"
            onKeyDown={(e) => e.key === "Enter" && addSlot()}
          />
          <SecondaryButton onClick={addSlot}>
            <Plus size={15} />
          </SecondaryButton>
        </div>

        <div className="flex justify-end pt-4 border-t border-line">
          <PrimaryButton onClick={save} disabled={saving}>
            <Save size={16} /> {saving ? "Saving…" : "Save profile"}
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-lg font-bold text-ink mt-9 mb-4 first:mt-0">{children}</h2>;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-2">
      {children}
    </span>
  );
}

function ListEditor({
  label,
  items,
  inputValue,
  onInputChange,
  onAdd,
  onRemove,
  placeholder,
  icon,
}: {
  label: string;
  items: string[];
  inputValue: string;
  onInputChange: (v: string) => void;
  onAdd: () => void;
  onRemove: (idx: number) => void;
  placeholder?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <FieldLabel>{label}</FieldLabel>
      <div className="flex flex-col gap-2 mb-2.5">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-surface border border-line rounded-xl px-3.5 py-2.5"
          >
            <span className="text-sm text-ink flex items-center gap-2 truncate">
              {icon} <span className="truncate">{item}</span>
            </span>
            <button onClick={() => onRemove(i)} className="text-ink-muted shrink-0 ml-2">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className={inputClass}
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={placeholder}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), onAdd())}
        />
        <SecondaryButton onClick={onAdd}>
          <Plus size={15} />
        </SecondaryButton>
      </div>
    </div>
  );
}
