// no.Lab Brand Builder™ — modelo de datos y catálogos estratégicos
// Toda la lógica estratégica de no.Lab vive aquí:
//   Mundo Real → Espina / Motivación → Producto / Puente → Mundo Ideal → Tiempo

export const SCHEMA_VERSION = "1.0.0";

/** Opción visual seleccionable (tarjeta / chip). */
export interface Option {
  id: string;
  label: string;
  /** Idioma emocional / matiz que la opción aporta al ADN. */
  hint?: string;
  /** Glifo o símbolo breve para la tarjeta. */
  glyph?: string;
}

// ─────────────────────────────────────────────────────────────
// Producto central — Pirámide de Maslow (idioma emocional)
// ─────────────────────────────────────────────────────────────
export const MASLOW: Option[] = [
  { id: "seguridad", label: "Seguridad", hint: "Protección, certeza, estabilidad.", glyph: "◇" },
  { id: "pertenencia", label: "Pertenencia", hint: "Formar parte, ser aceptado.", glyph: "◈" },
  { id: "reconocimiento", label: "Reconocimiento", hint: "Estatus, respeto, ser visto.", glyph: "✦" },
  { id: "crecimiento", label: "Crecimiento", hint: "Aprender, evolucionar, mejorar.", glyph: "↗" },
  { id: "autorrealizacion", label: "Autorrealización", hint: "Ser quien se está destinado a ser.", glyph: "△" },
  { id: "libertad", label: "Libertad", hint: "Autonomía, elección, soltar.", glyph: "≈" },
  { id: "control", label: "Control", hint: "Dominio, orden, poder propio.", glyph: "▣" },
  { id: "placer", label: "Placer / disfrute", hint: "Goce, belleza, experiencia.", glyph: "❍" },
];

// ─────────────────────────────────────────────────────────────
// Producto real — lo que el cliente recibe concretamente
// ─────────────────────────────────────────────────────────────
export const PRODUCTO_REAL: Option[] = [
  { id: "fisico", label: "Producto físico", glyph: "▢" },
  { id: "digital", label: "Producto digital", glyph: "▤" },
  { id: "servicio", label: "Servicio", glyph: "◷" },
  { id: "experiencia", label: "Experiencia", glyph: "✺" },
  { id: "consultoria", label: "Consultoría", glyph: "✥" },
  { id: "comunidad", label: "Comunidad", glyph: "◉" },
  { id: "contenido", label: "Contenido", glyph: "❡" },
  { id: "software", label: "Software", glyph: "⌗" },
  { id: "acompanamiento", label: "Acompañamiento", glyph: "⇲" },
  { id: "resultado", label: "Resultado medible", glyph: "∎" },
];

// ─────────────────────────────────────────────────────────────
// Producto aumentado — lo que lleva la marca más allá de la compra
// ─────────────────────────────────────────────────────────────
export const PRODUCTO_AUMENTADO: Option[] = [
  { id: "comunidad", label: "Comunidad", glyph: "◉" },
  { id: "ritual", label: "Ritual", glyph: "✶" },
  { id: "estetica", label: "Estética", glyph: "◐" },
  { id: "lenguaje", label: "Lenguaje propio", glyph: "❝" },
  { id: "postventa", label: "Experiencia postventa", glyph: "⟳" },
  { id: "personalizacion", label: "Personalización", glyph: "✎" },
  { id: "eventos", label: "Eventos", glyph: "✦" },
  { id: "beneficios", label: "Beneficios", glyph: "✚" },
  { id: "exclusividad", label: "Exclusividad", glyph: "◆" },
  { id: "pertenencia", label: "Sentido de pertenencia", glyph: "◈" },
];

// ─────────────────────────────────────────────────────────────
// Tiempo de transformación esperado
// ─────────────────────────────────────────────────────────────
export const TIEMPOS: Option[] = [
  { id: "instantaneo", label: "Instantáneo", hint: "En el momento" },
  { id: "dias", label: "Días", hint: "Una semana o menos" },
  { id: "semanas", label: "Semanas", hint: "1 a 8 semanas" },
  { id: "meses", label: "Meses", hint: "Un trimestre" },
  { id: "ano", label: "Un año", hint: "Ciclo completo" },
  { id: "anos", label: "Años", hint: "Transformación profunda" },
];

// ─────────────────────────────────────────────────────────────
// Estructura de datos de una sesión de marca
// ─────────────────────────────────────────────────────────────
export interface BrandData {
  brand: {
    name: string;
    specialty: string;
    originMotivation: string; // espina de origen
    idealWorld: string;
  };
  product: {
    central: string[]; // ids Maslow
    centralNote: string;
    real: string[]; // ids producto real
    realNote: string;
    augmented: string[]; // ids producto aumentado
    augmentedNote: string;
  };
  customer: {
    realWorld: string;
    spine: string; // espina / dolor
    idealWorld: string;
    time: string; // id de TIEMPOS
    fourP: {
      producto: string;
      precio: string;
      plaza: string;
      promocion: string;
    };
  };
  positioning: {
    is: string[]; // qué es (chips)
    isNot: string[]; // qué no es (chips)
  };
  equation: {
    realWorld: string;
    spine: string;
    idealWorld: string;
    time: string;
    product: string;
  };
}

export const emptyBrand = (): BrandData => ({
  brand: { name: "", specialty: "", originMotivation: "", idealWorld: "" },
  product: {
    central: [],
    centralNote: "",
    real: [],
    realNote: "",
    augmented: [],
    augmentedNote: "",
  },
  customer: {
    realWorld: "",
    spine: "",
    idealWorld: "",
    time: "",
    fourP: { producto: "", precio: "", plaza: "", promocion: "" },
  },
  positioning: { is: [], isNot: [] },
  equation: { realWorld: "", spine: "", idealWorld: "", time: "", product: "" },
});

export const labelsFor = (catalog: Option[], ids: string[]): string[] =>
  ids
    .map((id) => catalog.find((o) => o.id === id)?.label)
    .filter((x): x is string => Boolean(x));
