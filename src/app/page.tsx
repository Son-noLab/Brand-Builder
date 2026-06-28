"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useBrandStore } from "@/store/useBrandStore";

export default function Cover() {
  const router = useRouter();
  const { start, reset, data, stepIndex } = useBrandStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  const hasProgress =
    hydrated && (stepIndex > 0 || Boolean(data.brand.name || data.brand.specialty));

  const begin = (fresh: boolean) => {
    if (fresh) reset();
    start();
    router.push("/lab");
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      {/* Aura */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(200,240,74,0.10), transparent 60%)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 text-[11px] uppercase tracking-ultra text-bone-muted"
      >
        Brand Builder™
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl text-balance text-4xl font-light leading-[1.05] text-bone sm:text-6xl"
      >
        Construye una marca
        <br />
        <span className="font-serif italic" style={{ fontFamily: "var(--font-serif)" }}>
          inevitable
        </span>
        .
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 mt-6 max-w-md text-balance text-base leading-relaxed text-bone-dim"
      >
        No es un formulario. Es una sesión de laboratorio donde descubres el
        ADN de tu marca, pieza por pieza.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 mt-12 flex flex-col items-center gap-3"
      >
        <button
          onClick={() => begin(!hasProgress)}
          className="group relative inline-flex items-center gap-3 rounded-full bg-bone px-8 py-4 text-sm font-medium text-ink transition-transform duration-300 ease-cinema hover:scale-[1.03] active:scale-[0.98]"
        >
          {hasProgress ? "Continuar sesión" : "Iniciar sesión"}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
        {hasProgress && (
          <button
            onClick={() => begin(true)}
            className="text-xs uppercase tracking-wide2 text-bone-faint transition-colors hover:text-bone-muted"
          >
            Empezar de cero
          </button>
        )}
      </motion.div>

      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center">
        <Logo className="text-lg text-bone-dim" />
      </div>
    </main>
  );
}
