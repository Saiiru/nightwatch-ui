---
id: NW-018
tags: [design-system, nightwatch, cyberpunk, acessibilidade]
status: implementado-testes-unitarios
---
# Rastro watchdog

Trilha bounded de oito estados; onRecover não prova saúde, somente heartbeat. Não representar estados de processos ou redes que não são monitorados. Relaciona-se a [[NW-008-Watchdog-evidencia]].

## Critério de evidência

`npm run check` e inspeção manual registrada em [[VALIDATION-v0.3]]. Não marcar revisão de navegador como validada enquanto estiver pendente.
