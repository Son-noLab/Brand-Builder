"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { Step } from "@/lib/steps";

function getIn(obj: any, path: string): any {
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

export function TextScene({ step }: { step: Extract<Step, { kind: "text" }> }) {
  const { data, set } = useBrandStore();
  const value: string = getIn(data, step.path) ?? "";
  const hasSuggestions = Boolean(step.suggestions?.length);
  // Con recomendaciones no forzamos el teclado: el usuario elige por tap.
  const autoFocus = !hasSuggestions;

  return (
    <div className="w-full max-w-2xl">
      {/* Recomendaciones primero: completar por tap, sin escribir. */}
      {step.suggestions && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-wrap gap-2"
        >
          {step.suggestions.map((s) => {
            const active = value.trim() === s;
            return (
              <button
                key={s}
                onClick={() => set(step.path, active ? "" : s)}
                className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                  active
                    ? "border-lab/70 bg-lab-glow text-bone"
                    : "border-bone/15 text-bone-dim hover:border-lab/40 hover:text-bone"
                }`}
              >
                {s}
              </button>
            );
          })}
        </motion.div>
      )}

      {step.multiline ? (
        <textarea
          autoFocus={autoFocus}
          rows={2}
          value={value}
          onChange={(e) => set(step.path, e.target.value)}
          placeholder={step.placeholder}
          className="w-full resize-none border-b border-bone/15 bg-transparent pb-3 text-2xl font-light leading-relaxed text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/60 sm:text-3xl"
        />
      ) : (
        <input
          autoFocus={autoFocus}
          value={value}
          onChange={(e) => set(step.path, e.target.value)}
          placeholder={step.placeholder}
          className="w-full border-b border-bone/15 bg-transparent pb-3 text-3xl font-light text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/60 sm:text-4xl"
        />
      )}

      {hasSuggestions && (
        <p className="mt-3 text-xs text-bone-faint">
          Toca una opción o escribe la tuya.
        </p>
      )}
    </div>
  );
}
