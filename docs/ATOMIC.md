# Nightwatch UI — catálogo atômico
Três temas principais: Cyber (urbano/portfólio), Nightforge Noir (engenharia), CyberArch Neon (agentes). Noir clássico e Claro continuam compatíveis. Temas mudam tokens, não recriam componentes.

- Foundations: src/themes/foundation.css e cinco arquivos de cores; src/tokens.css importa todos na ordem original.
- Atoms: src/atoms/ (button, field, tag, progress, checkbox, panel, code, utilities, focus).
- Molecules: src/molecules/ (tabs, accordion, dialog, toast, command palette, DataShards).
- Organisms: módulos existentes src/cyber.css, src/js/watchdog.js, intel-map, recovery-trace.
- Catálogo: catalog/index.html; o catálogo antigo permanece em index.html.

Para importar seletivamente: tokens.css + atoms/focus.css + o CSS de cada componente e motion.css. O botão também utiliza button-details.css e button-motion.css. Para adoção geral, use components.css + motion.css. JS mantém os exports existentes em src/js/index.js e core.js; funções individuais também podem ser importadas.

Estados: texto explícito, foco, teclado, reduced motion, nenhuma recuperação confirmada até heartbeat. O laboratório simula o relógio e não observa dispositivos. A acessibilidade automatizada não é certificação WCAG.

Notas: [[NW-001-Tokens-semanticos]], [[NW-004-Componentes-e-contratos]], [[NW-007-Politica-de-movimento]], [[NW-018-Rastro-watchdog]], [[NW-024-Atomizacao-e-temas]].
