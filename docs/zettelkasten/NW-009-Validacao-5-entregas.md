---
id: NW-009
tags: [qa, evidencias, obsidian, rollback, portfolio]
status: parcialmente-validado
---
# QA com estado explicitamente observado

Um design system não está pronto apenas por compilar. Registrar sempre **esperado versus observado**, ambiente, data, captura, comando e bloqueios.

## Gate
`npm run check` inclui parser JS, auditoria estática e Node tests. `python tests/ui-smoke.py` é opt-in, porque requer Playwright e Chromium e pode ser bloqueado pelo ambiente. Ver [[NW-005-Paleta-de-comandos]], [[NW-006-Datashards-portfolio]], [[NW-007-Politica-de-movimento]], [[NW-008-Watchdog-evidencia]].

## Parada
Foco perdido, overflow mobile, erro JS, timeout sem rollback, dados fictícios tratados como fato, ou impossibilidade de registrar evidência. Regressão → voltar ao pacote v0.1.0 preservado e registrar diferença.

Relacionado: [[NW-004-Componentes-e-contratos]].
