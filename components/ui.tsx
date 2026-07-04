// components/ui.tsx
"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import React from "react";

export function Pill({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line text-ink bg-transparent hover:border-accent/40"
      }`}
    >
      {children}
    </button>
  );
}

export function PrimaryButton({
  children,
  onClick,
  full,
  disabled,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  full?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`rounded-2xl px-7 py-4 text-base font-semibold flex items-center justify-center gap-2 transition-opacity ${
        full ? "w-full" : ""
      } ${disabled ? "bg-line text-ink-muted opacity-50 cursor-not-allowed" : "text-white cursor-pointer"} ${className}`}
      style={
        disabled
          ? {}
          : { background: "linear-gradient(135deg, var(--accent), #C8492A)" }
      }
    >
      {children}
    </motion.button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl px-6 py-3.5 text-sm font-semibold border border-line text-ink bg-surface hover:border-accent/40 transition-colors flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </button>
  );
}

export function ProgressDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex gap-1.5 justify-center mb-7">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="h-[7px] rounded-full transition-all duration-300"
          style={{
            width: i === step ? 22 : 7,
            background: i <= step ? "var(--accent)" : "var(--border)",
          }}
        />
      ))}
    </div>
  );
}

export function OptionCard({
  active,
  onClick,
  label,
  sub,
}: {
  active?: boolean;
  onClick?: () => void;
  label: string;
  sub?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left px-5 py-[18px] rounded-2xl border-[1.5px] flex justify-between items-center transition-colors ${
        active ? "border-accent bg-accent-soft" : "border-line bg-surface"
      }`}
    >
      <div>
        <div className="font-semibold text-ink text-base">{label}</div>
        {sub && <div className="text-sm text-ink-muted mt-0.5">{sub}</div>}
      </div>
      {active && <CheckCircle2 size={20} className="text-accent shrink-0 ml-3" />}
    </button>
  );
}

export function TagBadge({ emoji, label }: { emoji: string; label: string }) {
  return (
    <span className="text-xs bg-surface-alt text-ink px-2.5 py-1.5 rounded-full font-medium">
      {emoji} {label}
    </span>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-xl border border-line bg-surface text-ink px-3.5 py-2.5 text-sm outline-none focus:border-accent transition-colors";
