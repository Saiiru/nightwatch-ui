# Nightwatch UI — uso como contexto para IA

Quero usar esta biblioteca como **base de conhecimento e contrato de interface** para meus agentes e para a KORA existente. Ainda não há integração ou indexação RAG comprovada.

## Contexto mínimo para um agente

Antes de propor código, ler nesta ordem:

1. `README.md` — objetivo, escopo e estágio real do projeto.
2. `DESIGN.md` — linguagem visual, acessibilidade e movimento.
3. `docs/PORTABILITY.md` — divisão entre contrato e renderização.
4. `src/tokens.css` e o componente Web relevante.
5. Testes e notas Zettelkasten que expliquem a decisão.

## Regras de geração

- Perguntar ou declarar **plataforma e dispositivo-alvo** (Web, Qt/QML, LVGL, outras).
- Reutilizar os nomes e significados dos tokens, mas não traduzir propriedades CSS literalmente.
- Preservar texto acessível, estados, entradas e feedback.
- Em displays embarcados, tratar RAM, área de tela, touch/encoder, FPS e ausência de recursos como restrições reais.
- Efeitos cyberpunk nunca podem impedir leitura, foco, recuperação e operação.
- Diferenciar resultado compilado, teste automatizado, inspeção visual e hipótese.
- Gerar um exemplo pequeno, um teste objetivo e uma nota Markdown com dependências, lacunas e rollback.
- Não modificar outros projetos ou a KORA sem autorização; propor integrações como experimentais.

## Exemplo de pedido para um agente

> Leia o contrato StatusIndicator em docs/PORTABILITY.md e a implementação Web correspondente. Proponha um componente equivalente em Qt Quick/QML com os estados healthy, warning e error, mantendo feedback textual e foco adequado. Não afirme paridade com a Web antes de testar. Entregue código, pré-requisitos, teste reproduzível, resultado observado (em branco) e rollback.

Este documento é um ponto de partida para futuras integrações. Não é uma especificação de API pública estabilizada.
