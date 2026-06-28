"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { buildEquation } from "@/lib/equation";

const PARTS: {
  key: keyof ReturnType<typeof initEq>;
  lead: string;
  ph: string;
}[] = [
  { key: "realWorld", lead: "Mi cliente vive / carece de", ph: "su mundo real" },
  { key: "spine", lead: "Su motivación / espina es", ph: "la espina" },
  { key: "idealWorld", lead: "Para llegar a", ph: "su mundo ideal" },
  { key: "time", lead: "En este tiempo", ph: "el tiempo" },
  { key: "product", lead: "Necesita una solución basada en", ph: "mi producto" },
];

function initEq() {
  return { realWorld: "", spine: "", idealWorld: "", time: "", product: "" };
}

export function EquationScene() {
  const { data, set, primeEquation } = useBrandStore();
  const eq = data.equation;

  useEffect(() => {
    primeEquation();
  }, [primeEquation]);

  return (
    <div className="w-full max-w-3xl">
      <div className="space-y-4">
        {PARTS.map((part, i) => (
          <motion.div
            key={part.key}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3"
          >
            <span className="shrink-0 text-sm text-bone-muted sm:w-64 sm:text-right">
              {part.lead}
            </span>
            <input
              value={eq[part.key]}
              onChange={(e) => set(`equation.${part.key}`, e.target.value)}
              placeholder={part.ph}
              className="w-full flex-1 border-b border-bone/12 bg-transparent pb-1.5 text-lg font-light text-lab outline-none transition-colors placeholder:text-bone-faint focus:border-lab/60"
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 rounded-2xl border border-lab/25 bg-lab-glow p-6"
      >
        <p className="mb-2 text-[11px] uppercase tracking-ultra text-bone-muted">
          Resultado automático
        </p>
        <p className="text-lg font-light leading-relaxed text-bone sm:text-xl">
          {buildEquation(eq)}
        </p>
      </motion.div>
    </div>
  );
}
