---
id: NW-001
status: experimental
tags: [design-system, css, tokens, nightwatch]
---
# Tokens semânticos desacoplam identidade de implementação

**Ideia:** componentes devem consumir significados (`--nw-surface`, `--nw-accent`, `--nw-text`) em vez de cores literais, permitindo temas sem editar cada componente.

**Implementação:** `src/tokens.css`, com `data-nw-theme=night|day`.

**Teste proposto:** alternar tema e verificar contraste de texto, foco e botões. **Não presumir validação WCAG.**

**Falha provável:** tokens em `:root` podem conflitar com estilos globais do portfólio.

**Links:** [[NW-004-Componentes-e-contratos]], [[NW-002-Movimento-acessivel]].
