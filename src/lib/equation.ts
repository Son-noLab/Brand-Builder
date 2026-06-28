import { BrandData, TIEMPOS, labelsFor, MASLOW, PRODUCTO_REAL } from "./schema";

const fallback = (v: string, alt: string) => (v.trim() ? v.trim() : alt);

/** Prefill de la ecuación a partir de las respuestas capturadas. */
export function seedEquation(b: BrandData): BrandData["equation"] {
  const time = TIEMPOS.find((t) => t.id === b.customer.time)?.label ?? "";
  const product =
    labelsFor(PRODUCTO_REAL, b.product.real).slice(0, 2).join(" + ") ||
    b.brand.specialty;
  return {
    realWorld: b.customer.realWorld,
    spine: b.customer.spine,
    idealWorld: b.customer.idealWorld,
    time: time.toLowerCase(),
    product,
  };
}

/** Resultado automático de la ecuación no.Lab. */
export function buildEquation(eq: BrandData["equation"]): string {
  const mundoReal = fallback(eq.realWorld, "una situación que quiere cambiar");
  const espina = fallback(eq.spine, "una tensión sin resolver");
  const mundoIdeal = fallback(eq.idealWorld, "el lugar al que aspira");
  const tiempo = fallback(eq.time, "su tiempo");
  const producto = fallback(eq.product, "mi marca");
  return `Mi cliente vive / carece de ${mundoReal}, su motivación es ${espina}, para llegar a ${mundoIdeal} en ${tiempo}, necesita una solución basada en ${producto}.`;
}

/** Idioma de marca: idioma emocional derivado del producto central (Maslow). */
export function brandLanguage(b: BrandData): string[] {
  return labelsFor(MASLOW, b.product.central);
}
