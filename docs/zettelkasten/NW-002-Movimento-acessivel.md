---
id: NW-002
status: experimental
tags: [a11y, motion, css, nightwatch]
---
# Motion tem de preservar informação quando desativado

**Ideia:** animações comunicam presença sem serem a única forma de entender um estado. Glitch é breve e não altera o conteúdo; sweep de radar é puramente decorativo.

**Implementação:** `src/motion.css`; bloco `@media (prefers-reduced-motion: reduce)`.

**Teste proposto:** alternar preferência do sistema para reduzir movimento e observar que textos/status continuam presentes e legíveis.

**Links:** [[NW-001-Tokens-semanticos]], [[NW-003-Watchdog-heartbeat]].
