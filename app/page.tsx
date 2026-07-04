// app/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Waves, Sparkles, ArrowRight } from "lucide-react";
import { useThemeMode, ThemeToggle } from "@/components/ThemeToggle";

export default function Landing() {
  const { mode, setMode } = useThemeMode();

  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1800&auto=format&fit=crop')",
          backgroundPosition: "center 65%",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--bg)EE 0%, var(--bg)99 35%, var(--bg)EE 100%)",
        }}
      />

      <header className="relative flex justify-between items-center px-8 py-7">
        <div className="flex items-center gap-2.5 text-ink font-bold text-[19px] tracking-tight">
          <Waves size={22} className="text-accent" />
          WaveMatch
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="text-sm text-ink-muted hover:text-ink transition-colors hidden sm:block"
          >
            Coach login
          </Link>
          <ThemeToggle mode={mode} setMode={setMode} />
        </div>
      </header>

      <main className="relative max-w-3xl mx-auto px-6 pt-[10vh] pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-accent-soft text-accent px-4 py-2 rounded-full text-[13px] font-semibold mb-7 border border-accent/20"
        >
          <Sparkles size={14} /> Souss-Massa, Morocco
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-[clamp(40px,7vw,72px)] leading-[1.04] font-bold text-ink tracking-tight mb-5"
        >
          Find the coach who reads
          <br />
          the wave like you do.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-ink-muted max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Swipe through real surf coaches across Taghazout, Imsouane and the rest of
          the South Morocco coast. Matched by level, language and goals — booked in
          seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link href="/onboarding">
            <span className="inline-flex items-center gap-2 rounded-2xl px-9 py-[18px] text-[17px] font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, var(--accent), #C8492A)" }}>
              Find Your Perfect Surf Coach <ArrowRight size={18} />
            </span>
          </Link>
        </motion.div>

        <div className="flex gap-7 justify-center mt-14 flex-wrap">
          {[
            ["8", "coastal spots"],
            ["120+", "verified coaches"],
            ["4.9★", "avg. rating"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display text-[26px] font-bold text-ink">{n}</div>
              <div className="text-[13px] text-ink-muted">{l}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
