---
id: NW-008
tags: [watchdog, resiliencia, estados, observabilidade]
status: parcialmente-validado
---
# Estado saudável exige evidência de heartbeat

Uma recuperação é apenas uma tentativa até que o sistema observado emita `beat()`. `start()` e `reset()` entram em `waiting`, não em `healthy`. Um callback que retorna `true` move para `recovering`, nunca para `healthy` por si só.

## Contrato
`waiting → healthy` após `beat()`; `healthy → stalled` após timeout; `stalled → recovering` somente com callback permitido; `recovering → healthy` somente com `beat()`, ou `failed` após esgotar prazo/tentativas. `stop()` encerra monitor.

## Risco
Não representa garantia de saúde de processos, nem telemetria de rede; o monitor observa somente a fonte que o chama. Callback síncrono. Exportação JSON é local e temporária.

## Experimento
Simular falha permanente; aguardar `failed`; resetar; conferir `waiting` antes do próximo pulso; baixar JSON. Testes unitários OK; navegador pendente.

Relacionado: [[NW-003-Watchdog-heartbeat]], [[NW-009-Validacao-5-entregas]].
