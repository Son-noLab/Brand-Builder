"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";

const FIELDS: {
  key: "producto" | "precio" | "plaza" | "promocion";
  label: string;
  ph: string;
  sugs: string[];
}[] = [
  { key: "producto", label: "Producto", ph: "Qué vendes, en una frase", sugs: ["Físico", "Digital", "Servicio", "Experiencia"] },
  { key: "precio", label: "Precio", ph: "Cómo se valora / posiciona", sugs: ["Premium", "Accesible", "Por valor", "Suscripción"] },
  { key: "plaza", label: "Plaza", ph: "Dónde y cómo llega", sugs: ["Online", "Presencial", "Redes", "Boca a boca"] },
  { key: "promocion", label: "Promoción", ph: "Cómo se hace deseable", sugs: ["Contenido", "Comunidad", "Alianzas", "Publicidad"] },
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
          <div className="mt-2 flex flex-wrap gap-1.5">
            {f.sugs.map((s) => {
              const active = p[f.key].trim() === s;
              return (
                <button
                  key={s}
                  onClick={() => set(`customer.fourP.${f.key}`, active ? "" : s)}
                  className={`rounded-full border px-3 py-1 text-xs transition-all duration-200 ${
                    active
                      ? "border-lab/70 bg-lab-glow text-bone"
                      : "border-bone/12 text-bone-muted hover:border-lab/40 hover:text-bone"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
