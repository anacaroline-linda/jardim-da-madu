/* ==========================================================
   JARDIM DA MADU — CAPÍTULOS E CATEGORIAS
   Aqui ficam os nomes e as descrições que aparecem no site.
   Pode editar os textos entre aspas à vontade.
   "introducao" é o parágrafo acolhedor da página da categoria.
   A ordem dos capítulos aqui é a ordem em que aparecem no site.
   "total" é a meta de passagens da categoria.
   Não altere o "id": ele liga a categoria às suas passagens
   e à sua ilustração (assets/ilustracoes/categorias/ID.svg).
   ========================================================== */

window.JARDIM = window.JARDIM || {};

JARDIM.capitulos = [
  {
    id: 'pequenos-momentos',
    numero: 'I',
    titulo: 'Pequenos Momentos com Deus',
    descricao: 'Palavras breves para abrir e fechar o dia nas mãos do Pai.',
    composicao: 'dia-e-noite',
    categorias: [
      { id: 'ao-comecar-o-dia', total: 26, titulo: 'Ao começar o dia', descricao: 'Para começar a manhã ao lado de Deus.',
        introducao: 'Antes que o dia ganhe pressa, existe um momento silencioso para colocar os planos nas mãos de Deus. Estas palavras foram reunidas para acompanhar suas manhãs, como um primeiro respiro de fé antes de tudo começar.' },
      { id: 'antes-de-dormir',  total: 26, titulo: 'Antes de dormir',  descricao: 'Para entregar o dia e descansar em paz.',
        introducao: 'Quando a casa silencia e o dia termina, é tempo de entregar o que ficou pesado e agradecer pelo que foi bom. Aqui estão palavras para ler devagar, perto do travesseiro, e descansar sabendo que Deus continua cuidando de tudo.' },
    ],
  },
  {
    id: 'estacoes-do-coracao',
    numero: 'II',
    titulo: 'As Estações do Coração',
    descricao: 'Para cada estação da alma, uma palavra que acolhe, consola e celebra com você.',
    composicao: 'indice',
    categorias: [
      { id: 'paz',           total: 40, titulo: 'Quando o coração precisar de paz', descricao: 'Palavras para aquietar a alma e descansar.',
        introducao: 'Há dias em que o coração fica agitado, mesmo quando tudo parece em ordem. Estas passagens lembram que a paz de Deus não depende das circunstâncias: ela pode ser recebida agora, no meio do que você estiver vivendo.' },
      { id: 'dias-dificeis', total: 40, titulo: 'Nos dias difíceis',                descricao: 'Consolo para quando o caminho pesar.',
        introducao: 'Nem todo dia é leve, e a fé não pede que você finja que é. Estas palavras foram escolhidas para os momentos de cansaço, perda ou tristeza, para lembrar que Deus permanece perto, mesmo quando o caminho pesa.' },
      { id: 'dias-felizes',  total: 32, titulo: 'Nos dias felizes',                 descricao: 'Gratidão para celebrar as alegrias com Deus.',
        introducao: 'A alegria também é lugar de encontro com Deus. Estas passagens convidam a celebrar com gratidão, reconhecendo em cada coisa boa um presente de quem cuida de você com carinho.' },
      { id: 'medo',          total: 32, titulo: 'Quando sentir medo',               descricao: 'Luz para os momentos de incerteza.',
        introducao: 'O medo chega sem pedir licença e, muitas vezes, não vai embora de uma vez. Aqui estão palavras para segurar firme nesses momentos, lembrando que você não enfrenta nada sozinha.' },
      { id: 'recomecar',     total: 32, titulo: 'Para recomeçar',                   descricao: 'Esperança para quem deseja começar de novo.',
        introducao: 'Recomeçar não é voltar ao zero: é seguir com tudo o que você aprendeu, agora com novas forças. Estas passagens falam de um Deus que renova, restaura e abre caminhos onde parecia não haver nenhum.' },
      { id: 'forcas',        total: 32, titulo: 'Quando precisar de forças',        descricao: 'Ânimo para continuar de pé.',
        introducao: 'Quando a energia acaba e a vontade de continuar diminui, a força pode vir de outro lugar. Estas palavras lembram que Deus sustenta quem está cansado e caminha junto em cada passo.' },
    ],
  },
  {
    id: 'caminhando-com-deus',
    numero: 'III',
    titulo: 'Caminhando com Deus',
    descricao: 'Passos de cada dia ao lado de quem nunca deixa de caminhar com você.',
    composicao: 'arcos',
    categorias: [
      { id: 'aproximar-se', total: 32, titulo: 'Aproximando-se de Deus', descricao: 'Convites para estar mais perto do Pai.',
        introducao: 'Estar perto de Deus não exige palavras perfeitas, apenas um coração disponível. Estas passagens são convites para conhecê-Lo melhor: na oração, na Palavra e nos pequenos gestos de cada dia.' },
      { id: 'promessas',    total: 40, titulo: 'Promessas do Senhor',    descricao: 'O que Deus disse, e sempre cumpre.',
        introducao: 'Deus é fiel ao que diz. Aqui estão reunidas promessas das Escrituras para relembrar sempre que for preciso, como sementes de esperança guardadas no coração.' },
      { id: 'confiar',      total: 32, titulo: 'Aprendendo a confiar',   descricao: 'Descanso para entregar o que não se controla.',
        introducao: 'Confiar é entregar o que está fora do nosso controle e descansar no cuidado de Deus. Estas passagens ajudam a aprender, pouco a pouco, a soltar a ansiedade e segurar a mão Dele.' },
      { id: 'sabedoria',    total: 32, titulo: 'Sabedoria para viver',   descricao: 'Conselhos para as escolhas de cada dia.',
        introducao: 'Cada dia traz escolhas, pequenas e grandes. Estas palavras oferecem conselhos antigos e sempre atuais para decidir com prudência, falar com bondade e viver com propósito.' },
    ],
  },
  {
    id: 'florescendo-em-amor',
    numero: 'IV',
    titulo: 'Florescendo em Amor',
    descricao: 'O amor que nasce em Deus e floresce em tudo o que é seu.',
    composicao: 'medalhoes',
    categorias: [
      { id: 'amor-de-deus',       total: 32, titulo: 'O amor que vem de Deus',  descricao: 'Um amor que não depende de nada.',
        introducao: 'Antes de qualquer conquista ou falha, existe um amor que já escolheu você. Estas passagens falam desse amor que não precisa ser merecido e que nada consegue apagar.' },
      { id: 'familia-e-amizades', total: 24, titulo: 'Família e amizades',      descricao: 'Laços que Deus costura com carinho.',
        introducao: 'As pessoas que caminham ao nosso lado são presentes de Deus. Estas palavras inspiram a cuidar desses laços com paciência, perdão e carinho, em casa e nas amizades.' },
      { id: 'perdao',             total: 24, titulo: 'Perdão e libertação',     descricao: 'Leveza para soltar o que pesa.',
        introducao: 'Guardar mágoas pesa; perdoar liberta. Estas passagens falam do perdão que recebemos de Deus e da coragem de oferecê-lo, para que o coração volte a ficar leve.' },
      { id: 'seu-valor',          total: 24, titulo: 'O valor de quem você é',  descricao: 'Quem você é aos olhos de Deus.',
        introducao: 'Seu valor não está nos números, nas opiniões dos outros ou apenas nos dias bons. Estas palavras lembram como Deus vê você: com cuidado, propósito e um amor que dá identidade.' },
    ],
  },
];
