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

## Notas

- Node ≥ 18.18 (`.nvmrc` fija Node 20). Vercel usa Node 20 por defecto.
- La app es 100% estática + cliente (LocalStorage); no requiere variables de
  entorno ni base de datos para el MVP.
