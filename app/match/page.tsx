// app/match/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Waves, Heart, X, Sun, Moon } from "lucide-react";
import { SwipeCard } from "@/components/SwipeCard";
import { PrimaryButton } from "@/components/ui";
import { useThemeMode } from "@/components/ThemeToggle";
import { Coach, Location } from "@/lib/types";

const FAVORITES_KEY = "wavematch-favorites";

function readFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeFavorites(ids: string[]) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

export default function MatchPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { mode, setMode } = useThemeMode();

  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [locations, setLocations] = useState<Record<string, Location>>({});
  const [idx, setIdx] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "match" | "skip"; text: string } | null>(null);

  useEffect(() => {
    setFavorites(readFavorites());
    const qs = params.toString();
    Promise.all([
      fetch(`/api/coaches?${qs}`).then((r) => r.json()),
      fetch(`/api/locations`).then((r) => r.json()),
    ]).then(([coachData, locationData]) => {
      setCoaches(coachData);
      const map: Record<string, Location> = {};
      (locationData as Location[]).forEach((l) => (map[l.id] = l));
      setLocations(map);
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const current = coaches[idx];
  const next = coaches[idx + 1];

  const handleSwipe = (dir: "left" | "right") => {
    if (!current) return;
    if (dir === "right") {
      const updated = [...new Set([...favorites, current.id])];
      setFavorites(updated);
      writeFavorites(updated);
      setFeedback({ type: "match", text: `Matched with ${current.name.split(" ")[0]}` });
    } else {
      setFeedback({ type: "skip", text: `Skipped ${current.name.split(" ")[0]}` });
    }
    setIdx((i) => i + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <Waves className="text-accent animate-pulse" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex justify-between items-center px-5 pt-[18px] pb-1 max-w-[420px] mx-auto">
        <Link href="/" className="flex items-center gap-2 text-ink font-bold">
          <Waves size={20} className="text-accent" /> WaveMatch
        </Link>
        <div className="flex gap-2">
          <Link
            href="/matches"
            className="relative bg-surface-alt border border-line rounded-full p-2.5 text-ink flex"
          >
            <Heart size={16} />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            className="bg-surface-alt border border-line rounded-full p-2.5 text-ink flex"
          >
            {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      {idx >= coaches.length ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
          <Waves size={40} className="text-accent mb-4" />
          <h2 className="font-display text-ink text-2xl font-bold mb-2">That's everyone nearby</h2>
          <p className="text-ink-muted max-w-xs mb-5">
            You matched with {favorites.length} coach{favorites.length === 1 ? "" : "es"}. Review
            them and book your session.
          </p>
          <PrimaryButton onClick={() => router.push("/matches")}>View my matches</PrimaryButton>
        </div>
      ) : (
        <div className="max-w-[420px] mx-auto px-5 pt-7 pb-10">
          <div className="flex justify-between items-center mb-[18px] text-[13px]">
            <span className="text-ink-muted">
              Coach {idx + 1} of {coaches.length}
            </span>
            <span className="text-accent font-semibold flex items-center gap-1">
              <Heart size={13} fill="var(--accent)" /> {favorites.length} matched
            </span>
          </div>

          <div className="relative h-[600px]">
            <AnimatePresence>
              {feedback && (
                <motion.div
                  key={feedback.text}
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  className={`absolute left-1/2 top-3 z-20 -translate-x-1/2 rounded-full border px-3.5 py-2 text-sm font-semibold shadow-lg ${
                    feedback.type === "match"
                      ? "border-green-400/40 bg-green-500/15 text-green-600"
                      : "border-red-400/40 bg-red-500/15 text-red-500"
                  }`}
                >
                  {feedback.text}
                </motion.div>
              )}
              {next && (
                <SwipeCard
                  key={next.id}
                  coach={next}
                  locationName={locations[next.location]?.name || ""}
                  isTop={false}
                  onSwipe={() => {}}
                />
              )}
              {current && (
                <SwipeCard
                  key={current.id}
                  coach={current}
                  locationName={locations[current.location]?.name || ""}
                  isTop={true}
                  onSwipe={handleSwipe}
                />
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-[18px] mt-5">
            <RoundButton color="#F87171" onClick={() => handleSwipe("left")}>
              <X size={24} />
            </RoundButton>
            <Link href={`/coach/${current.id}`}>
              <RoundButton color="var(--teal)" size={48}>
                <span className="text-[13px] font-bold">VIEW</span>
              </RoundButton>
            </Link>
            <RoundButton color="#4ADE80" onClick={() => handleSwipe("right")}>
              <Heart size={22} />
            </RoundButton>
          </div>
        </div>
      )}
    </div>
  );
}

function RoundButton({
  children,
  onClick,
  color,
  size = 60,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  color: string;
  size?: number;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="rounded-full border-[1.5px] bg-surface flex items-center justify-center"
      style={{
        width: size,
        height: size,
        borderColor: `${color}55`,
        color,
        boxShadow: "0 8px 20px -8px rgba(0,0,0,0.3)",
      }}
    >
      {children}
    </motion.button>
  );
}
