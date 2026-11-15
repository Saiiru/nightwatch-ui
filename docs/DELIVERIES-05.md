# Nightwatch UI — cinco entregas executadas

> Data de implementação: 2026-11-14 (America/Bahia). Build: **0.2.0**. Baseline preservada em `nightwatch-ui` v0.1.0; evolução entregue separadamente como `nightwatch-ui-v0.2`.
>
> **Estado:** Código e testes unitários concluídos; testes manuais, leitor de tela, visual em navegadores reais e publicação no GitHub **pendentes**. O Chromium do ambiente de geração bloqueou tanto `localhost` quanto `file://` com `ERR_BLOCKED_BY_ADMINISTRATOR`. Não confundir o bloqueio com reprovação do código.

## 1. Paleta de comandos (CP-010)

**Objetivo:** encontrar e acionar seções do laboratório sem depender de navegação por mouse.

**Implementação:** `src/js/command-palette.js` + `<dialog id="command-dialog">` + botão no topo. Ctrl+K ou ⌘K abre; pesquisa tolerante a acentos; Enter executa primeira ação; ArrowDown/ArrowUp navegam; Escape fecha; o foco retorna ao elemento de origem. `run` é callback explícito; nenhum texto de busca é executado como código.

**Verificações executadas:** 2 testes unitários de filtragem; `node --check`; auditoria estática de referências `aria-*`.

**Para encerrar:** [ ] abrir e fechar com teclado; [ ] testar a busca sem resultados; [ ] testar retenção/restauração de foco; [ ] inspecionar 390px.

**Risco/rollback:** se o atalho disputar Ctrl+K com outro app, remover a chamada `installCommandPalette` no app consumidor e o botão; nenhum dado será perdido. Nota: [[NW-005-Paleta-de-comandos]].

## 2. DataShards — inventário filtrável (CP-009)

**Objetivo:** dar ao portfólio um componente reutilizável de cartões de projetos pesquisáveis.

**Implementação:** `src/js/datashards.js`, `demo/data/projects.js` e seção `#datashards`. Busca insensível a acentos; categoria com `aria-pressed`; estado vazio; contagem de resultados; DOM criado com `textContent` (sem injeção HTML). Quatro registros **ilustrativos**, nenhum caso de sucesso inventado.

**Verificações executadas:** 2 testes unitários; IDs e `aria-*` por auditoria estática.

**Para encerrar:** [ ] busca retorna 1 resultado quando esperado; [ ] categorias se combinam com busca; [ ] estado vazio anuncia corretamente; [ ] dados reais só entram com evidência.

**Risco/rollback:** remover apenas `#datashards` e `installDataShards`; os exemplos nunca devem ser anunciados como projetos finalizados. Nota: [[NW-006-Datashards-portfolio]].

## 3. Preferências de movimento (M-004)

**Objetivo:** permitir reduzir animações sem interferir no contraste ou interação.

**Implementação:** `src/js/motion.js`, `#motion-toggle`, `data-nw-motion="reduced"` e CSS. Preferência armazenada localmente (se permitido). A preferência **do sistema operacional sempre prevalece**; o controle alterna entre auto e reduzido. A demonstração de glitch também responde a `focus-visible`.

**Verificações executadas:** 3 testes unitários (prioridade SO, persistência, storage bloqueado) + CSS presente no pacote.

**Para encerrar:** [ ] alternar e recarregar; [ ] verificar sistema em `reduce`; [ ] confirmar pausa do radar e do scan; [ ] teclado e foco continuam funcionando.

**Risco/rollback:** remover `installMotionSwitch` e CSS `[data-nw-motion]`; a regra `prefers-reduced-motion` continua ativa. Nota: [[NW-007-Politica-de-movimento]].

## 4. Watchdog reforçado e exportação de eventos (WD-002)

**Objetivo:** não declarar sistema saudável só porque um callback informou que tentou recuperar.

**Implementação:** máquina de estados `idle → waiting → healthy`, `stalled → recovering → healthy somente após beat()`, ou `failed` quando a tentativa falha/atinge limite. Simulador traz interrupção transitória, falha permanente, reset e exportação JSON com até 20 eventos em memória. API é **síncrona**; `onRecover` assíncrono não é aceito como confirmação.

**Verificações executadas:** 8 testes unitários do watchdog (incluindo recuperação falsa, retries e erros). Sem rede e sem acesso a processos externos.

**Para encerrar:** [ ] interrupção recupera apenas com novo pulso; [ ] falha permanente fica em `failed`; [ ] reset passa por `waiting`; [ ] JSON baixado contém estado e horário corretos.

**Risco/rollback:** integração antiga que considerava `onRecover()===true` prova de saúde precisa adaptar-se; não atualizar consumidores automaticamente. Nota: [[NW-008-Watchdog-evidencia]].

## 5. Integração da vitrine, validação e Zettelkasten (QA-002)

**Objetivo:** permitir adoção incremental e revisão sem perder histórico.

**Implementação:** navegação atualizada, versão 0.2.0, novos exports públicos, documentação vinculada e teste de interface opcional `tests/ui-smoke.py` (Playwright + Chromium). `npm run check` mantém execução offline, sem dependências externas.

**Verificações executadas:** `npm run check`: 17 testes unitários aprovados e auditoria estática de 56 IDs com referências resolvidas. **Teste de navegador não concluído**, bloqueado por política do ambiente.

**Para encerrar:** [ ] executar `python tests/ui-smoke.py` em ambiente com navegador autorizado; [ ] conferir captura desktop 1440px/mobile 390px; [ ] navegar por teclado e leitor de tela; [ ] revisão de contraste real; [ ] publicar em repositório GitHub próprio quando aprovado.

**Risco/rollback:** preservado pacote anterior v0.1.0; a versão 0.2.0 não sobrescreve um repositório existente. Nota: [[NW-009-Validacao-5-entregas]].

## Registro de evidências

| Checagem | Esperado | Observado | Situação |
|---|---|---|---|
| `npm run check` | syntax/audit/tests aprovados | 17/17 testes, 56 IDs sem erro | validado local |
| Browser Chromium | UI renderizada e ações funcionais | acesso bloqueado pela política do ambiente | bloqueado |
| Navegação por teclado | foco operacional e restaurado | ainda não observado num navegador | pendente |
| Redução SO | movimento desativado | unitário da regra de decisão OK; visual pendente | parcialmente validado |
| Exportação JSON | download de log local | código presente; download não observado | pendente |
| GitHub `Saiiru/nightwatch-ui` | repositório publicado | não criado; consulta retornou 404 | pendente |

## Próxima sessão de 30 minutos

Executar os testes manuais dos cinco componentes em uma workstation com navegador permitido. Parar imediatamente se houver foco preso, perda de navegação por teclado, dados fictícios apresentados como fatos, ou mudança não intencional do ambiente local. Registrar no Obsidian: data, navegador, comando, resultado observado, evidência e próxima ação. Não integrar com portfólio antes de concluir esse teste.
