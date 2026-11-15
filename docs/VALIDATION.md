# Evidências de validação — 2026-11-14 (America/Bahia)

## Confirmado por execução

- `npm run check` — **PASSOU**. Verificação de sintaxe dos 4 módulos JavaScript, auditoria estática de IDs/links e 8 testes unitários Node.
- Auditoria estática: **40 IDs analisados**, sem duplicatas nem referências locais ausentes no HTML da vitrine.
- Parser CSS (`tinycss2`): 4 arquivos CSS analisados, **sem erros de sintaxe de topo**. Isso não garante suporte a todas as declarações pelos navegadores.
- Servidor HTTP local: `curl -I http://127.0.0.1:4173/` retornou **HTTP 200** e `text/html`.

## Experimental — evidência parcial

- Watchdog: validação do módulo por testes determinísticos de timeout, batimentos, erro e recuperação; integração da demonstração ainda precisa de execução em browser real.
- Botões, abas, modal, alertas, temas e responsividade: implementados, mas **não validados visualmente**.

## Bloqueios e pendências

- **Browser automation bloqueada pelo ambiente:** Chromium retorna `net::ERR_BLOCKED_BY_ADMINISTRATOR` até para `localhost` e arquivo `file://`. Testes de interação e screenshots não foram marcados como realizados.
- Auditoria manual de teclado, zoom 200%, contraste calculado, mobile real, `prefers-reduced-motion` e leitor de tela: **pendente**.
- Criação/publicação do repositório GitHub: **pendente**. A conta GitHub está identificada, mas o conector disponível não fornece criação de repositórios; o computador vinculado está offline.
- Integração com portfólio existente: **pendente**. Não se presume compatibilidade sem diffs e screenshots do projeto consumidor.

## Como reproduzir

```bash
npm run check
npm run dev
# navegador: http://127.0.0.1:4173
```

Não transforme testes de unidade em alegação de conformidade WCAG ou de monitoramento de segurança operacional.

## Update 2026-11-14 — v0.2.0 (cinco entregas)

- **Validado no ambiente de execução:** `npm run check` — 17 testes unitários (17 aprovados), JavaScript syntax OK, auditoria estática de 56 IDs e referências ARIA/arquivos resolvidas.
- **Bloqueado pelo ambiente:** Playwright/Chromium na navegação para `http://127.0.0.1:4173/` e `file://.../index.html` retornou `net::ERR_BLOCKED_BY_ADMINISTRATOR`. Não há screenshots validadas.
- **Pendente:** interação real, teclado, foco, export JSON, inspeção mobile e redução de movimento em browser autorizado; WCAG/manual com leitor de tela; deploy no GitHub.
- **Rollback:** pacote original v0.1.0 preservado, novo pacote v0.2.0 é independente.

Detalhes: [DELIVERIES-05.md](DELIVERIES-05.md).
