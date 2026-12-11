// Tudo o que muda de um convite para outro fica aqui.
// Locais, telefone e textos são de demonstração.

export const casamento = {
  noiva: 'Flavia',
  noivo: 'Vinicius',

  // A data é sempre 12/12. O ano é calculado em utils/data.ts:
  // depois que o dia 12/12 termina, o convite passa sozinho para o ano seguinte.
  dia: 12,
  mes: 12,

  versiculo: {
    texto:
      'Grandes coisas fez o Senhor por nós, por isso estamos alegres.',
    referencia: 'Salmos 126.3'
  },

  cerimonia: {
    titulo: 'Cerimônia religiosa',
    hora: 16,
    minuto: 30,
    local: 'Igreja Matriz de Nossa Senhora do Ó',
    endereco: 'Largo da Matriz de Nossa Senhora do Ó, Freguesia do Ó, São Paulo, SP'
  },

  recepcao: {
    titulo: 'Recepção',
    hora: 18,
    minuto: 0,
    local: 'Villa Bellini Eventos',
    endereco: 'Estrada do Vinhedo, 1500, Granja Viana, Cotia, SP'
  },

  traje: 'Esporte fino',
  observacaoTraje: 'Pedimos às convidadas que evitem branco e off-white.',

  programacao: [
    { hora: '16h00', titulo: 'Chegada dos convidados', detalhe: 'Capela Nossa Senhora das Oliveiras' },
    { hora: '16h30', titulo: 'Cerimônia religiosa', detalhe: 'Entrada da noiva pontualmente' },
    { hora: '18h00', titulo: 'Coquetel de boas-vindas', detalhe: 'Jardim da Villa Bellini' },
    { hora: '19h30', titulo: 'Jantar', detalhe: 'Salão principal' },
    { hora: '21h00', titulo: 'Primeira dança e pista aberta', detalhe: 'Até a madrugada' }
  ],

  historia: [
    'Tudo começou com um café que era para durar meia hora e terminou quando a cafeteria fechou as portas. Desde então, cada conversa virou um capítulo.',
    'Entre viagens, almoços de domingo em família e muitos sonhos divididos, descobrimos que queríamos construir uma casa com as portas sempre abertas para quem amamos.',
    'Agora chegou o dia de dizer sim diante de Deus, e não poderia ser sem vocês por perto.'
  ],

  cerimonial: {
    nome: 'Cerimonial Oliveira',
    telefone: '(11) 95555-0123'
  }
}
