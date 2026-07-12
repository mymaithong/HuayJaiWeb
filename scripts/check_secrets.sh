#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

pem_pattern='BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY'
service_account_pattern='"private_key_id"[[:space:]]*:|"private_key"[[:space:]]*:|"client_email"[[:space:]]*:[[:space:]]*"[^"]*gserviceaccount\.com"'

if rg -n --hidden \
  -g '!node_modules/**' \
  -g '!dist/**' \
  -g '!.git/**' \
  -g '!package-lock.json' \
  -g '!scripts/check_secrets.sh' \
  -e "$pem_pattern" \
  -e "$service_account_pattern" .; then
  echo "Potential private key or service-account credential found." >&2
  exit 1
fi

echo "Secret marker scan passed."
