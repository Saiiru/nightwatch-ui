---
id: NW-003
status: experimental
tags: [javascript, reliability, watchdog, nightwatch]
---
# Watchdog de heartbeat precisa diferenciar ausência de sinal de falha comprovada

**Ideia:** `beat()` comprova apenas que uma fonte colaborativa ainda chama o método. Timeout significa falta de heartbeat; não prova causa nem intrusão. Recuperar exige callback autorizado e confirmação.

**Implementação:** `src/js/watchdog.js`, estados `idle → healthy → stalled → recovering → healthy/failed`.

**Teste automatizado:** `node --test tests/watchdog.test.mjs`. Testes manuais de aba em segundo plano permanecem necessários.

**Restrições:** recuperação não altera sistema operacional; log permanece só em memória. Nunca confundir simulação visual com monitoramento de segurança.

**Links:** [[NW-002-Movimento-acessivel]], [[NW-004-Componentes-e-contratos]].
