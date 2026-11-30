// Configuração do site — é o único arquivo que precisa ser editado.
window.CONFIG = {
  // Link do grupo do WhatsApp da aula. Todos os botões da página levam direto
  // pra ele (não tem mais formulário de nome/telefone).
  linkGrupo: "https://chat.whatsapp.com/DiQmH22ANQv2baCRX3XhgK",

  // Aviso fixo no topo da página (fica parado, sempre visível ao rolar).
  // Cada item aparece separado por um losango.
  avisoTopo: ["Quarta-feira", "Aula ao vivo", "20h"],

  // Pixel da Meta (Facebook/Instagram Ads): só o número do ID, ex.: "123456789012345".
  // Registra a visita (PageView) e o clique pra entrar no grupo (Lead). Vazio = sem pixel.
  pixelMeta: "813341933418553",

  // Opcional: data e hora da aula, para mostrar a contagem regressiva.
  // Formato: "2026-12-02T20:00:00-03:00" (ano-mês-diaThora:min:seg-03:00).
  // Vazio = a contagem fica escondida.
  dataAula: "",

  // Números do simulador "Financiamento x carta de crédito".
  simulador: {
    jurosFinanciamentoAoAno: 11.5, // % ao ano
    entradaFinanciamento: 20,      // % do valor do imóvel
    taxaAdministracao: 18,         // % total da carta de crédito
    prazoMaximoCarta: 240          // meses
  }
};
