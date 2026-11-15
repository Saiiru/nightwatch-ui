# Validação de release — 0.3.0

## Testes comprovados

```bash
npm run check
```

Resultado na geração: **37/37** testes Node; `scripts/check-syntax.mjs` cobriu **19** arquivos JS; `audit-static` encontrou **75 IDs** sem duplicatas ou referências ausentes. Servidor retornou **HTTP 200** em 127.0.0.1:4173.

## Testes não comprovados

Chromium: `ERR_BLOCKED_BY_ADMINISTRATOR` em `http://127.0.0.1:4173`. Testes de renderização, screenshots e fluxo acessível estão pendentes. Nenhuma captura de tela foi falsamente rotulada como validada.

## Validação manual no Arch (25-30 min)

1. `npm run check`; registrar saída.
2. `npm run dev`; visitar `http://127.0.0.1:4173`, largura desktop e 390 px; tirar capturas.
3. Tema: alternar `cyber` → `night` → `day` → `cyber`, recarregar; checar persistência.
4. City Grid: Tab nos quatro nós, selecionar `N-19` (alerta), confirmar estado textual e `aria-pressed`.
5. Console: PASSO → REPRODUZIR → PAUSAR → LIMPAR, sem scroll espontâneo de página.
6. DataShards: abrir ficha, ler estado "EXEMPLO", Escape, retorno ao foco anterior.
7. Contraste: `#000000` vs `#ffffff` = 21:1; par dos temas passa AA; teste com par que falhe.
8. Atalhos: `?` fora dos inputs abre, Escape fecha; digitando `?` dentro de input não abre.
9. Movimento reduzido: habilitar em acessibilidade do SO ou DevTools; efeitos são suspensos. Testar foco visível e navegação sem mouse.
10. Watchdog: interromper pulso e ver transições no histórico. Simular falha definitiva e verificar que não aparece estado saudável falso.

### Critérios de parada

Parar se foco ficar inacessível, conteúdos de exemplo forem mostrados como operações reais, contraste falhar, ou a tela travar. Capturar prova, interromper integração, não reescrever outros repositórios. Rollback: usar ZIP 0.2.0, restaurar branch ou revert do commit 0.3.0 após publicar.

### Ficha de evidência

| Item | Esperado | Observado | Captura/log | Estado |
|---|---|---|---|---|
| Tema e responsividade | render sem overflow | — | — | pendente |
| City Grid teclado | seleção + fala | — | — | pendente |
| Console | limites e pausa | — | — | pendente |
| DataShards ficha | foco restaurado | — | — | pendente |
| Contraste | cálculo correto | — | — | pendente |
| Watchdog | sequência honesta | — | — | pendente |
| Leitor de tela | nomes corretos | — | — | pendente |
