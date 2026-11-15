# NIGHTWATCH UI — Dez novas entregas · 0.3.0

**Data de implementação:** 2026-11-14 (America/Bahia). **Baseline:** Nightwatch UI 0.2.0, sem editar dotfiles/neovim/KORA/portfólio. **Escopo:** frontend offline, estilos originais, integração verificável.

**Estados:** código implementado; 37 testes Node e auditoria HTML estática aprovados. Navegador Chromium bloqueado pelo ambiente (`ERR_BLOCKED_BY_ADMINISTRATOR`), portanto a confirmação visual/responsiva e de leitores de tela é **pendente**. GitHub `Saiiru/nightwatch-ui` não existe: publicação **bloqueada por falta da ação de criação de repositório na integração**, não publicada.

## 01 · Tema Cyber + alternância — [[NW-010-Tema-cyber]]

**Objetivo/implementação:** Tema `cyber` original, com tokens semânticos ciano, magenta, amarelo e grafite; alternância para `night`/`day` com persistência local.

**Arquivos:** `src/tokens.css; src/js/core.js; src/cyber.css`.

**Teste manual:** Validar ciclo Cyber → Noir → Claro → Cyber e contraste de texto.

**Critério binário:** Tema correto após troca e recarga; armazenamento bloqueado não quebra UI.

**Parada/rollback:** Embarcar sem CSS `src/cyber.css` e selecionar `night`.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 02 · City Grid interativo — [[NW-011-City-grid]]

**Objetivo/implementação:** Painel SVG de ruas fictícias com 4 nós clicáveis e leitura acessível, sem GPS nem telemetria externa.

**Arquivos:** `src/js/intel-map.js; index.html`.

**Teste manual:** Selecionar todos os nós com clique e teclado.

**Critério binário:** Nó pressionado identificado por `aria-pressed` e descrição atualizada.

**Parada/rollback:** Remover seção `#urban` ou desacoplar `installIntelMap`.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 03 · Protocolo de alertas — [[NW-012-Niveis-alerta]]

**Objetivo/implementação:** Componente de estados normal/atenção/alerta, com texto e cor, sem alegar incidentes reais.

**Arquivos:** `src/js/threat.js; src/cyber.css`.

**Teste manual:** Selecionar cada estado e verificar conteúdo/status.

**Critério binário:** Estados `ESTÁVEL`, `ATENÇÃO`, `ALERTA` aparecem com rótulo textual.

**Parada/rollback:** Desacoplar `installSeverity`.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 04 · Console sintético — [[NW-013-Console-ficticio]]

**Objetivo/implementação:** Replay com controles reproduzir, pausar, passo e limpar; limite de 18 linhas.

**Arquivos:** `src/js/field-console.js`.

**Teste manual:** Reproduzir, pausar, adicionar linha e limpar.

**Critério binário:** Não faz rede, nem executa comandos; lista permanece limitada.

**Parada/rollback:** Chamar `destroy()` para remover timers e listeners.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 05 · Fichas DataShards — [[NW-014-Case-file]]

**Objetivo/implementação:** Detalhes de cada projeto em `<dialog>` com tags e estado, usando exclusivamente `textContent`.

**Arquivos:** `src/js/case-file.js; src/js/datashards.js`.

**Teste manual:** Abrir uma ficha, fechar com Escape e verificar retorno de foco.

**Critério binário:** Exemplo mantém rótulo ilustrativo; não há HTML inserido a partir dos dados.

**Parada/rollback:** Omitir callback `onSelect` ao instalar DataShards.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 06 · Auditoria de contraste — [[NW-015-Contraste-wcag]]

**Objetivo/implementação:** Cálculo WCAG 2.x para pares `#RRGGBB`, limiares AA/AAA e amostra local.

**Arquivos:** `src/js/contrast.js`.

**Teste manual:** Comparar preto/branco (21:1) e pares dos temas.

**Critério binário:** Relação calculada e mensagens AA/AAA; não equivalem a auditoria completa.

**Parada/rollback:** Remover `installContrastCheck`; tokens independentes.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 07 · Mapa de atalhos — [[NW-016-Atalhos-acessiveis]]

**Objetivo/implementação:** Diálogo nativo acionado por `?`/botão, ignora campos editáveis e outro diálogo aberto.

**Arquivos:** `src/js/keyboard-help.js`.

**Teste manual:** Tab para botão, ?, Escape, ? dentro de input.

**Critério binário:** Ajuda abre e fecha sem roubar digitação.

**Parada/rollback:** Remover `installKeyboardHelp` e elemento de ajuda.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 08 · Glitch acessível — [[NW-017-Glitch-sem-ruido-para-AT]]

**Objetivo/implementação:** Texto visual com ruído transitório, camada de leitura estática para tecnologias assistivas e redução de movimento.

**Arquivos:** `src/js/glitch.js; src/cyber.css`.

**Teste manual:** Hover/foco; ativar redução de movimento do SO.

**Critério binário:** Somente camada decorativa muda; texto acessível permanece estável.

**Parada/rollback:** Desacoplar `installDataGlitch`.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 09 · Rastro do watchdog — [[NW-018-Rastro-watchdog]]

**Objetivo/implementação:** Registro dos últimos 8 estados `waiting`, `healthy`, `stalled`, `recovering`, `failed` etc.

**Arquivos:** `src/js/recovery-trace.js; demo/main.js`.

**Teste manual:** Simular interrupção, falha, reset e verificar trilha.

**Critério binário:** Histórico limitado; recuperação só vira saudável após heartbeat.

**Parada/rollback:** Remover integração `renderTrace` sem afetar watchdog.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## 10 · Pôsteres + fan kit / proveniência — [[NW-019-Fan-kit-e-proveniencia]]

**Objetivo/implementação:** Três espécimes de cartaz original e documentação de fontes oficiais; sem redistribuir arte da Ubisoft.

**Arquivos:** `src/cyber.css; docs/FAN-KIT-SOURCES.md`.

**Teste manual:** Inspecionar responsividade, texto e licenças.

**Critério binário:** Referências oficiais acessíveis por links; nenhuma imagem proprietária no pacote.

**Parada/rollback:** Remover apenas `.nw-poster-wall` sem afetar UI.

**Estado:** implementado / unitários onde aplicável; teste visual pendente.

## Registro de evidências

| Verificação | Esperado | Observado | Estado |
|---|---|---|---|
| `npm run check` | sintaxe, auditoria de IDs, unitários passam | 19 JS verificados, 75 IDs sem faltantes, 37/37 testes | validado |
| Servidor loopback | HTML 200 | `HTTP 200` em `http://127.0.0.1:4173` | validado |
| Chromium | carregar UI | `ERR_BLOCKED_BY_ADMINISTRATOR` | bloqueado |
| Redução de movimento | pausar animações | regras CSS + testes de política; observação visual não efetuada | parcial |
| Fonte oficial Ubisoft | links de fan kit | página oficial e links `.zip` encontrados via web | fonte identificada |
| Publicação GitHub | `Saiiru/nightwatch-ui` existente | 404; integração sem criar novo repo | bloqueado |

Não interpretar testes unitários como auditoria de acessibilidade ou validação de renderização.
