"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";

const FIELDS: { key: "producto" | "precio" | "plaza" | "promocion"; label: string; ph: string }[] = [
  { key: "producto", label: "Producto", ph: "Qué vendes, en una frase" },
  { key: "precio", label: "Precio", ph: "Cómo se valora / posiciona" },
  { key: "plaza", label: "Plaza", ph: "Dónde y cómo llega" },
  { key: "promocion", label: "Promoción", ph: "Cómo se hace deseable" },
];

export function FourPScene() {
  const { data, set } = useBrandStore();
  const p = data.customer.fourP;

  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
      {FIELDS.map((f, i) => (
        <motion.div
          key={f.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-bone/12 bg-white/[0.02] p-5 transition-colors focus-within:border-lab/50"
        >
          <span className="text-[11px] uppercase tracking-ultra text-bone-muted">
            {f.label}
          </span>
          <textarea
            rows={2}
            value={p[f.key]}
            onChange={(e) => set(`customer.fourP.${f.key}`, e.target.value)}
            placeholder={f.ph}
            className="mt-2 w-full resize-none bg-transparent text-lg font-light text-bone outline-none placeholder:text-bone-faint"
          />
        </motion.div>
      ))}
    </div>
  );
}
