# Guía de desarrollo

## Puesta en marcha

```bash
npm install
npm run dev          # http://localhost:3000
npm run dev:mobile   # accesible desde el móvil en la red local
npm run typecheck    # TypeScript
npm run lint         # ESLint
npm run build        # build de producción (úsalo antes de subir cambios grandes)
```

## Cómo está organizado el flujo

La experiencia es un **guion de escenas**, no un formulario. Todo el flujo se
define como datos en `src/lib/steps.ts` y se renderiza genéricamente en
`src/app/lab/page.tsx`. Para cambiar el orden o el contenido, normalmente solo
tocas `steps.ts`.

```
lib/schema.ts    Tipos de datos (BrandData) + catálogos (Maslow, etc.)
lib/steps.ts     Guion: array STEPS con actos y escenas
lib/validate.ts  Reglas para habilitar "Continuar" en cada escena
lib/equation.ts  Ecuación no.Lab + idioma de marca
lib/export.ts    Estructura final + descarga JSON
store/useBrandStore.ts   Estado (Zustand) persistido en LocalStorage
components/scenes/*       Un componente por TIPO de interacción
app/lab/page.tsx          Orquestador (header, transición, footer/nav)
app/result/page.tsx       Mapa vivo + export
```

## Tarea común: añadir una pregunta nueva

### Caso 1 — Reutiliza un tipo de escena existente

Tipos disponibles: `text`, `cards`, `scale`, `fourp`, `polarity`, `equation`,
`act-intro`.

1. **Dato** — añade el campo en `BrandData` (`lib/schema.ts`) y en `emptyBrand()`.
2. **Escena** — añade un objeto al array `STEPS` (`lib/steps.ts`) en la posición
   deseada. Ej. una pregunta de texto:

   ```ts
   {
     kind: "text",
     id: "brand-tono",
     act: "marca",
     eyebrow: "Tono",
     prompt: "¿Cómo suena tu marca?",
     helper: "Una palabra basta.",
     path: "brand.tone",          // ruta dentro de BrandData
     placeholder: "Directa, cálida, precisa",
   }
   ```
3. **Validación** (opcional) — si necesita regla propia, ajústala en
   `lib/validate.ts`. Para `text` ya valida "no vacío" por defecto.
4. **Resultado** — muéstrala en `app/result/page.tsx` y, si aplica, en
   `lib/export.ts` (`buildResult`).

> El `path` es una ruta con puntos (`"brand.tone"`, `"customer.fourP.precio"`).
> El store la resuelve sola con `set`/`toggle`; no hay que escribir reducers.

### Caso 2 — Necesitas un tipo de interacción nuevo

1. Añade el `kind` al union `Step` en `lib/steps.ts`.
2. Crea el componente en `components/scenes/MiEscena.tsx` (lee/escribe el store
   con `useBrandStore`).
3. Renderízalo en el `switch` de tipos en `app/lab/page.tsx`.
4. Añade su regla en `stepValid` (`lib/validate.ts`).

## Catálogos (tarjetas)

Las opciones de tarjetas (Maslow, producto real, aumentado, tiempos) viven en
`lib/schema.ts` como arrays de `Option` (`id`, `label`, `hint?`, `glyph?`).
Editar etiquetas o añadir opciones es seguro siempre que mantengas `id` estables
(los `id` se guardan en LocalStorage y en el JSON exportado).

## Convenciones

- Idioma de la UI: español. Comentarios de código: español, concisos.
- Estética: sobria/cinematográfica. Un solo acento (`lab`); úsalo con disciplina.
- iPad-first: inputs táctiles, escritura mínima, una decisión por escena.
- Persiste todo en el store (no estado local salvo borradores efímeros como el
  draft de un chip antes de confirmarlo).

## Roadmap sugerido

- [ ] PDF server-side (institucional) en vez de `window.print()`.
- [ ] Backend Supabase: tablas `sessions`, `responses`, `results`.
- [ ] Multi-sesión (varias marcas) con selector.
- [ ] Tests (Vitest + Testing Library) para `equation`/`export`.
