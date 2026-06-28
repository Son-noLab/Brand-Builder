"use client";

import { motion } from "framer-motion";
import { Step } from "@/lib/steps";

export function ActIntroScene({
  step,
}: {
  step: Extract<Step, { kind: "act-intro" }>;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.span
        initial={{ opacity: 0, letterSpacing: "0.5em" }}
        animate={{ opacity: 1, letterSpacing: "0.28em" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-[11px] uppercase tracking-ultra text-lab"
      >
        {step.actLabel}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 font-serif text-6xl font-light text-bone sm:text-7xl"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {step.title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-6 max-w-md text-balance text-base leading-relaxed text-bone-dim"
      >
        {step.subtitle}
      </motion.p>
    </div>
  );
}
