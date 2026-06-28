# Despliegue y revisión en móvil

La app es un proyecto Next.js estándar: Vercel la detecta sin configuración.

## Opción A — Vercel (recomendado, URL pública para revisión móvil)

URL compartible que puedes abrir en cualquier móvil y enviar a clientes.

### A.1 — Desde el dashboard (la más sencilla)

1. Entra en <https://vercel.com> e inicia sesión con la cuenta de GitHub
   dueña del repo `Son-noLab/Brand-Builder`.
2. **Add New… → Project** e importa el repositorio `Brand-Builder`.
3. Vercel autodetecta **Next.js**. No cambies nada:
   - Framework Preset: `Next.js`
   - Build Command: `next build` (por defecto)
   - Output: gestionado por Vercel
4. En **Production Branch**, si quieres revisar esta rama, pon
   `claude/nolab-brand-builder-wa7toq` (o haz merge a `main` y usa `main`).
5. **Deploy**. En ~1 min tendrás una URL tipo
   `https://brand-builder-xxxx.vercel.app` lista para el móvil.

> A partir de ahí, **cada push genera un Preview Deployment** con su propia URL
> (perfecto para revisar cambios antes de publicarlos). Los push a la rama de
> producción actualizan la URL principal.

### A.2 — Desde la CLI (si prefieres terminal)

```bash
npm i -g vercel
vercel login
vercel          # primer deploy (preview) — sigue el asistente
vercel --prod   # publica a producción
```

## Opción B — Revisión local en tu red WiFi (para iterar rápido)

Sin desplegar, útil mientras desarrollas:

```bash
npm install
npm run dev:mobile     # expone el dev server a la red local (0.0.0.0)
```

1. Asegúrate de que el móvil y la computadora están en la **misma WiFi**.
2. Busca la IP local de tu computadora:
   - macOS: `ipconfig getifaddr en0`
   - Linux: `hostname -I | awk '{print $1}'`
   - Windows: `ipconfig` → "Dirección IPv4"
3. En el móvil abre `http://TU_IP_LOCAL:3000` (ej. `http://192.168.1.42:3000`).

> Si no carga, revisa el firewall del equipo (permitir el puerto 3000).

## Opción C — Túnel temporal (enseñarla a alguien fuera de tu red)

```bash
npm run dev:mobile
# en otra terminal:
npx cloudflared tunnel --url http://localhost:3000
```

Genera una URL pública temporal. Alternativa: `ngrok http 3000`.

## Integración con tu web principal (subdominio enlazado)

Objetivo: un botón en tu web abre el Brand Builder en `marca.tudominio.com`.
Funciona con **cualquier stack** de la web principal (Next.js, Webflow,
WordPress, Framer, etc.) porque solo es un enlace; las dos webs siguen siendo
proyectos independientes con despliegues independientes.

### Paso 1 — Despliega este repo en Vercel

Sigue la **Opción A** de arriba. Quedará en una URL `*.vercel.app`.

### Paso 2 — Asigna el subdominio

1. En Vercel, abre el **proyecto del Brand Builder** → **Settings → Domains**.
2. Añade `marca.tudominio.com` (elige el nombre que quieras: `marca`, `adn`,
   `builder`…).
3. Vercel te dará un registro DNS para crear (normalmente un **CNAME**
   `marca → cname.vercel-dns.com`). Añádelo donde gestionas el DNS del dominio:
   - Si el dominio ya está gestionado por Vercel (en el proyecto de tu web
     principal): basta con añadir el subdominio aquí, Vercel resuelve el resto.
   - Si está en otro proveedor (GoDaddy, Cloudflare, Namecheap…): crea el CNAME
     allí con el valor que indica Vercel.
4. Espera la verificación (suele ser minutos). El SSL se emite solo.

### Paso 3 — El botón en tu web

Un enlace normal. Ejemplo neutro:

```html
<a href="https://marca.tudominio.com" target="_blank" rel="noopener">
  Construir mi marca
</a>
```

Botón con la estética no.Lab (HTML + CSS, copia y pega en cualquier web):

```html
<a
  href="https://marca.tudominio.com"
  target="_blank"
  rel="noopener"
  style="display:inline-flex;align-items:center;gap:.6rem;
         background:#f4f1e9;color:#08080a;font:500 15px/1 system-ui,sans-serif;
         padding:16px 28px;border-radius:9999px;text-decoration:none;
         transition:transform .3s cubic-bezier(.22,1,.36,1)"
  onmouseover="this.style.transform='scale(1.03)'"
  onmouseout="this.style.transform='scale(1)'"
>
  Construir mi marca <span>&rarr;</span>
</a>
```

> Si tu web principal **es Next.js** y más adelante quieres mismo dominio
> (`tudominio.com/brand-builder`) en vez de subdominio, se puede migrar a
> **Next.js Multi Zones** sin reescribir esta app. Es un cambio en el repo de la
> web principal (rewrites), no aquí.

## Notas

- Node ≥ 18.18 (`.nvmrc` fija Node 20). Vercel usa Node 20 por defecto.
- La app es 100% estática + cliente (LocalStorage); no requiere variables de
  entorno ni base de datos para el MVP.
