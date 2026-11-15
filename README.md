# NIGHTWATCH UI // 0.3.0

Biblioteca independente e **original** de componentes HTML/CSS/JavaScript com estética **cyberpunk noir**. Influências culturais: Watch Dogs (interfaces urbanas/hacktivismo), Batman (investigação, organização tática, silhueta) e ficção cyberpunk. **Não afiliada a Ubisoft, DC ou Warner. Não distribui arte de terceiros.**

**Estado:** protótipo funcional com *37 testes Node aprovados*, análise estática de 75 IDs e servidor local HTTP 200. Inspeção visual de Chromium e leitores de tela **pendente** (bloqueio de política administrativa neste ambiente). **Repositório GitHub:** https://github.com/Saiiru/nightwatch-ui. A publicação do código-fonte é verificada pelo histórico de commits. A versão 0.2.0 permanece disponível como rollback.

## Executar

Node 20+; não exige `npm install` para rodar.

```bash
npm run check
npm run dev
# http://127.0.0.1:4173
```

### 10 entregas v0.3

| Código | Recurso | JavaScript / CSS |
|---|---|---|
| NW-010 | Temas Cyber, Noir, Claro e tokens | `src/tokens.css`, `src/js/core.js` |
| NW-011 | City Grid: quatro nós locais fictícios | `src/js/intel-map.js` |
| NW-012 | Estados de severidade com semântica | `src/js/threat.js` |
| NW-013 | Console de replay limitado/pausável | `src/js/field-console.js` |
| NW-014 | Fichas de projetos em diálogo nativo | `src/js/case-file.js` |
| NW-015 | Verificação de contraste WCAG 2.x | `src/js/contrast.js` |
| NW-016 | Mapa de atalhos (tecla `?`) | `src/js/keyboard-help.js` |
| NW-017 | Glitch textual acessível e reduzível | `src/js/glitch.js` |
| NW-018 | Timeline de oito estados do watchdog | `src/js/recovery-trace.js` |
| NW-019 | Três cartazes SVG/CSS e proveniência | `src/cyber.css`, `docs/FAN-KIT-SOURCES.md` |

Relatório de testes e rollback: [`docs/DELIVERIES-10.md`](docs/DELIVERIES-10.md), [`docs/VALIDATION-v0.3.md`](docs/VALIDATION-v0.3.md). A documentação Zettelkasten atômica está em [`docs/zettelkasten`](docs/zettelkasten); entradas NW-010 a NW-019. Relatório anterior preservado em [`docs/DELIVERIES-05.md`](docs/DELIVERIES-05.md).

## Uso em seu portfólio

```html
<link rel="stylesheet" href="/src/components.css">
<link rel="stylesheet" href="/src/motion.css">
<link rel="stylesheet" href="/src/cyber.css">
<button class="nw-button nw-button--primary" type="button">ABRIR PROJETO</button>
<script type="module">
  import { installIntelMap, installCaseFile, contrastRatio } from '/src/js/index.js';
  // Chame installX(...) apenas quando o HTML necessário existir.
</script>
```

O prefixo `nw-` minimiza colisões. Atenção: `tokens.css` define variáveis em `:root`; confirme o escopo antes de importar para outro projeto. A vitrine usa `demo/`; não precisa ser copiada para consumidores da biblioteca.

## Segurança, privacidade e acessibilidade

- Todos os nós, métricas e eventos no demo são **fictícios**. Nenhuma telemetria é enviada ou compartilhada; console não executa comandos nem faz chamadas a dispositivos.
- Dados de portfólio são **exemplos** e não alegam projetos concluídos. `case-file` e DataShards renderizam texto seguro.
- Controles interativos utilizam botões, diálogos e rótulos semânticos, e a UI suporta redução de movimento. WCAG AA ainda exige verificação manual em dispositivos reais.
- O watchdog segue máquina de estados: só `beat()` pode confirmar `healthy`. A timeline é limitada e não transmite eventos.
- Fan kits da Ubisoft são [referências externas](docs/FAN-KIT-SOURCES.md), sem arquivos proprietários distribuídos.

## Estrutura

```
index.html                 vitrine estática
src/tokens.css             design tokens / três temas
src/components.css         primitivas
src/cyber.css              HUD, cartazes e componentes cyber
src/motion.css             políticas de movimento
demo/                      integração ilustrativa, dados fake
src/js/                    módulos públicos, barrel index.js
tests/                     testes Node + smoke em Chromium opcional
scripts/                   servidor e auditorias
docs/zettelkasten/          notas atômicas com backlinks
.github/workflows/check.yml CI manual/PR sem deploy automático
```

## GitHub

Código-fonte: https://github.com/Saiiru/nightwatch-ui

A biblioteca é pública, mas ainda não foi publicada em GitHub Pages. Os testes automatizados podem ser executados localmente com `npm run check`; a validação visual, de dispositivos e leitores de tela permanece pendente.

## Licença

MIT aplica-se somente ao código original deste pacote. Watch Dogs, Batman e demais marcas e artes são de seus respectivos titulares.
