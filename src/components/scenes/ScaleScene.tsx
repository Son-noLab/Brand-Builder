"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { Step } from "@/lib/steps";

export function ScaleScene({ step }: { step: Extract<Step, { kind: "scale" }> }) {
  const { data, set } = useBrandStore();
  const opts = step.options;
  const currentId: string = (data as any).customer.time;
  const idx = Math.max(0, opts.findIndex((o) => o.id === currentId));
  const value = currentId ? idx : Math.floor(opts.length / 2);
  const active = opts[value];

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-10 text-center">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl font-light text-bone sm:text-6xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {active.label}
        </motion.div>
        {active.hint && (
          <p className="mt-3 text-sm uppercase tracking-wide2 text-bone-muted">
            {active.hint}
          </p>
        )}
      </div>

      <input
        type="range"
        min={0}
        max={opts.length - 1}
        step={1}
        value={value}
        onChange={(e) => set(step.path, opts[Number(e.target.value)].id)}
        className="w-full"
      />

      <div className="mt-5 flex justify-between">
        {opts.map((o, i) => (
          <button
            key={o.id}
            onClick={() => set(step.path, o.id)}
            className={`text-[11px] uppercase tracking-wide transition-colors ${
              i === value && currentId ? "text-lab" : "text-bone-faint hover:text-bone-muted"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
