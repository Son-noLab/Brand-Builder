import {
  MASLOW,
  PRODUCTO_REAL,
  PRODUCTO_AUMENTADO,
  TIEMPOS,
  Option,
} from "./schema";

export type Act = "intro" | "marca" | "producto" | "cliente" | "sintesis";

export type Step =
  | {
      kind: "act-intro";
      id: string;
      act: Act;
      actLabel: string;
      title: string;
      subtitle: string;
    }
  | {
      kind: "text";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
      helper?: string;
      path: string;
      placeholder: string;
      multiline?: boolean;
      suggestions?: string[];
    }
  | {
      kind: "cards";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
      helper?: string;
      path: string;
      notePath?: string;
      notePrompt?: string;
      options: Option[];
      min: number;
      max: number;
    }
  | {
      kind: "scale";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
      helper?: string;
      path: string;
      options: Option[];
    }
  | {
      kind: "fourp";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
      helper?: string;
    }
  | {
      kind: "polarity";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
      helper?: string;
    }
  | {
      kind: "equation";
      id: string;
      act: Act;
      eyebrow: string;
      prompt: string;
    };

export const STEPS: Step[] = [
  // ── Acto I — La marca / emisor ──────────────────────────────
  {
    kind: "act-intro",
    id: "act-marca",
    act: "marca",
    actLabel: "Acto I",
    title: "Tu marca",
    subtitle: "El emisor. El idioma, la identidad y la dirección.",
  },
  {
    kind: "text",
    id: "brand-name",
    act: "marca",
    eyebrow: "Identidad",
    prompt: "¿Cómo se llama tu marca?",
    helper: "El nombre con el que el mundo la conocerá.",
    path: "brand.name",
    placeholder: "no.Lab",
  },
  {
    kind: "text",
    id: "brand-specialty",
    act: "marca",
    eyebrow: "Especialidad",
    prompt: "¿En qué eres inevitablemente bueno?",
    helper: "Tu especialidad. Una frase, sin rodeos.",
    path: "brand.specialty",
    placeholder: "Construir marcas que no se pueden ignorar",
    suggestions: ["Diseño", "Estrategia", "Tecnología", "Bienestar", "Educación"],
  },
  {
    kind: "text",
    id: "brand-origin",
    act: "marca",
    eyebrow: "Espina de origen",
    prompt: "¿Qué te hizo empezar?",
    helper: "La motivación o el punto de dolor que dio origen a la marca.",
    path: "brand.originMotivation",
    placeholder: "Vi marcas valiosas volverse invisibles por no saber contarse",
    multiline: true,
    suggestions: [
      "Vi un problema que nadie resolvía bien",
      "Me cansé de las soluciones a medias",
      "Quise hacerlo como me hubiera gustado encontrarlo",
      "Viví ese dolor en carne propia",
      "Sentí que faltaba algo con alma",
    ],
  },
  {
    kind: "text",
    id: "brand-ideal",
    act: "marca",
    eyebrow: "Mundo ideal",
    prompt: "¿Qué mundo quieres construir?",
    helper: "El estado ideal que tu marca quiere hacer real.",
    path: "brand.idealWorld",
    placeholder: "Un mundo donde las buenas ideas se vuelven inevitables",
    multiline: true,
    suggestions: [
      "Un mundo donde esto ya no sea un problema",
      "Un estándar nuevo en mi categoría",
      "Que lo excepcional se vuelva lo normal",
      "Personas más libres gracias a lo que hago",
      "Una comunidad que comparte mi visión",
    ],
  },

  // ── Acto II — El producto / mensaje ─────────────────────────
  {
    kind: "act-intro",
    id: "act-producto",
    act: "producto",
    actLabel: "Acto II",
    title: "Tu producto",
    subtitle: "El puente. Lo que entregas y el rol que cumple.",
  },
  {
    kind: "cards",
    id: "producto-central",
    act: "producto",
    eyebrow: "Producto central · idioma emocional",
    prompt: "¿Qué necesidad profunda satisfaces?",
    helper: "Elige 1 a 3. Esto define el idioma emocional de tu marca.",
    path: "product.central",
    notePath: "product.centralNote",
    notePrompt: "Matiza esa necesidad (opcional)",
    options: MASLOW,
    min: 1,
    max: 3,
  },
  {
    kind: "cards",
    id: "producto-real",
    act: "producto",
    eyebrow: "Producto real",
    prompt: "¿Qué recibe el cliente, concretamente?",
    helper: "Lo tangible que entregas. Elige todo lo que aplique.",
    path: "product.real",
    notePath: "product.realNote",
    notePrompt: "Descríbelo en pocas palabras (opcional)",
    options: PRODUCTO_REAL,
    min: 1,
    max: 6,
  },
  {
    kind: "cards",
    id: "producto-aumentado",
    act: "producto",
    eyebrow: "Producto aumentado",
    prompt: "¿Qué lo lleva más allá de la compra?",
    helper: "Lo que convierte un cliente en un creyente. Elige lo que aplique.",
    path: "product.augmented",
    notePath: "product.augmentedNote",
    notePrompt: "Añade un detalle propio (opcional)",
    options: PRODUCTO_AUMENTADO,
    min: 0,
    max: 6,
  },

  // ── Acto III — El cliente / receptor ────────────────────────
  {
    kind: "act-intro",
    id: "act-cliente",
    act: "cliente",
    actLabel: "Acto III",
    title: "Tu cliente",
    subtitle: "El receptor. Para quién existe y qué transformación necesita.",
  },
  {
    kind: "text",
    id: "cliente-real",
    act: "cliente",
    eyebrow: "Mundo real",
    prompt: "¿Cómo vive hoy tu cliente?",
    helper: "Su situación actual, antes de ti.",
    path: "customer.realWorld",
    placeholder: "Tiene un gran producto pero nadie lo entiende",
    multiline: true,
    suggestions: [
      "Tiene algo valioso pero nadie lo nota",
      "Está estancado y no sabe por qué",
      "Prueba muchas cosas sin resultados",
      "Se siente abrumado por las opciones",
      "Sabe que puede más, pero no cómo",
    ],
  },
  {
    kind: "text",
    id: "cliente-espina",
    act: "cliente",
    eyebrow: "Espina",
    prompt: "¿Qué le duele o le falta?",
    helper: "La tensión, carencia o motivación que lo mueve.",
    path: "customer.spine",
    placeholder: "Siente que su marca no está a la altura de su ambición",
    multiline: true,
    suggestions: [
      "Frustración por no avanzar",
      "Miedo a quedarse atrás",
      "Cansancio de improvisar",
      "Deseo de ser tomado en serio",
      "Necesidad de claridad",
    ],
  },
  {
    kind: "text",
    id: "cliente-ideal",
    act: "cliente",
    eyebrow: "Mundo ideal",
    prompt: "¿A dónde quiere llegar?",
    helper: "El estado ideal que desea alcanzar.",
    path: "customer.idealWorld",
    placeholder: "Ser una referencia imposible de ignorar en su categoría",
    multiline: true,
    suggestions: [
      "Ser un referente en lo suyo",
      "Tener claridad y dirección",
      "Que su marca hable por él",
      "Crecer sin perder su esencia",
      "Sentirse por fin en control",
    ],
  },
  {
    kind: "scale",
    id: "cliente-tiempo",
    act: "cliente",
    eyebrow: "Tiempo",
    prompt: "¿En cuánto tiempo espera transformarse?",
    helper: "Desliza para situar el horizonte de la transformación.",
    path: "customer.time",
    options: TIEMPOS,
  },
  {
    kind: "fourp",
    id: "cliente-4p",
    act: "cliente",
    eyebrow: "4P del marketing",
    prompt: "Las cuatro palancas",
    helper: "Producto, Precio, Plaza, Promoción. Una frase en cada una.",
  },

  // ── Acto IV — Síntesis ──────────────────────────────────────
  {
    kind: "act-intro",
    id: "act-sintesis",
    act: "sintesis",
    actLabel: "Acto IV",
    title: "La síntesis",
    subtitle: "Definir los límites y cerrar la ecuación.",
  },
  {
    kind: "polarity",
    id: "polaridad",
    act: "sintesis",
    eyebrow: "Qué es / Qué no es",
    prompt: "Define tus límites",
    helper: "Una marca también se define por lo que rechaza.",
  },
  {
    kind: "equation",
    id: "ecuacion",
    act: "sintesis",
    eyebrow: "Ecuación no.Lab",
    prompt: "Tu marca, en una sola fórmula",
  },
];

export const TOTAL_INPUT_STEPS = STEPS.length;
