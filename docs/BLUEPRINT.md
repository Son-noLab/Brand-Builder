# no.Lab Brand Builder™ — Blueprint

Documento maestro de producto. Seis entregas.

---

## Entrega 1 — Filosofía, principios UX y reglas de producto

**Principio rector.** El usuario no llena un formulario: **descubre su marca**.
Cada respuesta activa una pieza del sistema. El final es un mapa vivo, no una lista.

**Reglas de producto**

- iPad-first. Todo se resuelve con el pulgar: taps, swipes, sliders, chips.
- Una decisión por escena. Nunca saturar la pantalla.
- Escritura mínima. Texto libre solo cuando es imprescindible.
- Lenguaje humano frente al cliente; nada de jerga académica de marketing.
- Estética sobria, premium, cinematográfica, alineada con no.Lab.
- Progreso siempre persistido: la sesión se puede pausar y retomar.

**Anti-patrones (prohibido)**: apariencia de encuesta, pantallas densas, UI
corporativa genérica, formularios largos, preguntas académicas.

---

## Entrega 2 — Arquitectura de navegación e interacción

Tres rutas, una narrativa lineal con cuatro actos.

```
/         Portada — invitación, no menú
/lab      La sesión — actos y escenas con transición cinematográfica
/result   Mapa vivo — ADN, ecuación, export
```

**Actos (guion en `lib/steps.ts`):**

1. **Tu marca / emisor** — nombre, especialidad, espina de origen, mundo ideal.
2. **Tu producto / mensaje** — producto central (Maslow), real, aumentado.
3. **Tu cliente / receptor** — mundo real, espina, mundo ideal, tiempo, 4P.
4. **Síntesis** — qué es / qué no es, y la ecuación no.Lab.

Cada acto abre con una **pantalla de acto** (respiro cinematográfico) y avanza
escena a escena. Navegación: continuar (validado), atrás, salir. El botón de
avance se habilita solo cuando la escena tiene lo mínimo necesario
(`lib/validate.ts`).

---

## Entrega 3 — Sistema completo de preguntas

| Escena | Tipo de input | Captura |
|---|---|---|
| Nombre | texto corto | `brand.name` |
| Especialidad | texto + chips sugeridos | `brand.specialty` |
| Espina de origen | texto breve | `brand.originMotivation` |
| Mundo ideal de marca | texto breve | `brand.idealWorld` |
| Producto central | tarjetas (Maslow, 1–3) | `product.central` |
| Producto real | tarjetas (multi) | `product.real` |
| Producto aumentado | tarjetas (multi) | `product.augmented` |
| Mundo real del cliente | texto breve | `customer.realWorld` |
| Espina del cliente | texto breve | `customer.spine` |
| Mundo ideal del cliente | texto breve | `customer.idealWorld` |
| Tiempo | slider de escala | `customer.time` |
| 4P | 4 campos visuales | `customer.fourP` |
| Qué es / qué no es | chips de polaridad | `positioning.is/​isNot` |
| Ecuación no.Lab | campos editables + live | `equation` |

El **producto central** se resuelve con la pirámide de Maslow (Seguridad,
Pertenencia, Reconocimiento, Crecimiento, Autorrealización, Libertad, Control,
Placer); esa selección **define el idioma emocional** de la marca.

---

## Entrega 4 — Sistema visual, componentes y animaciones

**Sistema visual** (`tailwind.config.ts`, `globals.css`)

- Fondo `ink` (#08080A) casi negro; tipografía `bone` (#F4F1E9) hueso.
- Un único acento `lab` (#C8F04A), usado con disciplina: estado activo, líneas finas, glow.
- Tipografía serif italic para momentos de marca; sans para la interacción.
- Textura: grano de película sutil, auras radiales, hairlines.

**Componentes** (`components/scenes/*`)

- `ActIntroScene` — apertura de acto.
- `TextScene` — entrada de texto con sugerencias en chips.
- `CardsScene` — rejilla de tarjetas seleccionables (single/multi con tope FIFO).
- `ScaleScene` — slider tactil con etiqueta viva.
- `FourPScene` — cuatro tarjetas de las 4P.
- `PolarityScene` — chips "sí es / no es".
- `EquationScene` — fórmula editable con resultado en vivo.

**Animaciones**: transición de escena (`AnimatePresence`, fade+slide, easing
`cubic-bezier(0.22,1,0.36,1)`), entrada escalonada de tarjetas, barra de progreso
animada, glow al seleccionar. Respeta `prefers-reduced-motion`.

---

## Entrega 5 — Modelo de datos, algoritmos y resultados

**Modelo** (`lib/schema.ts`): `BrandData` con `brand`, `product`, `customer`,
`positioning`, `equation`. Persistido en LocalStorage vía Zustand `persist`.

**Algoritmos** (`lib/equation.ts`, `lib/export.ts`)

- `seedEquation` — prellena la ecuación con lo capturado (mundo real, espina,
  mundo ideal, tiempo, producto), respetando ediciones del cliente.
- `buildEquation` — genera el resultado automático:
  > *Mi cliente vive/carece de [mundo real], su motivación es [espina], para
  > llegar a [mundo ideal] en [tiempo], necesita una solución basada en [producto].*
- `brandLanguage` — deriva el idioma de marca del producto central (Maslow).
- `buildResult` — estructura estratégica final (ADN, idioma, producto ×3,
  cliente, 4P, qué es/no es, ecuación, **resumen estratégico**).
- `downloadJSON` — export JSON estructurado y versionado.

**Resultado** (`/result`): mapa vivo de tarjetas + ecuación destacada + resumen.
Export **JSON** y **PDF** (impresión con hoja de estilos clara institucional).

Camino futuro: Supabase (`sessions`, `responses`, `results`) y PDF server-side.

---

## Entrega 6 — Prompt maestro para Claude Code

> Construye **no.Lab Brand Builder™**, una app web Next.js 14 (App Router) +
> TypeScript + Tailwind + Framer Motion + Zustand, **iPad-first**, que guíe a un
> cliente a construir el ADN de su marca como una **sesión de laboratorio** —
> nunca un formulario.
>
> Estructura la experiencia en cuatro actos: **marca (emisor)**, **producto
> (mensaje)**, **cliente (receptor)** y **síntesis**, siguiendo la lógica
> *Mundo Real → Espina → Producto/Puente → Mundo Ideal → Tiempo*. Una decisión
> por escena, con transiciones cinematográficas y entrada táctil (taps, tarjetas,
> sliders, chips); escritura mínima.
>
> El producto se captura en tres escalas: **central** (pirámide de Maslow, que
> define el idioma emocional), **real** (lo tangible) y **aumentado** (lo que va
> más allá de la compra). Captura también las **4P** y la polaridad **qué es /
> qué no es**.
>
> Cierra con la **ecuación no.Lab** editable que se autocompleta con lo capturado
> y muestra el resultado en vivo. La pantalla final es un **mapa vivo** con ADN,
> idioma de marca, los tres productos, el cliente, las 4P, qué es/no es, la
> ecuación y un resumen estratégico. Exporta **JSON** y **PDF**.
>
> Estética: fondo casi negro, tipografía hueso, un único acento lima usado con
> disciplina, grano de película, hairlines. Sobrio, premium, cinematográfico.
> Persiste todo en LocalStorage para poder pausar y retomar la sesión.
