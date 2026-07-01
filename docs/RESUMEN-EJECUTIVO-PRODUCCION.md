# no.Lab Brand Builder™ — Resumen ejecutivo de producción

Documento portable para trasladar **preguntas, conceptos y lógica** de este MVP a
una versión de producción robusta. Es la fuente de verdad del *dominio*: qué se
pregunta, cómo se estructura y cómo se transforma en resultado.

> Cada término técnico apunta a su archivo en este repo por si quieres ver la
> implementación de referencia.

---

## 1. Concepto y principios (no negociables)

- **No es un formulario.** Es una sesión de laboratorio: el usuario *descubre* su
  marca tocando, no rellenando.
- **iPad-first / táctil.** Taps, tarjetas, sliders, chips. Escritura **mínima y
  opcional** — toda escena narrativa se puede completar sin teclear.
- **Una decisión por escena.** Nada de pantallas densas.
- **Estética sobria, premium, cinematográfica.** Un solo acento de color.
- **Progreso persistente.** Se puede pausar y retomar.
- **Salida útil.** El final es un *mapa vivo* + estructura estratégica exportable,
  no una lista de respuestas.

## 2. Metodología (motor narrativo)

```
Mundo Real → Espina / Motivación → Producto / Puente → Mundo Ideal → Tiempo
```

Organizada en **tres ejes** y cerrada con **síntesis**:

1. **Marca / Emisor** — idioma, identidad, dirección.
2. **Producto / Mensaje** — qué entrega y su rol como puente.
3. **Cliente / Receptor** — para quién y qué transformación.
4. **Síntesis** — límites (qué es / qué no es) + ecuación no.Lab.

El **producto** se trabaja en tres escalas: **central** (necesidad profunda →
idioma emocional vía Maslow), **real** (lo tangible), **aumentado** (más allá de
la compra).

---

## 3. Sistema completo de preguntas

Flujo declarado como datos en `src/lib/steps.ts`. Orden exacto (4 actos, 16
escenas + 4 aperturas de acto):

| # | Acto | Escena | Tipo input | Campo (path) | Recomendaciones / opciones | Regla para avanzar |
|---|------|--------|-----------|--------------|----------------------------|--------------------|
| — | Marca | *Apertura Acto I* | pantalla | — | — | libre |
| 1 | Marca | Nombre | texto | `brand.name` | — | no vacío |
| 2 | Marca | Especialidad | texto + chips | `brand.specialty` | Diseño · Estrategia · Tecnología · Bienestar · Educación | no vacío |
| 3 | Marca | Espina de origen | texto + chips | `brand.originMotivation` | 5 starters (ver §4) | no vacío |
| 4 | Marca | Mundo ideal de marca | texto + chips | `brand.idealWorld` | 5 starters | no vacío |
| — | Producto | *Apertura Acto II* | pantalla | — | — | libre |
| 5 | Producto | Producto central | tarjetas (1–3) | `product.central` + `product.centralNote` | Pirámide de Maslow (8) | ≥1 seleccionado |
| 6 | Producto | Producto real | tarjetas (multi) | `product.real` + `product.realNote` | Catálogo real (10) | ≥1 seleccionado |
| 7 | Producto | Producto aumentado | tarjetas (multi) | `product.augmented` + `product.augmentedNote` | Catálogo aumentado (10) | ≥0 (opcional) |
| — | Cliente | *Apertura Acto III* | pantalla | — | — | libre |
| 8 | Cliente | Mundo real del cliente | texto + chips | `customer.realWorld` | 5 starters | no vacío |
| 9 | Cliente | Espina del cliente | texto + chips | `customer.spine` | 5 starters | no vacío |
| 10 | Cliente | Mundo ideal del cliente | texto + chips | `customer.idealWorld` | 5 starters | no vacío |
| 11 | Cliente | Tiempo | slider escala | `customer.time` | 6 rangos (ver §4) | valor elegido |
| 12 | Cliente | 4P del marketing | 4 campos + chips | `customer.fourP.{producto,precio,plaza,promocion}` | 4 chips por P | ≥2 de las 4P |
| — | Síntesis | *Apertura Acto IV* | pantalla | — | — | libre |
| 13 | Síntesis | Qué es / Qué no es | chips (dos columnas) | `positioning.is` / `positioning.isNot` | 6 y 5 sugerencias | ≥1 en "sí es" |
| 14 | Síntesis | Ecuación no.Lab | 5 campos editables (autocompletados) | `equation.*` | prellenado desde respuestas | libre |

Reglas de validación en `src/lib/validate.ts`. Copys (eyebrow / prompt / helper /
placeholder) completos en `src/lib/steps.ts`.

### Recomendaciones por tap (starters narrativos)

Todas curadas a máx. 5, reemplazan el campo al tocar; escribir es opcional.

- **Espina de origen:** "Vi un problema que nadie resolvía bien" · "Me cansé de
  las soluciones a medias" · "Quise hacerlo como me hubiera gustado encontrarlo" ·
  "Viví ese dolor en carne propia" · "Sentí que faltaba algo con alma".
- **Mundo ideal de marca:** "Un mundo donde esto ya no sea un problema" · "Un
  estándar nuevo en mi categoría" · "Que lo excepcional se vuelva lo normal" ·
  "Personas más libres gracias a lo que hago" · "Una comunidad que comparte mi
  visión".
- **Mundo real del cliente:** "Tiene algo valioso pero nadie lo nota" · "Está
  estancado y no sabe por qué" · "Prueba muchas cosas sin resultados" · "Se siente
  abrumado por las opciones" · "Sabe que puede más, pero no cómo".
- **Espina del cliente:** "Frustración por no avanzar" · "Miedo a quedarse atrás"
  · "Cansancio de improvisar" · "Deseo de ser tomado en serio" · "Necesidad de
  claridad".
- **Mundo ideal del cliente:** "Ser un referente en lo suyo" · "Tener claridad y
  dirección" · "Que su marca hable por él" · "Crecer sin perder su esencia" ·
  "Sentirse por fin en control".
- **4P:** Producto → Físico/Digital/Servicio/Experiencia · Precio →
  Premium/Accesible/Por valor/Suscripción · Plaza → Online/Presencial/Redes/Boca a
  boca · Promoción → Contenido/Comunidad/Alianzas/Publicidad.
- **Qué es:** Premium · Cercana · Honesta · Audaz · Minimalista · Humana.
- **Qué no es:** Genérica · Fría · Complicada · Ruidosa · Improvisada.

---

## 4. Catálogos (opciones fijas)

Definidos en `src/lib/schema.ts`. **Los `id` son estables** (se persisten y se
exportan); las `label` son presentación.

### 4.1 Producto central — Pirámide de Maslow (idioma emocional)
`seguridad`, `pertenencia`, `reconocimiento`, `crecimiento`, `autorrealizacion`,
`libertad`, `control`, `placer`.
Cada uno con matiz emocional (hint). **La selección aquí define el "idioma de
marca".**

### 4.2 Producto real (lo tangible)
`fisico`, `digital`, `servicio`, `experiencia`, `consultoria`, `comunidad`,
`contenido`, `software`, `acompanamiento`, `resultado`.

### 4.3 Producto aumentado (más allá de la compra)
`comunidad`, `ritual`, `estetica`, `lenguaje`, `postventa`, `personalizacion`,
`eventos`, `beneficios`, `exclusividad`, `pertenencia`.

### 4.4 Tiempo de transformación
`instantaneo`, `dias`, `semanas`, `meses`, `ano`, `anos`.

---

## 5. Modelo de datos (`BrandData`)

Estructura canónica (TypeScript en `src/lib/schema.ts`). Portar tal cual:

```ts
interface BrandData {
  brand: {
    name: string;
    specialty: string;
    originMotivation: string;   // espina de origen
    idealWorld: string;
  };
  product: {
    central: string[];          // ids Maslow (1–3)
    centralNote: string;
    real: string[];             // ids producto real
    realNote: string;
    augmented: string[];        // ids producto aumentado
    augmentedNote: string;
  };
  customer: {
    realWorld: string;
    spine: string;              // espina / dolor
    idealWorld: string;
    time: string;               // id de TIEMPOS
    fourP: { producto: string; precio: string; plaza: string; promocion: string };
  };
  positioning: {
    is: string[];               // qué es
    isNot: string[];            // qué no es
  };
  equation: {                   // autocompletada, editable
    realWorld: string; spine: string; idealWorld: string; time: string; product: string;
  };
}
```

Versión de esquema: `SCHEMA_VERSION` (actual `"1.0.0"`) — incluir en cada export
para migraciones futuras.

---

## 6. Algoritmos y lógica de negocio

En `src/lib/equation.ts` y `src/lib/export.ts`.

- **`seedEquation(data)`** — prellena la ecuación desde lo capturado:
  `realWorld`, `spine`, `idealWorld` directos; `time` = label del tiempo; `product`
  = primeras 2 etiquetas de producto real (o especialidad como fallback). **Solo
  rellena campos vacíos** (respeta ediciones del usuario).
- **`buildEquation(eq)`** — genera el texto final (con fallbacks por campo vacío):
  > *Mi cliente vive / carece de **[mundo real]**, su motivación es **[espina]**,
  > para llegar a **[mundo ideal]** en **[tiempo]**, necesita una solución basada
  > en **[producto]**.*
- **`brandLanguage(data)`** — idioma de marca = labels de Maslow seleccionadas.
- **`buildResult(data)`** — objeto de salida estratégico (ver §7), incluye un
  **resumen estratégico** autogenerado (`buildSummary`).

---

## 7. Entregable final (estructura de export JSON)

Salida de `buildResult()` — el contrato de datos hacia PDF / estrategia / API:

```
meta: { product, schemaVersion, generatedAt }
adnDeMarca: { nombre, especialidad, motivacionOrigen, mundoIdealDeMarca }
idiomaDeMarca: string[]                 // Maslow (labels)
producto:
  central[], centralNota,
  real[], realNota,
  aumentado[], aumentadoNota
cliente:
  mundoReal, espina, mundoIdeal, tiempo,
  cuatroP: { producto, precio, plaza, promocion }
posicionamiento: { queEs[], queNoEs[] }
ecuacionNoLab: string                   // frase final
resumenEstrategico: string
```

Pantalla de resultado (`src/app/result/page.tsx`): hero con ADN + idioma, ecuación
destacada, "mapa vivo" en tarjetas, 4P, qué es / qué no es, resumen. Export **JSON**
(`downloadJSON`) y **PDF** (impresión con hoja de estilos clara).

---

## 8. Patrones de interacción (para replicar la sensación)

- **Recomendaciones-primero** en texto: chips arriba, tap = reemplaza el valor,
  estado activo; el teclado no se fuerza (sin autofocus cuando hay chips).
- **Tarjetas** con selección múltiple y tope FIFO (al superar el máx, entra la
  nueva y sale la más antigua).
- **Slider** con etiqueta viva grande (no números crudos).
- **Ecuación** con resultado en vivo bajo los campos.
- **Transiciones** de escena fade+slide, easing `cubic-bezier(0.22,1,0.36,1)`;
  respeta `prefers-reduced-motion`.
- **Persistencia** transparente (LocalStorage) con reanudación.

---

## 9. Consideraciones para producción robusta

Lo que este MVP deja listo para endurecer en la versión de terminal:

- **Persistencia backend** (Supabase u otra): tablas sugeridas
  `sessions(id, created_at, status)`, `responses(session_id, path, value)`,
  `results(session_id, json, schema_version, created_at)`. El `path` con notación
  de puntos del store mapea 1:1 a filas de `responses`.
- **PDF institucional server-side** (en vez de `window.print()`): render desde
  `buildResult()` con plantilla de marca.
- **Multiusuario / multi-marca**: selector de sesiones; hoy es sesión única.
- **i18n**: todos los copys están centralizados en `steps.ts`/catálogos → fácil de
  externalizar a un diccionario.
- **Validación y esquema**: envolver `BrandData` en Zod (o similar) y versionar
  con `SCHEMA_VERSION` para migraciones.
- **Analítica de sesión**: eventos por escena (entrada, tiempo, si tocó chip vs
  escribió, back/next) para medir fricción.
- **Accesibilidad**: foco visible, navegación por teclado, `aria` en tarjetas y
  slider, contraste AA.
- **Tests**: unitarios para `equation`/`export` (deterministas) y de flujo para la
  validación de escenas.
- **Contenido curado**: los catálogos y starters son *contenido*, no lógica —
  deberían poder editarse sin tocar código (CMS o JSON de contenido).

---

## 10. Índice de archivos de referencia

| Concepto | Archivo |
|----------|---------|
| Modelo de datos + catálogos | `src/lib/schema.ts` |
| Guion de preguntas / escenas | `src/lib/steps.ts` |
| Reglas de validación | `src/lib/validate.ts` |
| Ecuación e idioma de marca | `src/lib/equation.ts` |
| Estructura de resultado + export | `src/lib/export.ts` |
| Estado persistido | `src/store/useBrandStore.ts` |
| Componentes de escena | `src/components/scenes/*` |
| Orquestador de la experiencia | `src/app/lab/page.tsx` |
| Pantalla de resultado | `src/app/result/page.tsx` |
| Blueprint narrativo (6 entregas) | `docs/BLUEPRINT.md` |
