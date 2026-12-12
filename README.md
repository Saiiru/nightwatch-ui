<p align="center">
  <img src="assets/nightwatch.svg" alt="Nightwatch UI — biblioteca de interfaces para Web, QML, LVGL e agentes de IA" width="100%" />
</p>

<p align="center">
  <a href="#o-projeto">O projeto</a> ·
  <a href="#começando">Executar</a> ·
  <a href="#portabilidade">Portabilidade</a> ·
  <a href="#catálogo-e-documentação">Documentação</a>
</p>

# Nightwatch UI

Eu criei o Nightwatch para ter um lugar só onde desenvolver componentes, testar interações e reaproveitar o que funciona. Não quero redesenhar um botão, um painel de estado ou uma animação inteira vez que passo do navegador para uma aplicação desktop ou uma tela embarcada.

Comecei pela Web, com HTML, CSS e JavaScript puros, porque é a maneira mais rápida de experimentar e enxergar o resultado. Mas **a ideia não é ficar preso à Web**: quero que o design, os estados e o comportamento dos componentes possam ser reproduzidos em **Qt Quick/QML**, **LVGL** e nas interfaces que eu construir para minha IA.

O visual vem das interfaces de investigação de *Watch Dogs*, da linguagem tática do *Batman* e do cyberpunk. A intenção não é copiar HUDs de jogos: é pegar essa direção e construir uma linguagem minha, que continue legível, acessível e útil quando os efeitos estiverem desligados.

## O projeto

Para mim, um componente não é só um pedaço de CSS. Ele precisa ter um propósito, aparência, estados previsíveis, interação e um jeito claro de saber se está funcionando.

Quero que o Nightwatch concentre:

- **Componentes:** botões, diálogos, indicadores, filtros, painéis e controles com comportamento documentado.
- **Tokens:** cores, espaçamentos, tipografia e movimento, com nomes que possam ser mapeados em outras tecnologias.
- **Estados e eventos:** foco, desabilitado, carregando, erro, recuperação, seleção e confirmação.
- **Experimentação:** glitch, painéis táticos e animações, sempre com alternativas sem movimento.
- **Documentação útil:** exemplos pequenos, decisões de design, testes e notas em Markdown/Zettelkasten.
- **Uso por agentes de IA:** contratos legíveis e exemplos que sirvam de referência para gerar ou adaptar interfaces sem reinventar cada componente.

**Isso é uma biblioteca em construção, não um conversor automático de interfaces.** Uma implementação Web não vira QML ou LVGL só porque compartilha as mesmas cores. A intenção é manter o contrato e reconstruir cada componente com os recursos corretos da plataforma.

## Começando

Requisitos: Node.js 20 ou superior. A vitrine não exige instalação de dependências npm.

```bash
git clone https://github.com/Saiiru/nightwatch-ui.git
cd nightwatch-ui

npm run check
npm run dev
```

Abra **http://127.0.0.1:4173** para explorar a vitrine local. O catálogo contém exemplos fictícios; não representa telemetria de dispositivos reais.

Para reutilizar um componente básico na Web:

```html
<link rel="stylesheet" href="/src/tokens.css" />
<link rel="stylesheet" href="/src/components.css" />
<link rel="stylesheet" href="/src/motion.css" />

<button class="nw-button nw-button--primary" type="button">
  Abrir projeto
</button>
```

O prefixo `nw-` evita colisões com estilos de outros projetos. Os tokens atuais são globais em `:root`; antes de integrar em um projeto maior, vale revisar o escopo para não substituir variáveis existentes.

## Portabilidade

A regra que quero seguir é **separar intenção de implementação**. O componente deve ter a mesma função e os mesmos estados em qualquer destino, mas pode usar APIs, tamanhos, eventos e animações diferentes.

| Destino | O que quero reaproveitar | Situação |
| --- | --- | --- |
| **Web / HTML, CSS, JS** | Código dos componentes, tokens e interações | Base implementada e vitrine disponível no repositório |
| **Qt Quick / QML** | Tokens, estados e comportamento para aplicações desktop | Adaptação nativa planejada; não há biblioteca QML validada |
| **LVGL / C** | Cores, estados e padrões para displays e projetos embarcados | Adaptação nativa planejada; não há biblioteca LVGL validada |
| **IA / agentes** | Especificações, exemplos, regras de acessibilidade e contratos de componentes | Documentação inicial; geração e integração ainda não validadas |

A direção técnica está descrita em [Portabilidade e contratos](docs/PORTABILITY.md), incluindo mapeamento para QML/LVGL, limites de animação e cuidados com hardware. As regras para usar a biblioteca como contexto de agentes estão em [Uso com IA](docs/AGENT-USAGE.md).

## Catálogo e documentação

[Laboratório atômico](catalog/index.html) · [Contratos e importações](docs/ATOMIC.md). Três identidades principais e duas alternativas compatíveis.

A vitrine atual reúne temas Cyber/Noir/Claro, Command Palette, DataShards, indicadores de alerta, console de eventos, grid de nós, verificações de contraste, glitch com movimento reduzido e um watchdog local com histórico. Os eventos e projetos exibidos na demonstração são fictícios.

- [Contrato visual](DESIGN.md) — estética, tokens, estados e regras de movimento.
- [Portabilidade](docs/PORTABILITY.md) — o que é comum e o que precisa ser refeito por plataforma.
- [Uso com IA](docs/AGENT-USAGE.md) — como fornecer contexto e exigir implementação verificável.
- [Notas Zettelkasten](docs/zettelkasten) — decisões e estudos atômicos.
- [Validação](docs/VALIDATION-v0.3.md) — testes, lacunas e critérios de parada.
- [Histórico](CHANGELOG.md) e [contribuições](CONTRIBUTING.md).

A suíte de testes Node foi executada na versão 0.3.0 com 37 testes aprovados. **Isso não substitui testes de navegador, dispositivos e leitor de tela**, que continuam pendentes de evidência nesta etapa.

## Próximos passos

Meu foco é consolidar primeiro os componentes mais úteis, extrair contratos reutilizáveis e só depois implementar uma referência equivalente em QML e outra em LVGL. Quero testar cada adaptação em um projeto real, não apenas acrescentar nomes de tecnologias no README.

Também quero que um agente consiga ler um contrato, encontrar os tokens e produzir a versão de um componente para uma plataforma específica **sem esconder diferenças nem inventar validações**.

## Créditos e licença

Este é um projeto pessoal e independente. *Watch Dogs* e *Batman* são referências estéticas; não há afiliação com Ubisoft, DC ou Warner. Os fan kits oficiais são referenciados em [fontes e licenças](docs/FAN-KIT-SOURCES.md), sem redistribuição de arte proprietária.

O código original deste repositório é licenciado em [MIT](LICENSE).

<p align="center">
  <a href="https://github.com/Saiiru">GitHub</a> ·
  <a href="https://saiiru.github.io/">Portfólio</a>
</p>
