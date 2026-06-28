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

  return (
    <div className="w-full max-w-2xl">
      {step.multiline ? (
        <textarea
          autoFocus
          rows={3}
          value={value}
          onChange={(e) => set(step.path, e.target.value)}
          placeholder={step.placeholder}
          className="w-full resize-none border-b border-bone/15 bg-transparent pb-3 text-2xl font-light leading-relaxed text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/60 sm:text-3xl"
        />
      ) : (
        <input
          autoFocus
          value={value}
          onChange={(e) => set(step.path, e.target.value)}
          placeholder={step.placeholder}
          className="w-full border-b border-bone/15 bg-transparent pb-3 text-3xl font-light text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/60 sm:text-4xl"
        />
      )}

      {step.suggestions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {step.suggestions.map((s) => (
            <button
              key={s}
              onClick={() => set(step.path, value ? `${value}, ${s}` : s)}
              className="rounded-full border border-bone/15 px-4 py-1.5 text-sm text-bone-dim transition-colors hover:border-lab/50 hover:text-bone"
            >
              {s}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
