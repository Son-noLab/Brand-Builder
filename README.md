# no.Lab Brand Builder™

Plataforma interactiva, visual e **iPad-first** para construir marcas inevitables
bajo el estándar no.Lab.

No es un formulario, un quiz ni un wizard. Es una **sesión de laboratorio**: una
experiencia cinematográfica donde el cliente toca, selecciona, desliza y confirma
decisiones para construir el ADN de su marca. Al final no obtiene una lista de
respuestas, sino un **mapa vivo** de su marca y la **ecuación no.Lab**.

## Metodología

Toda la experiencia se construye sobre la lógica narrativa de no.Lab:

> **Mundo Real → Espina / Motivación → Producto / Puente → Mundo Ideal → Tiempo**

Organizada en torno a tres ejes:

1. **Mi marca / Emisor** — especialidad, motivación de origen, mundo ideal.
2. **Mi producto / Mensaje** — producto central, real y aumentado.
3. **Mi cliente / Receptor** — mundo real, espina, mundo ideal, tiempo y 4P.

El producto se trabaja en **tres escalas**: central (pirámide de Maslow →
idioma emocional), real (lo tangible) y aumentado (lo que va más allá de la compra).

## Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** — sistema visual sobrio / cinematográfico
- **Framer Motion** — transiciones de escena y microinteracciones
- **Zustand** + `persist` (LocalStorage) — estado de la sesión
- Exportación **JSON** y **PDF** (impresión institucional)

## Estructura

```
src/
  app/
    page.tsx          Portada cinematográfica
    lab/page.tsx      Orquestador de la experiencia (escenas)
    result/page.tsx   Mapa vivo + ecuación + export
    globals.css       Sistema visual + estilos de impresión
  components/
    Logo.tsx
    scenes/           Una escena por tipo de interacción
  lib/
    schema.ts         Modelo de datos + catálogos (Maslow, etc.)
    steps.ts          Guion de actos y escenas
    validate.ts       Reglas para avanzar de escena
    equation.ts       Ecuación no.Lab + idioma de marca
    export.ts         Estructura final + descarga JSON
  store/
    useBrandStore.ts  Estado Zustand persistido
```

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run dev:mobile # accesible desde el móvil en tu red WiFi
npm run build      # build de producción
npm run typecheck
```

Guía completa (cómo añadir escenas/preguntas, convenciones, roadmap) en
[`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md).

## Despliegue y revisión en móvil

Proyecto Next.js estándar — Vercel lo detecta sin configuración. Pasos exactos
(Vercel, red local y túnel) en [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Persistencia

MVP sobre **LocalStorage** (`nolab-brand-builder`). La sesión se reanuda
automáticamente. El resultado se exporta como **JSON estructurado** y como
**PDF** (vía impresión, con hoja de estilos clara dedicada).

Camino futuro: Supabase (tablas `sessions`, `responses`, `results`).

## Documentación

El blueprint completo (filosofía, arquitectura, sistema de preguntas, sistema
visual, modelo de datos y prompt maestro) está en
[`docs/BLUEPRINT.md`](docs/BLUEPRINT.md).
