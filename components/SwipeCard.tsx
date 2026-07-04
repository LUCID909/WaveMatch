// components/SwipeCard.tsx
"use client";

import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { MapPin, Star, Clock, ShieldCheck, Languages } from "lucide-react";
import { ALL_TAGS, Coach } from "@/lib/types";

export function SwipeCard({
  coach,
  locationName,
  isTop,
  onSwipe,
}: {
  coach: Coach;
  locationName: string;
  isTop: boolean;
  onSwipe: (dir: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const likeOpacity = useTransform(x, [20, 120], [0, 1]);
  const nopeOpacity = useTransform(x, [-120, -20], [1, 0]);

  return (
    <motion.div
      className="absolute w-full"
      style={{ x, rotate, zIndex: isTop ? 2 : 1, cursor: isTop ? "grab" : "default" }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.12}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (info.offset.x > 110) onSwipe("right");
        else if (info.offset.x < -110) onSwipe("left");
      }}
      animate={isTop ? { scale: 1, y: 0 } : { scale: 0.96, y: 14 }}
      initial={false}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      whileTap={isTop ? { scale: 0.98 } : undefined}
    >
      <div
        className="rounded-[28px] overflow-hidden bg-surface border border-line"
        style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.4)" }}
      >
        <div className="relative h-[420px]">
          <img src={coach.photo} alt={coach.name} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.75) 100%)" }}
          />

          {isTop && (
            <>
              <motion.div
                style={{ opacity: likeOpacity }}
                className="absolute top-6 left-6 border-[3px] border-green-400 text-green-400 px-3.5 py-1.5 rounded-[10px] font-extrabold text-[22px] tracking-wide"
                initial={false}
              >
                MATCH
              </motion.div>
              <motion.div
                style={{ opacity: nopeOpacity }}
                className="absolute top-6 right-6 border-[3px] border-red-400 text-red-400 px-3.5 py-1.5 rounded-[10px] font-extrabold text-[22px] tracking-wide"
                initial={false}
              >
                SKIP
              </motion.div>
            </>
          )}

          {coach.verified && (
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur text-white text-xs font-semibold px-2.5 py-1.5 rounded-full flex items-center gap-1.5">
              <ShieldCheck size={13} /> Verified
            </div>
          )}

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="font-display text-2xl font-bold">
              {coach.name.split(" ")[0]}, {coach.age}
            </div>
            <div className="flex items-center gap-1.5 text-[13px] opacity-90 mt-1">
              <MapPin size={13} /> {locationName} · {coach.nationality}
            </div>
          </div>
        </div>

        <div className="px-5 pt-[18px] pb-[22px]">
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {coach.tags.map((tg) => (
              <span key={tg} className="text-xs bg-surface-alt text-ink px-2.5 py-1.5 rounded-full font-medium">
                {ALL_TAGS[tg].emoji} {ALL_TAGS[tg].label}
              </span>
            ))}
          </div>

          <p className="text-sm text-ink-muted leading-relaxed mb-3.5">{coach.style}</p>

          <div className="grid grid-cols-3 gap-2.5 text-xs text-ink-muted">
            <div className="flex items-center gap-1.5">
              <Star size={14} className="text-sand" /> {coach.rating} ({coach.reviewCount})
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-teal" /> {coach.responseTime}
            </div>
            <div className="flex items-center gap-1.5">
              <Languages size={14} className="text-accent" /> {coach.languages.length} lang.
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-line flex justify-between items-center">
            <span className="text-[13px] text-ink-muted">From</span>
            <span className="text-xl font-bold text-ink">
              {coach.price}€ <span className="text-[13px] font-normal text-ink-muted">/ lesson</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export { AnimatePresence };
