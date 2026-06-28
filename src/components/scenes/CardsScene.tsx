"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { Step } from "@/lib/steps";

function getIn(obj: any, path: string): any {
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

export function CardsScene({ step }: { step: Extract<Step, { kind: "cards" }> }) {
  const { data, toggle, set } = useBrandStore();
  const selected: string[] = getIn(data, step.path) ?? [];
  const note: string = step.notePath ? getIn(data, step.notePath) ?? "" : "";

  return (
    <div className="w-full max-w-4xl">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {step.options.map((opt, i) => {
          const active = selected.includes(opt.id);
          return (
            <motion.button
              key={opt.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 * i, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.96 }}
              onClick={() => toggle(step.path, opt.id, step.max)}
              className={`group relative flex min-h-[7.5rem] flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-300 ease-cinema ${
                active
                  ? "border-lab/70 bg-lab-glow shadow-[0_0_30px_-8px_rgba(200,240,74,0.4)]"
                  : "border-bone/12 bg-white/[0.02] hover:border-bone/30 hover:bg-white/[0.04]"
              }`}
            >
              <span
                className={`text-2xl transition-colors ${
                  active ? "text-lab" : "text-bone-muted group-hover:text-bone-dim"
                }`}
              >
                {opt.glyph}
              </span>
              <span className="mt-3">
                <span
                  className={`block text-sm font-medium transition-colors ${
                    active ? "text-bone" : "text-bone-dim"
                  }`}
                >
                  {opt.label}
                </span>
                {opt.hint && (
                  <span className="mt-1 block text-[11px] leading-snug text-bone-faint">
                    {opt.hint}
                  </span>
                )}
              </span>
              {active && (
                <motion.span
                  layoutId={`${step.id}-check-${opt.id}`}
                  className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-lab text-[11px] font-bold text-ink"
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {step.notePath && (
        <input
          value={note}
          onChange={(e) => set(step.notePath!, e.target.value)}
          placeholder={step.notePrompt}
          className="mt-6 w-full border-b border-bone/12 bg-transparent pb-2 text-base font-light text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/50"
        />
      )}
    </div>
  );
}
