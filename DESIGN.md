# NIGHTWATCH UI — Contrato de design

## Conceito
**Sala de operações noturna.** O usuário analisa, testa e reutiliza componentes da maneira como um analista opera instrumentos de investigação: alta legibilidade, estados inequívocos, grafismos de telemetria e efeitos mínimos, mas autorais. Batman contribui com o método investigativo e silhuetas angulares; Watch Dogs, com a gramática de interfaces digitais urbanas. Sem reprodução de logomarcas ou recursos originais das franquias.

## Direção
- Cenário: workstation escura, foco prolongado e testes rápidos.
- Voz: concisa, técnica, sem ficção de recursos reais.
- Cores: fundo #080c11; superfícies #121d26; ações críticas #ff5b63; sinal saudável #80f6ca; texto #f1f5f5. Tema claro alternativo em tokens.
- Tipografia: Chakra Petch para títulos, Manrope para corpo, IBM Plex Mono para códigos e medição; fontes CDN opcionais.
- Forma: grade sóbria, painéis angulares, linhas finas, microdetalhes de medição, sem bordas neon generalizadas.
- Iconografia: SVG consistente, não emojis.
- Movimento: hover glitch como momento principal; radar e batimento decorativos; redução de movimento obrigatória.
- Ritmo: espaçamentos 4/8/12/16/24/32/48/64 px, definidos em `tokens.css`.
- Responsividade: desktop com navegação lateral, mobile com navegação horizontal; componentes mantêm área de toque ≥44px sempre que aplicável.
- Hierarquia: identidade em área principal; laboratório em cartões de proporções diferentes; protocolo técnico com registro persistente durante a sessão.

## Component states
Cada componente novo deve documentar `default`, `hover`, `focus-visible`, `disabled` quando pertinente; para comportamentos assíncronos, adicionar `loading`, `error`, `empty`, `success` sem depender apenas de cor.

## Regras de portabilidade
O CSS público utiliza classes `nw-*`; a vitrine utiliza `demo/demo.css` separado. `tokens.css` aplica valores em `:root` para demonstração, então a integração com outro site deve revisar escopo e tokens existentes antes de importar.

## Critérios de manutenção
Contraste mínimo recomendado 4,5:1 para corpo e 3:1 para texto grande; redução de movimento; sem foco oculto; nenhum texto técnico simulado apresentado como operação real; sem suporte a monitoramento remoto não implementado.

## Extensões v0.2.0
- **Command Palette:** um diálogo nativo, claro e pesquisável; foco previsível e comandos declarados. Não é shell nem mecanismo de execução arbitrária.
- **DataShards:** apresentação de inventário de projetos com dados confiáveis e filtros; os registros de demo carregam aviso de dados ilustrativos.
- **Motion:** `data-nw-motion="reduced"` adiciona escolha manual; regra de redução do SO não pode ser anulada.
- **Observabilidade:** saúde não é inferida pela execução de callbacks, mas confirmada por novo sinal; relatórios JSON de demonstração ficam apenas no cliente.
- **Invariantes:** manter CSS público em `src/`, vitrine em `demo/`, e testes/Markdown separados; não presumir que elementos experimentais passaram em leitores de tela sem evidência.


## Revisão v0.3: Cyber com evidência, não apenas neon

**Direção dominante:** cyberpunk urbano tático. O tema `cyber` é padrão; `night` mantém o noir de investigação (Batman), `day` oferece legibilidade alternativa. Identidade de sinal autônoma: grade de ruas SVG original, hubs clicáveis, pássaros? *Não*, nenhuma silhueta de morcego/logomarca, cartazes de protesto abstratos, ciano #65faff, magenta #fc4a9b, amarelo #f7e15b, superfícies azul grafite. Sem imagem oficial redistribuída. Fan kits servem como referência visual externa com proveniência.

**Composição:** hero 'OWN THE SIGNAL / STAY HUMAN', à direita radar abstrato e marcações de monitor; abaixo, seção City Grid ampla, ameaças simuladas e consola. Pôsteres originais atuam como peças de linguagem gráfica, não artes de franquia. O resto do catálogo mantém hierarquia e prefixo `nw-`.

**Interações autorais:** 4 nós seletivos, console de replay pausado por padrão, glitch decorativo com texto alternativo estável, `?` para mapa de atalhos, contraste digitável, timeline de watchdog. Os dados não são telemetria real. Todos os componentes devem manter `focus-visible` e reduced-motion.

**Trade-off de validação:** 37 unitários e auditoria estática validados; navegação visual em Chromium bloqueada pelo ambiente e fica pendente até execução na workstation. Não presumir WCAG auditada.
