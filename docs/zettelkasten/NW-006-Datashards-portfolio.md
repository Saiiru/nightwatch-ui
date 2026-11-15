---
id: NW-006
tags: [portfolio, dados, componentes, acessibilidade]
status: experimental
---
# DataShards — portfólio como dados verificáveis

Um cartão é uma visualização de um registro, não uma prova de projeto concluído. Filtrar registros é uma função pura; renderizar é uma camada DOM separada.

## Contrato
`filterProjects(projects,{query,category})` retorna itens sem mutação, com busca por título, resumo e tags. A implementação não injeta HTML. Categoria usa botões com `aria-pressed`.

## Evidência necessária
Substituir `demo/data/projects.js` apenas com projetos, imagens, status e links verificados. Marcar itens exploratórios como tal. Capturar filtro vazio e teclado. **Pendente no navegador**.

Relacionado: [[NW-001-Tokens-semanticos]], [[NW-004-Componentes-e-contratos]].
