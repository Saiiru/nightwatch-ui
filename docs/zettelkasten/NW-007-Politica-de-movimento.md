---
id: NW-007
tags: [motion, wcag, css, neuroacessibilidade]
status: parcialmente-validado
---
# Movimento explícito sem ignorar a preferência do SO

Regra semântica: `reduce` vence. Política manual `reduced` reduz mesmo se o SO permite movimento; política `auto` deixa o SO decidir. Nunca existe override que force animação quando o SO pede redução.

## Código
`effectiveMotion(preference,systemReduced)`; `setMotionPreference`; `[data-nw-motion="reduced"]`; `@media (prefers-reduced-motion: reduce)`.

## Verificação
Testes unitários cobrem a precedência e storage bloqueado. A confirmação do glitch/radar parado no navegador ainda está pendente.

Relacionado: [[NW-002-Movimento-acessivel]], [[NW-005-Paleta-de-comandos]].
