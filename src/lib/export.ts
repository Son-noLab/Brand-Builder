import {
  BrandData,
  SCHEMA_VERSION,
  MASLOW,
  PRODUCTO_REAL,
  PRODUCTO_AUMENTADO,
  TIEMPOS,
  labelsFor,
} from "./schema";
import { buildEquation, brandLanguage } from "./equation";

/** Estructura estratégica final, lista para estrategia / branding / PDF. */
export function buildResult(b: BrandData) {
  const time = TIEMPOS.find((t) => t.id === b.customer.time)?.label ?? "";
  return {
    meta: {
      product: "no.Lab Brand Builder™",
      schemaVersion: SCHEMA_VERSION,
      generatedAt: new Date().toISOString(),
    },
    adnDeMarca: {
      nombre: b.brand.name,
      especialidad: b.brand.specialty,
      motivacionOrigen: b.brand.originMotivation,
      mundoIdealDeMarca: b.brand.idealWorld,
    },
    idiomaDeMarca: brandLanguage(b),
    producto: {
      central: labelsFor(MASLOW, b.product.central),
      centralNota: b.product.centralNote,
      real: labelsFor(PRODUCTO_REAL, b.product.real),
      realNota: b.product.realNote,
      aumentado: labelsFor(PRODUCTO_AUMENTADO, b.product.augmented),
      aumentadoNota: b.product.augmentedNote,
    },
    cliente: {
      mundoReal: b.customer.realWorld,
      espina: b.customer.spine,
      mundoIdeal: b.customer.idealWorld,
      tiempo: time,
      cuatroP: {
        producto: b.customer.fourP.producto,
        precio: b.customer.fourP.precio,
        plaza: b.customer.fourP.plaza,
        promocion: b.customer.fourP.promocion,
      },
    },
    posicionamiento: {
      queEs: b.positioning.is,
      queNoEs: b.positioning.isNot,
    },
    ecuacionNoLab: buildEquation(b.equation),
    resumenEstrategico: buildSummary(b),
  };
}

function buildSummary(b: BrandData): string {
  const idioma = brandLanguage(b);
  const especialidad = b.brand.specialty || "su especialidad";
  const idiomaTxt = idioma.length
    ? idioma.join(", ").toLowerCase()
    : "su idioma emocional";
  return `${b.brand.name || "La marca"} es una marca de ${especialidad} que habla el idioma de ${idiomaTxt}. Existe para llevar a su cliente desde ${b.customer.realWorld || "su mundo real"} hacia ${b.customer.idealWorld || "su mundo ideal"}, resolviendo ${b.customer.spine || "su espina"}.`;
}

export function downloadJSON(b: BrandData) {
  const data = buildResult(b);
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug =
    (b.brand.name || "marca")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "marca";
  a.href = url;
  a.download = `nolab-brand-${slug}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
