# The Grid — V1.0.0

A troca de paleta ilumina a tela de baixo para cima em 0,52 s. Com movimento reduzido, efeitos desligados ou sem suporte à API View Transitions, a troca é imediata.

## Instalação

Copie a pasta `The Grid` para `%appdata%\spicetify\Themes\` (Windows) ou
`~/.config/spicetify/Themes/` (Linux/macOS). Para achar a pasta: `spicetify path`.

```
spicetify config current_theme "The Grid" color_scheme Flynn
spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
spicetify apply
```

## Player bar → console

A player bar fica escondida e **todos os controles dela estão no console TRON**:

- Linha 1: curtir · aleatório · anterior · play/pause · próxima · repetir (mostra "1" no modo repetir faixa)
- Linha 2: letras · fila · dispositivos · "Tocando agora" · miniplayer · tela cheia
- Linha 3: mudo + volume (clique/arraste, roda do mouse ou setas)
- Barra de progresso do console: clique para buscar

Detalhes:
- Os botões da segunda linha acionam os botões originais (a barra continua no DOM, só invisível). O pop-up de dispositivos aparece no canto inferior direito.
- Botão da player bar no cabeçalho do console (ou `Ctrl+Alt+B`) mostra/esconde a barra. Se você ocultar o console (`Ctrl+Alt+H`), a barra volta sozinha, para nunca ficar sem controles.
- Recolhido (−), o console mostra só o cabeçalho e a linha de transporte.
- Para não esconder a barra: `hidePlayerBar: false` no `CONFIG` do `theme.js`.

## Desempenho

Botão ⚡ no console ou `Ctrl+Alt+P` alterna `low` → `balanced` → `high` (fica salvo).

| preset | canvas | partículas / motos | fps | scanlines |
|---|---|---|---|---|
| `low` | desligado | 0 / 0 | — | não |
| `balanced` (padrão) | área da tela principal, 75% | 36 / 3 | 30 | não |
| `high` | tela toda, 100% | 80 / 4 | 60 | sim |

O que mudou por baixo:
- Só `transform` e `opacity` animam; nada de `background-position`, `filter` ou `box-shadow` animados.
- Nenhuma variável CSS muda por quadro (os pulsos da batida são `opacity` direta).
- Luzes da cidade como SVG inline com brilho embutido (antes: máscara + filtro em tela cheia, o maior custo).
- Cards sem camada de GPU em repouso (transform/animação só no hover); linhas de faixa sem pseudo-elementos em repouso.
- Um canvas só, em resolução reduzida e limitado a 30 fps (12 fps com música pausada).
- Pausa tudo quando a janela fica sem foco por 3 s; leitura de layout fora do loop; DOM só é escrito quando o valor muda.
- Qualidade adaptativa: se o custo do quadro passar de 7 ms, reduz partículas, motos e resolução sozinho.
- Menos fontes externas (Orbitron e Rajdhani).

Se ainda estiver pesado: `Ctrl+Alt+P` até `low`, ou `Ctrl+Alt+T` para desligar todos os efeitos.

## Esquemas

`Flynn` · `CLU` · `Rinzler` · `Quorra` · `Ares` · `Sierra` · `Thorne` · `Abraxas` · `Yori`

- Fixo: `spicetify config color_scheme CLU` + `spicetify apply`
- Ao vivo: botão de meia-lua na **topbar** percorre os nove esquemas (lista em `CONFIG.topbarSchemes`); ◐ no console ou `Ctrl+Alt+C` percorrem todos.

## Atalhos

`Ctrl+Alt+T` efeitos · `H` console · `C` esquema · `P` desempenho · `B` player bar

## Outros recursos

Cidade viva (skyline, Recognizer, chão animado), bordas de energia, disco de identidade
nativo e mini disco, light cycles, partículas, faíscas, boot em terminal (clique pula),
modo ambiente (90 s parado), derezz (↑↑↓↓←→←→ B A). Áudio: envelope real de
loudness/pitches/batidas via `getAudioData`; sem análise cai para simulação (não é FFT).

## Observações

- Testado em uma página simulada da estrutura do Spotify (Chromium + stub do Spicetify), não no cliente real.
  Os nomes de botões nativos usam `data-testid` com fallback por `aria-label`; se um botão
  do console não responder, o Spotify mudou o seletor (`NATIVE` no `theme.js`).
- As medidas de desempenho foram feitas com renderização por software; use-as como comparação
  relativa, não como fps do seu PC.
- Sem JavaScript (`inject_theme_js 0`) o CSS continua completo; somem console, cidade animada e efeitos.

Orbitron nos títulos, com formas geométricas e visual futurista inspirado em TRON, e Rajdhani no corpo do texto. As fontes são carregadas pelo Google Fonts e usam fontes de reserva quando indisponíveis.
