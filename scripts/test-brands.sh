#!/usr/bin/env bash
set -euo pipefail

# Construir en una copia aislada preserva el JSON y el build del despliegue local.
cd "$(git rev-parse --show-toplevel)"
workspace=$(mktemp -d)
trap 'rm -rf -- "$workspace"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
git ls-files -z | tar -cf - --null -T - | tar -xf - -C "$workspace"
cd "$workspace"
export NEXT_TELEMETRY_DISABLED=1
npm ci --offline --no-audit --no-fund

for identity in neutral alternate; do
  for directory in false true; do
    for leadCapture in false true; do
      node --input-type=module - "$identity" "$directory" "$leadCapture" <<'JS'
import { writeFileSync } from 'node:fs';
const [, , identity, directory, leadCapture] = process.argv;
const brand = identity === 'neutral'
  ? { name: 'Tu inmobiliaria', typography: 'system-ui',
      colors: { background: '#f5f7fa', text: '#172338', accent: '#31577a' } }
  : { name: 'Umbral & Papel', typography: 'serif',
      colors: { background: '#fffaf2', text: '#201a13', accent: '#713b18' } };
brand.features = { directory: directory === 'true', leadCapture: leadCapture === 'true' };
writeFileSync('packages/config/brand.json', JSON.stringify(brand));
JS
      printf '\n%s directory=%s leadCapture=%s\n' "$identity" "$directory" "$leadCapture"
      npm test
      npm run build
      npm run test:integration
    done
  done
done
