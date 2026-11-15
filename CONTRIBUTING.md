# Contribuição e validação

1. Trabalhe em branch separada, sem rebase/reset em código do portfólio ou dotfiles.
2. Para cada componente, registre uso, estados, semântica HTML, ARIA somente quando necessária, teclado, tokens e casos de erro.
3. Execute `npm run check`. Capture desktop/móvel e prefira testar também com leitor de tela real.
4. Escolha um único objetivo por sessão de 30 minutos; anote resultado esperado versus observado em `docs/sessions/`.
5. Atualize uma nota atômica em `docs/zettelkasten/` e conecte-a com `[[wikilinks]]`.
6. Só altere status para **validado** quando a evidência correspondente existir. Use pendente/experimental/bloqueado com honestidade.
7. Não adicione scripts que observem dados privados, capturem teclas, leiam arquivos locais ou transmitam telemetria sem finalidade explícita e consentimento.
