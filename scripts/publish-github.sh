#!/usr/bin/env bash
# Run this script ONLY in your authorized workstation with gh authenticated.
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v gh >/dev/null 2>&1; then
  echo 'GitHub CLI (gh) não encontrado; instale e autentique antes de continuar.' >&2; exit 1
fi
if ! gh auth status >/dev/null 2>&1; then
  echo 'Sem autenticação no GitHub CLI. Execute gh auth login no seu terminal.' >&2;exit 1
fi
if gh repo view Saiiru/nightwatch-ui >/dev/null 2>&1; then
  echo 'Saiiru/nightwatch-ui já existe. Pare para inspecionar o remoto; não sobrescrever.' >&2;exit 1
fi
if [ -e .git ]; then
  echo 'Diretório .git já presente. Inspecione estado e remoto antes de publicar.' >&2;exit 1
fi
npm run check
git init -b main
git add .
git commit -m 'feat: nightwatch ui cyberpunk v0.3'
gh repo create Saiiru/nightwatch-ui --public --source=. --remote=origin --push
printf '\nRepositório criado somente se o comando acima concluiu sem erro.\n'
