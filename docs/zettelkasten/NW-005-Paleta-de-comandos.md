---
id: NW-005
tags: [ui, acessibilidade, navegacao, nightwatch]
status: experimental
---
# Paleta de comandos — contratos de navegação

Uma paleta de comandos desacopla intenção e posição visual: o usuário busca uma ação pelo nome. Não é um interpretador de comandos de sistema. Os comandos têm `id`, `label` e callback `run` definidos pela aplicação.

## Contrato
- Atalho global Ctrl/⌘+K; `<dialog>` nativo para foco modal e Escape.
- Filtragem normaliza acentos, caixa e palavras múltiplas.
- Enter escolhe o primeiro resultado; setas navegam; foco retorna ao acionador.
- Conteúdo dinâmico via `textContent`, sem `eval`, `innerHTML` ou busca remota.

## Experimento
Executar busca por “Documentacao”; navegar usando teclado; fechar com Escape e verificar foco. **Evidência humana pendente**.

Relacionado: [[NW-004-Componentes-e-contratos]], [[NW-007-Politica-de-movimento]].
