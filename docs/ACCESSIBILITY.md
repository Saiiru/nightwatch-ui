# Acessibilidade — checklist de bancada

A execução automatizada de código não substitui validação manual com teclado e leitores de tela. Registre **observado** apenas depois de experimentar.

| Verificação | Resultado esperado | Observado | Situação |
|---|---|---|---|
| Tab/Shift+Tab | foco visível, ordem lógica | — | pendente |
| Tabs | setas, Home/End, aria-selected e painel correto | — | pendente |
| Modal | foco interno, Escape e retorno ao acionador | — | pendente |
| Input inválido | mensagem descritiva com aria-describedby e aria-invalid | — | pendente |
| Toast | anúncio não intrusivo, fechamento por botão | — | pendente |
| 320px de largura | sem rolagem horizontal inesperada | — | pendente |
| prefers-reduced-motion | radar/scan/glitch não repetem animação | — | pendente |
| zoom 200% | sem conteúdo inacessível | — | pendente |
| contraste | 4,5:1 texto; 3:1 textos grandes e indicadores | — | pendente |
| leitor de tela | títulos, diálogos e atualizações compreensíveis | — | pendente |

Em cada falha: capture captura de tela, caminho reprodutível e comportamento esperado; se foco estiver bloqueado ou informação depender só de cor, interrompa a integração.
