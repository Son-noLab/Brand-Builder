#!/bin/bash
set -euo pipefail

# Solo en el entorno remoto (Claude Code on the web)
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"

# Instala dependencias (idempotente; aprovecha el cache del contenedor)
npm install
