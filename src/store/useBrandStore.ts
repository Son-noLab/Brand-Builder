"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { BrandData, emptyBrand } from "@/lib/schema";
import { seedEquation } from "@/lib/equation";

type Path = string; // dot-path dentro de BrandData, p.ej. "brand.specialty"

interface BrandState {
  data: BrandData;
  stepIndex: number;
  started: boolean;
  /** Setea un valor en una ruta de la estructura. */
  set: (path: Path, value: unknown) => void;
  /** Alterna un id dentro de un arreglo (selección múltiple). */
  toggle: (path: Path, id: string, max?: number) => void;
  setStep: (i: number) => void;
  next: () => void;
  prev: () => void;
  start: () => void;
  /** Rellena la ecuación con lo capturado (idempotente: respeta ediciones). */
  primeEquation: () => void;
  reset: () => void;
}

function setIn<T>(obj: T, path: string, value: unknown): T {
  const keys = path.split(".");
  const clone: any = Array.isArray(obj) ? [...(obj as any)] : { ...obj };
  let cur = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    cur[k] = Array.isArray(cur[k]) ? [...cur[k]] : { ...cur[k] };
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
  return clone;
}

function getIn(obj: any, path: string): any {
  return path.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

export const useBrandStore = create<BrandState>()(
  persist(
    (set, get) => ({
      data: emptyBrand(),
      stepIndex: 0,
      started: false,
      set: (path, value) =>
        set((s) => ({ data: setIn(s.data, path, value) })),
      toggle: (path, id, max) =>
        set((s) => {
          const arr: string[] = getIn(s.data, path) ?? [];
          let nextArr: string[];
          if (arr.includes(id)) {
            nextArr = arr.filter((x) => x !== id);
          } else {
            if (max && arr.length >= max) {
              nextArr = [...arr.slice(1), id]; // FIFO al alcanzar el tope
            } else {
              nextArr = [...arr, id];
            }
          }
          return { data: setIn(s.data, path, nextArr) };
        }),
      setStep: (i) => set({ stepIndex: Math.max(0, i) }),
      next: () => set((s) => ({ stepIndex: s.stepIndex + 1 })),
      prev: () => set((s) => ({ stepIndex: Math.max(0, s.stepIndex - 1) })),
      start: () => set({ started: true }),
      primeEquation: () =>
        set((s) => {
          const seed = seedEquation(s.data);
          const eq = { ...s.data.equation };
          // Solo rellena campos vacíos: respeta lo que el cliente ya editó.
          (Object.keys(seed) as (keyof typeof seed)[]).forEach((k) => {
            if (!eq[k] || !eq[k].trim()) eq[k] = seed[k];
          });
          return { data: { ...s.data, equation: eq } };
        }),
      reset: () =>
        set({ data: emptyBrand(), stepIndex: 0, started: false }),
    }),
    {
      name: "nolab-brand-builder",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ data: s.data, stepIndex: s.stepIndex, started: s.started }),
    }
  )
);
