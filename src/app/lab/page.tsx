"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { STEPS } from "@/lib/steps";
import { stepValid } from "@/lib/validate";
import { Logo } from "@/components/Logo";
import { ActIntroScene } from "@/components/scenes/ActIntroScene";
import { TextScene } from "@/components/scenes/TextScene";
import { CardsScene } from "@/components/scenes/CardsScene";
import { ScaleScene } from "@/components/scenes/ScaleScene";
import { FourPScene } from "@/components/scenes/FourPScene";
import { PolarityScene } from "@/components/scenes/PolarityScene";
import { EquationScene } from "@/components/scenes/EquationScene";

const ACT_NAMES: Record<string, string> = {
  marca: "Tu marca",
  producto: "Tu producto",
  cliente: "Tu cliente",
  sintesis: "Síntesis",
  intro: "",
};

export default function Lab() {
  const router = useRouter();
  const { data, stepIndex, setStep, next, prev } = useBrandStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  // Mantener el índice dentro de rango tras hidratar.
  useEffect(() => {
    if (hydrated && stepIndex > STEPS.length - 1) setStep(STEPS.length - 1);
  }, [hydrated, stepIndex, setStep]);

  if (!hydrated) {
    return <div className="min-h-screen" aria-hidden />;
  }

  const i = Math.min(stepIndex, STEPS.length - 1);
  const step = STEPS[i];
  const valid = stepValid(step, data);
  const isLast = i === STEPS.length - 1;
  const isIntro = step.kind === "act-intro";
  const progress = ((i + 1) / STEPS.length) * 100;

  const advance = () => {
    if (!valid) return;
    if (isLast) {
      router.push("/result");
    } else {
      next();
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 pt-6 sm:px-10">
        <button
          onClick={() => router.push("/")}
          className="text-base text-bone-dim transition-colors hover:text-bone"
        >
          <Logo />
        </button>
        <div className="flex items-center gap-3">
          <span className="text-[11px] uppercase tracking-wide2 text-bone-muted">
            {ACT_NAMES[step.act]}
          </span>
          <span className="text-[11px] tabular-nums text-bone-faint">
            {String(i + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
          </span>
        </div>
      </header>

      {/* Progress hairline */}
      <div className="mt-5 h-px w-full bg-bone/8 px-0">
        <motion.div
          className="h-px bg-lab"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
        />
      </div>

      {/* Scene */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-10 sm:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col items-center"
          >
            {step.kind !== "act-intro" && <SceneHeader step={step} />}

            <div className="mt-10 flex w-full justify-center">
              {step.kind === "act-intro" && <ActIntroScene step={step} />}
              {step.kind === "text" && <TextScene step={step} />}
              {step.kind === "cards" && <CardsScene step={step} />}
              {step.kind === "scale" && <ScaleScene step={step} />}
              {step.kind === "fourp" && <FourPScene />}
              {step.kind === "polarity" && <PolarityScene />}
              {step.kind === "equation" && <EquationScene />}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Footer nav */}
      <footer className="flex items-center justify-between px-6 pb-8 sm:px-10">
        <button
          onClick={prev}
          disabled={i === 0}
          className="text-sm text-bone-muted transition-colors hover:text-bone disabled:opacity-0"
        >
          ← Atrás
        </button>

        <button
          onClick={advance}
          disabled={!valid}
          className={`group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 ease-cinema ${
            valid
              ? "bg-bone text-ink hover:scale-[1.03] active:scale-[0.98]"
              : "cursor-not-allowed bg-white/5 text-bone-faint"
          }`}
        >
          {isIntro ? "Comenzar" : isLast ? "Ver mi marca" : "Continuar"}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </footer>
    </main>
  );
}

function SceneHeader({
  step,
}: {
  step: Exclude<(typeof STEPS)[number], { kind: "act-intro" }>;
}) {
  return (
    <div className="w-full max-w-3xl text-center">
      <p className="text-[11px] uppercase tracking-ultra text-lab">{step.eyebrow}</p>
      <h1 className="mt-4 text-3xl font-light leading-tight text-bone sm:text-4xl">
        {step.prompt}
      </h1>
      {"helper" in step && step.helper && (
        <p className="mt-3 text-sm text-bone-muted">{step.helper}</p>
      )}
    </div>
  );
}
