"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";

function ChipColumn({
  title,
  accent,
  path,
  items,
  placeholder,
  sugs,
}: {
  title: string;
  accent: "yes" | "no";
  path: "positioning.is" | "positioning.isNot";
  items: string[];
  placeholder: string;
  sugs: string[];
}) {
  const { set } = useBrandStore();
  const [draft, setDraft] = useState("");

  const addValue = (raw: string) => {
    const v = raw.trim();
    if (!v || items.includes(v)) return;
    set(path, [...items, v]);
  };
  const add = () => {
    addValue(draft);
    setDraft("");
  };
  const remove = (v: string) => set(path, items.filter((x) => x !== v));

  return (
    <div className="flex-1">
      <div className="mb-4 flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${accent === "yes" ? "bg-lab" : "bg-bone-faint"}`}
        />
        <span className="text-[11px] uppercase tracking-ultra text-bone-muted">
          {title}
        </span>
      </div>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add();
          }
        }}
        placeholder={placeholder}
        className="w-full border-b border-bone/12 bg-transparent pb-2 text-lg font-light text-bone outline-none transition-colors placeholder:text-bone-faint focus:border-lab/50"
      />
      {/* Sugerencias: tocar para añadir sin escribir. */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {sugs
          .filter((s) => !items.includes(s))
          .map((s) => (
            <button
              key={s}
              onClick={() => addValue(s)}
              className="rounded-full border border-bone/12 px-3 py-1 text-xs text-bone-muted transition-colors hover:border-lab/40 hover:text-bone"
            >
              + {s}
            </button>
          ))}
      </div>
      <div className="mt-4 flex min-h-[6rem] flex-wrap content-start gap-2">
        <AnimatePresence mode="popLayout">
          {items.map((v) => (
            <motion.button
              key={v}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => remove(v)}
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors ${
                accent === "yes"
                  ? "border-lab/40 bg-lab-glow text-bone"
                  : "border-bone/20 text-bone-dim line-through decoration-bone-faint"
              }`}
            >
              {v}
              <span className="text-bone-faint transition-colors group-hover:text-bone">×</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function PolarityScene() {
  const { data } = useBrandStore();
  return (
    <div className="flex w-full max-w-3xl flex-col gap-10 sm:flex-row sm:gap-14">
      <ChipColumn
        title="Mi marca SÍ es"
        accent="yes"
        path="positioning.is"
        items={data.positioning.is}
        placeholder="Escribe y pulsa Enter"
        sugs={["Premium", "Cercana", "Honesta", "Audaz", "Minimalista", "Humana"]}
      />
      <div className="hidden w-px self-stretch bg-bone/10 sm:block" />
      <ChipColumn
        title="Mi marca NO es"
        accent="no"
        path="positioning.isNot"
        items={data.positioning.isNot}
        placeholder="Escribe y pulsa Enter"
        sugs={["Genérica", "Fría", "Complicada", "Ruidosa", "Improvisada"]}
      />
    </div>
  );
}
