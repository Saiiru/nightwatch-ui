# Nightwatch UI — contrato de portabilidade

> Status: proposta de arquitetura. Não há adaptadores Qt Quick/QML ou LVGL publicados ou validados nesta versão.

## Por que existe

Quero reutilizar **decisões de interface**, não transportar CSS para lugares onde ele não existe. O código Web funciona como laboratório; os contratos documentados aqui descrevem o que deve sobreviver a uma reimplementação nativa.

## Camadas

1. **Identidade:** tokens de cor, espaçamento, tipografia, raios e duração. Hoje a fonte é `src/tokens.css`; futuramente um formato neutro versionado poderá gerar arquivos específicos de cada plataforma.
2. **Semântica:** finalidade do controle, nome acessível, conteúdo, estados, feedback e ação.
3. **Comportamento:** transições de estado e eventos observáveis (não dependentes de DOM). Efeitos visuais são opcionais.
4. **Renderizador:** HTML/CSS/JS, Qt Quick/QML, LVGL/C ou outro. Cada um implementa a semântica nativamente e testa seus próprios requisitos.

**Não existe um motor de renderização comum implementado hoje.** O objetivo é documentar o contrato antes de criar adaptadores.

## Primeiro contrato candidato — StatusIndicator

Exemplo *conceitual*, não uma API exportada pela biblioteca:

```json
{
  "component": "StatusIndicator",
  "label": "Conexão local",
  "state": "warning",
  "message": "Sem batimento recente",
  "interactive": false
}
```

| Semântica | Web | Qt Quick/QML | LVGL |
| --- | --- | --- | --- |
| Nome e descrição | Texto visível, `aria-label` quando necessário | Propriedades e recursos de acessibilidade do Qt Quick | Label textual; navegação/entrada de acordo com dispositivo |
| Estado `warning` | Classe CSS/atributo + mensagem | Propriedade de estado e visual declarativo | Estado lógico + `lv_style_t` aplicado ao widget |
| Feedback | Texto, cor e indicador | Texto, cor e indicador | Texto, cor e indicador |
| Movimento | CSS, `prefers-reduced-motion` | Animação QML opcional e política de movimento | Transições leves ou sem animação conforme MCU |
| Evento | DOM/JS | Signals QML | Event callbacks C |

Em todos os casos, **a cor nunca deve ser a única indicação de estado**. O contrato não pressupõe leitor de tela em toda placa embarcada, mas deve oferecer alternativa textual e entrada compatível.

## Critérios para chamar um adaptador de implementado

- O componente existe em código nativo separado, com exemplo mínimo de execução.
- Tokens e estados são mapeados de forma explícita, sem alegar equivalência pixel a pixel.
- Há teste real de teclado/toque/encoder conforme a plataforma.
- Memória, atualização e animação foram avaliadas no hardware de destino quando aplicável.
- Existe uma nota Zettelkasten com limites, resultado observado e rollback.

## Ordem de trabalho

1. Estabilizar `StatusIndicator` como primeiro contrato neutro.
2. Extrair tokens semânticos versionados do CSS sem quebrar a Web.
3. Implementar uma prova QML com testes manuais documentados.
4. Implementar uma prova LVGL em placa ou simulador identificado.
5. Só então avaliar exportação ou geração automática de adaptadores.

Links de referência: [Qt Quick](https://doc.qt.io/qt-6/qmlapplications.html) · [LVGL styles](https://lvgl.io/docs/open/common-widget-features/styles) · [LVGL themes](https://lvgl.io/docs/open/common-widget-features/styles/themes).
