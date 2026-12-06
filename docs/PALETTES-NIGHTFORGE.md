# Nightwatch UI — Temas Nightforge

Status: temas Web implementados e testados com Node; verificação visual com Chromium e leitor de tela ainda pendente.

## Proveniência

- **Nightforge Noir:** cores de `config/quickshell/glyph/schemes.js` no projeto `Saiiru/nightforge-dotfiles`, mapeadas semanticamente ao Nightwatch.
- **CyberArch Neon:** paleta de dezembro de 2026 definida para o Nightforge: Void `#0A0B0F`, Carbon `#13151B`, Raised `#202631`, Pearl `#E6E8EF`, Cyan `#5EF1FF`, Violet `#BD9DFF`, Green `#50FA7B`, Crimson `#F2788C`.

Valores adicionais para warning, linhas, hover e mute foram derivados para a interface Web. Não são alegados como parte literal da paleta original.

## Uso

```html
<html data-nw-theme="cyberarch">
```

Na vitrine, o botão de tema percorre: Cyberpunk → Noir → Claro → Nightforge Noir → CyberArch Neon. A escolha é persistida no `localStorage` existente (`nw-theme`).

Os temas antigos foram preservados. Nenhum plugin ou módulo Quickshell foi instalado ou copiado para a Web.

## Testes

```bash
npm run check
npm run dev
```

Testar persistência após recarregar, teclado, contrast lab, avisos e `prefers-reduced-motion: reduce`. A suíte Node verifica disponibilidade das cores e contraste de texto normal; não substitui auditoria WCAG.

## Uso entre plataformas

- **Web:** `src/tokens.css`.
- **Qt Quick/QML:** converter as cores em propriedades de tema nativo, sem importar implementações Quickshell ou alterar IPC.
- **LVGL:** mapear para estilos nativos, avaliando RAM, resolução e contraste em placa/simulador.
- **KORA:** consultar este contrato e seus nomes sem alterar configurações da assistente.

Veja também: [[NW-001-Tokens-semanticos]], [[NW-004-Componentes-e-contratos]], [[NW-007-Politica-de-movimento]], [[NW-015-Contraste-wcag]].

## Reversão

Reverter apenas os blocos CSS `nightforge` e `cyberarch`, a lista em `src/js/core.js`, a vitrine `demo/main.js` e os testes novos. Não tocar em dotfiles.
