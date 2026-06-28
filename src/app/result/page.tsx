"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useBrandStore } from "@/store/useBrandStore";
import { buildResult, downloadJSON } from "@/lib/export";
import { Logo } from "@/components/Logo";

export default function Result() {
  const router = useRouter();
  const { data, setStep } = useBrandStore();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  if (!hydrated) return <div className="min-h-screen" aria-hidden />;

  const r = buildResult(data);

  return (
    <main className="relative mx-auto max-w-5xl px-6 py-12 sm:px-10">
      {/* Top bar */}
      <header className="mb-12 flex items-center justify-between print:hidden">
        <Logo className="text-lg text-bone-dim" />
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setStep(0);
              router.push("/lab");
            }}
            className="rounded-full border border-bone/15 px-4 py-2 text-xs text-bone-dim transition-colors hover:border-bone/40 hover:text-bone"
          >
            Editar
          </button>
          <button
            onClick={() => downloadJSON(data)}
            className="rounded-full border border-bone/15 px-4 py-2 text-xs text-bone-dim transition-colors hover:border-bone/40 hover:text-bone"
          >
            Exportar JSON
          </button>
          <button
            onClick={() => window.print()}
            className="rounded-full bg-bone px-4 py-2 text-xs font-medium text-ink transition-transform hover:scale-[1.03]"
          >
            Exportar PDF
          </button>
        </div>
      </header>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        <p className="text-[11px] uppercase tracking-ultra text-lab">ADN de marca</p>
        <h1 className="mt-4 font-serif text-5xl font-light leading-[1.05] text-bone sm:text-7xl" style={{ fontFamily: "var(--font-serif)" }}>
          {r.adnDeMarca.nombre || "Tu marca"}
        </h1>
        {r.adnDeMarca.especialidad && (
          <p className="mt-4 text-xl font-light text-bone-dim">
            {r.adnDeMarca.especialidad}
          </p>
        )}
        {r.idiomaDeMarca.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {r.idiomaDeMarca.map((l) => (
              <span
                key={l}
                className="rounded-full border border-lab/30 bg-lab-glow px-4 py-1.5 text-sm text-bone"
              >
                {l}
              </span>
            ))}
          </div>
        )}
      </motion.section>

      {/* Equation — pieza central */}
      <Block delay={0.1} className="mb-16 rounded-2xl border border-lab/25 bg-lab-glow p-8">
        <p className="mb-3 text-[11px] uppercase tracking-ultra text-bone-muted">
          Ecuación no.Lab
        </p>
        <p className="text-2xl font-light leading-relaxed text-bone sm:text-3xl">
          {r.ecuacionNoLab}
        </p>
      </Block>

      {/* Mapa vivo */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card title="Mundo real" delay={0.15}>{r.cliente.mundoReal}</Card>
        <Card title="Espina" delay={0.18}>{r.cliente.espina}</Card>
        <Card title="Mundo ideal" delay={0.21}>{r.cliente.mundoIdeal}</Card>
        <Card title="Tiempo" delay={0.24}>{r.cliente.tiempo}</Card>

        <TagCard title="Producto central" tags={r.producto.central} note={r.producto.centralNota} delay={0.27} />
        <TagCard title="Producto real" tags={r.producto.real} note={r.producto.realNota} delay={0.3} />
        <TagCard title="Producto aumentado" tags={r.producto.aumentado} note={r.producto.aumentadoNota} delay={0.33} />

        <Card title="Motivación de origen" delay={0.36}>{r.adnDeMarca.motivacionOrigen}</Card>
        <Card title="Mundo ideal de marca" delay={0.39}>{r.adnDeMarca.mundoIdealDeMarca}</Card>
      </div>

      {/* 4P */}
      <Block delay={0.42} className="mt-4 rounded-2xl border border-bone/12 bg-white/[0.02] p-6">
        <p className="mb-4 text-[11px] uppercase tracking-ultra text-bone-muted">4P del marketing</p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
          {([
            ["Producto", r.cliente.cuatroP.producto],
            ["Precio", r.cliente.cuatroP.precio],
            ["Plaza", r.cliente.cuatroP.plaza],
            ["Promoción", r.cliente.cuatroP.promocion],
          ] as const).map(([k, v]) => (
            <div key={k}>
              <p className="text-xs uppercase tracking-wide text-bone-faint">{k}</p>
              <p className="mt-1 text-sm font-light text-bone-dim">{v || "—"}</p>
            </div>
          ))}
        </div>
      </Block>

      {/* Qué es / Qué no es */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Block delay={0.45} className="rounded-2xl border border-lab/25 bg-lab-glow p-6">
          <p className="mb-3 text-[11px] uppercase tracking-ultra text-bone-muted">Qué es</p>
          <div className="flex flex-wrap gap-2">
            {r.posicionamiento.queEs.length
              ? r.posicionamiento.queEs.map((x) => (
                  <span key={x} className="rounded-full border border-lab/30 px-3 py-1 text-sm text-bone">{x}</span>
                ))
              : <span className="text-sm text-bone-faint">—</span>}
          </div>
        </Block>
        <Block delay={0.48} className="rounded-2xl border border-bone/12 bg-white/[0.02] p-6">
          <p className="mb-3 text-[11px] uppercase tracking-ultra text-bone-muted">Qué no es</p>
          <div className="flex flex-wrap gap-2">
            {r.posicionamiento.queNoEs.length
              ? r.posicionamiento.queNoEs.map((x) => (
                  <span key={x} className="rounded-full border border-bone/20 px-3 py-1 text-sm text-bone-dim line-through decoration-bone-faint">{x}</span>
                ))
              : <span className="text-sm text-bone-faint">—</span>}
          </div>
        </Block>
      </div>

      {/* Resumen estratégico */}
      <Block delay={0.5} className="mt-16 border-t border-bone/10 pt-10">
        <p className="mb-3 text-[11px] uppercase tracking-ultra text-bone-muted">Resumen estratégico</p>
        <p className="max-w-3xl text-lg font-light leading-relaxed text-bone-dim">
          {r.resumenEstrategico}
        </p>
      </Block>

      <footer className="mt-16 flex items-center justify-between border-t border-bone/10 pt-6 text-xs text-bone-faint print:hidden">
        <Logo className="text-base text-bone-faint" />
        <span>Brand Builder™ · {new Date(r.meta.generatedAt).toLocaleDateString("es")}</span>
      </footer>
    </main>
  );
}

function Block({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Card({
  title,
  children,
  delay,
}: {
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  const empty = !children || (typeof children === "string" && !children.trim());
  return (
    <Block delay={delay} className="rounded-2xl border border-bone/12 bg-white/[0.02] p-6">
      <p className="mb-2 text-[11px] uppercase tracking-ultra text-bone-muted">{title}</p>
      <p className="text-base font-light leading-relaxed text-bone">
        {empty ? <span className="text-bone-faint">—</span> : children}
      </p>
    </Block>
  );
}

function TagCard({
  title,
  tags,
  note,
  delay,
}: {
  title: string;
  tags: string[];
  note?: string;
  delay: number;
}) {
  return (
    <Block delay={delay} className="rounded-2xl border border-bone/12 bg-white/[0.02] p-6">
      <p className="mb-3 text-[11px] uppercase tracking-ultra text-bone-muted">{title}</p>
      <div className="flex flex-wrap gap-2">
        {tags.length ? (
          tags.map((t) => (
            <span key={t} className="rounded-full border border-bone/15 px-3 py-1 text-sm text-bone-dim">
              {t}
            </span>
          ))
        ) : (
          <span className="text-sm text-bone-faint">—</span>
        )}
      </div>
      {note && note.trim() && (
        <p className="mt-3 text-sm font-light italic text-bone-muted">{note}</p>
      )}
    </Block>
  );
}
