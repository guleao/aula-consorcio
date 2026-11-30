# Aula de consórcio — página de inscrição

Landing page da aula ao vivo "Como construir patrimônio através de cartas de crédito, sem juros e sem financiamento".
Site estático (HTML + CSS + JS puros), sem build. Publicado pelo GitHub Pages.

## Estrutura
- `index.html` — a página: aviso fixo do topo (dia · aula ao vivo · hora) + barra de progresso, dobra 1 (promessa + botão do grupo), faixa, fotos 1 (clientes contemplados), para quem é, como funciona, fotos 2 (na prática), simulador, perguntas, fotos 3 (sonhos realizados), fechamento, botão fixo no celular.
- `fotos/` — fotos de clientes contemplados (JPG até 900 px). Trocar uma foto: mesmo nome de arquivo, ou ajuste o `src`, o `width`/`height` e o `--a` (largura ÷ altura) no `index.html`.
- `style.css` — cores (preto, branco, vermelho `#e50914`), fontes, animações e layout responsivo (no celular as fotos viram carrossel).
- `script.js` — título palavra por palavra, revelar ao rolar, contagem regressiva, simulador, botões que levam ao grupo (Lead no pixel).
- `config.js` — **único arquivo a editar**: link do grupo do WhatsApp (`linkGrupo`), aviso do topo (`avisoTopo`), pixel da Meta (`pixelMeta`: PageView + Lead no clique pro grupo), data da aula (contagem) e números do simulador.
- `apps-script.gs` + `PLANILHA.md` — da época do formulário (nome + telefone numa planilha). Sem uso desde que a inscrição passou a ser direto no grupo.

## Editar textos
Textos em `index.html`. Dia e hora do topo: `avisoTopo` no `config.js`. Outras menções ao dia: procure "Quarta-feira" no `index.html`.

## Ver no computador
Abra `index.html` no navegador (duplo clique).
