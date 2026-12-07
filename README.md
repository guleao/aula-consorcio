# Aula de consórcio — página de inscrição

Landing page do **Projeto Viva de Aluguéis**: aula ao vivo sobre como transformar a renda mensal em patrimônio imobiliário
(planejamento financeiro + cartas de crédito) e viver de aluguéis na aposentadoria.
Site estático (HTML + CSS + JS puros), sem build. Publicado pelo GitHub Pages.

## Estrutura (3 dobras)
- `index.html` — aviso fixo no topo (dia · aula ao vivo · hora, + contagem se houver data) e três dobras:
  1. promessa + subtítulo (Projeto Viva de Aluguéis) + botão do grupo + texto curto;
  2. "Essa aula é para você que" (lista 01–07), faixa, fotos de clientes contemplados;
  3. "Serve para diferentes objetivos" + botão final. No celular há também um botão fixo embaixo.
- `fotos/` — fotos de clientes contemplados (JPG até 900 px). Trocar uma foto: mesmo nome de arquivo, ou ajuste o `src`, o `width`/`height` e o `--a` (largura ÷ altura) no `index.html`.
- `style.css` — cores no topo do arquivo (`:root`: azul-marinho `--fundo` e dourado `--ouro`), fontes, animações e layout responsivo (no celular as fotos viram carrossel).
- `script.js` — pixel, aviso do topo e contagem, revelar ao rolar, botões que levam ao grupo (Lead no pixel), botão fixo no celular.
- `config.js` — **único arquivo a editar**: link do grupo do WhatsApp (`linkGrupo`), aviso do topo (`avisoTopo`), pixel da Meta (`pixelMeta`: PageView + Lead no clique pro grupo) e data da aula (`dataAula`, liga a contagem no topo).
- `apps-script.gs` + `PLANILHA.md` — da época do formulário. Sem uso desde que a inscrição passou a ser direto no grupo.

## Editar textos
Textos em `index.html`. Dia e hora: `avisoTopo` no `config.js` (vale para o topo e para a nota do botão final).
Trocar as cores: só as variáveis do `:root` no começo do `style.css`.

## Ver no computador
Abra `index.html` no navegador (duplo clique).
