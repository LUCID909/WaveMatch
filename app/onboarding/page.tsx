// app/onboarding/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Pill, PrimaryButton, ProgressDots, OptionCard } from "@/components/ui";
import { GOALS, LANGUAGES } from "@/lib/types";

const STEPS = ["Level", "Goals", "Language", "Budget", "Destination"];
const DESTINATIONS = [
  { id: "taghazout", name: "Taghazout", tagline: "The original break" },
  { id: "tamraght", name: "Tamraght", tagline: "Laid-back village waves" },
  { id: "imsouane", name: "Imsouane", tagline: "Morocco's longest right" },
  { id: "agadir", name: "Agadir", tagline: "City beach, beginner-friendly" },
];

interface Prefs {
  level: string | null;
  goals: string[];
  languages: string[];
  budget: number;
  location: string | null;
}

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Prefs>({
    level: null,
    goals: [],
    languages: [],
    budget: 50,
    location: null,
  });

  const toggleGoal = (g: string) =>
    setData((d) => ({
      ...d,
      goals: d.goals.includes(g) ? d.goals.filter((x) => x !== g) : [...d.goals, g],
    }));
  const toggleLang = (l: string) =>
    setData((d) => ({
      ...d,
      languages: d.languages.includes(l)
        ? d.languages.filter((x) => x !== l)
        : [...d.languages, l],
    }));

  const canNext = [
    !!data.level,
    data.goals.length > 0,
    data.languages.length > 0,
    true,
    !!data.location,
  ][step];

  const next = () => {
    if (step === STEPS.length - 1) {
      const params = new URLSearchParams({
        level: data.level || "",
        goals: data.goals.join(","),
        languages: data.languages.join(","),
        budget: String(data.budget),
        location: data.location || "",
      });
      router.push(`/match?${params.toString()}`);
    } else {
      setStep(step + 1);
    }
  };
  const back = () => (step === 0 ? router.push("/") : setStep(step - 1));

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="flex items-center px-6 pt-6 max-w-xl mx-auto w-full">
        <button onClick={back} className="bg-transparent border-none text-ink-muted p-2 flex">
          <ArrowLeft size={20} />
        </button>
      </header>

      <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto px-7 pb-16 w-full">
        <ProgressDots step={step} total={STEPS.length} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <Step title="What's your level?">
                <div className="flex flex-col gap-3">
                  {["Beginner", "Intermediate", "Advanced"].map((l) => (
                    <OptionCard
                      key={l}
                      active={data.level === l.toLowerCase()}
                      onClick={() => setData((d) => ({ ...d, level: l.toLowerCase() }))}
                      label={l}
                      sub={
                        l === "Beginner"
                          ? "Never stood up, or just a few times"
                          : l === "Intermediate"
                          ? "Comfortable catching green waves"
                          : "Pushing turns, ready for bigger swell"
                      }
                    />
                  ))}
                </div>
              </Step>
            )}

            {step === 1 && (
              <Step title="What do you want?" sub="Pick as many as apply">
                <div className="flex flex-wrap gap-2.5">
                  {GOALS.map((g) => (
                    <Pill key={g} active={data.goals.includes(g)} onClick={() => toggleGoal(g)}>
                      {g}
                    </Pill>
                  ))}
                </div>
              </Step>
            )}

            {step === 2 && (
              <Step title="Preferred language" sub="Choose every language you're comfortable with">
                <div className="flex flex-wrap gap-2.5">
                  {LANGUAGES.map((l) => (
                    <Pill key={l} active={data.languages.includes(l)} onClick={() => toggleLang(l)}>
                      {l}
                    </Pill>
                  ))}
                </div>
              </Step>
            )}

            {step === 3 && (
              <Step title="What's your budget?" sub="Per lesson, in euros">
                <div className="text-center my-5">
                  <span className="font-display text-[48px] font-bold text-accent">
                    {data.budget}€
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={200}
                  step={1}
                  value={data.budget}
                  onChange={(e) => setData((d) => ({ ...d, budget: Number(e.target.value) }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ink-muted mt-2">
                  <span>20€</span>
                  <span>200€</span>
                </div>
              </Step>
            )}

            {step === 4 && (
              <Step title="Where are you headed?">
                <div className="flex flex-col gap-2.5">
                  {DESTINATIONS.map((loc) => (
                    <OptionCard
                      key={loc.id}
                      active={data.location === loc.id}
                      onClick={() => setData((d) => ({ ...d, location: loc.id }))}
                      label={loc.name}
                      sub={loc.tagline}
                    />
                  ))}
                </div>
              </Step>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8">
          <PrimaryButton full disabled={!canNext} onClick={next}>
            {step === STEPS.length - 1 ? "See my matches" : "Continue"} <ArrowRight size={16} />
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function Step({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-[28px] font-bold text-ink mb-1.5 tracking-tight">
        {title}
      </h2>
      <p className="text-ink-muted text-[15px] mb-6">{sub || "\u00A0"}</p>
      {children}
    </div>
  );
}
