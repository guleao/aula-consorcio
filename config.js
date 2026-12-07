// Configuração do site — é o único arquivo que precisa ser editado.
window.CONFIG = {
  // Link do grupo do WhatsApp da aula. Todos os botões da página levam direto
  // pra ele (não tem formulário de nome/telefone).
  linkGrupo: "https://chat.whatsapp.com/DiQmH22ANQv2baCRX3XhgK",

  // Quando é a aula: aparece fixo no topo e embaixo do último botão.
  // Os itens são juntados com " · ".
  avisoTopo: ["Quarta-feira", "Aula ao vivo", "20h"],

  // Pixel da Meta (Facebook/Instagram Ads): só o número do ID, ex.: "123456789012345".
  // Registra a visita (PageView) e o clique pra entrar no grupo (Lead). Vazio = sem pixel.
  pixelMeta: "2384491315654356",

  // Opcional: data e hora da aula, para mostrar "começa em 1d 03h 12m" no topo.
  // Formato: "2026-12-02T20:00:00-03:00" (ano-mês-diaThora:min:seg-03:00).
  // Vazio = sem contagem. Passou da hora = a contagem some sozinha.
  dataAula: ""
};
