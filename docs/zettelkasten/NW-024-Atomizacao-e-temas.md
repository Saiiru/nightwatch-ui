---
id: NW-024
status: implementacao
tags: [nightwatch, atomic-design, tokens, acessibilidade]
---
# Atomização e temas
Uma interface muda de identidade pela substituição de tokens sem duplicar controles. Cada componente tem um contrato de estados e comportamento. Os três temas principais coexistem com Noir clássico e Claro.
A entrada histórica continua funcionando por imports; JS mantém exports públicos. Testar contraste, foco, persistência e recuperação sem falso positivo.
Links: [[NW-001-Tokens-semanticos]] [[NW-004-Componentes-e-contratos]] [[NW-015-Contraste-wcag]] [[NW-018-Rastro-watchdog]].
