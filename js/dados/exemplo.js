/* ==========================================================
   JARDIM DA MADU — DEMONSTRAÇÃO
   Textos provisórios, mostrados automaticamente SOMENTE nas
   categorias que ainda não têm passagens reais. Servem para
   visualizar o design e testar a navegação.
   Não são passagens bíblicas. Quando uma categoria receber suas
   passagens reais, esta demonstração deixa de aparecer nela.
   ========================================================== */

(function (J) {
  var significado = [
    'Este espaço receberá o significado e o contexto da passagem: quem escreveu o texto, para quem ele foi escrito, em que momento da história de Israel ou da igreja ele aparece e o que as palavras principais queriam dizer para os primeiros leitores.',
    'Aqui também caberão explicações sobre expressões importantes do original e sobre a ligação da passagem com o restante das Escrituras, sempre em linguagem simples e acolhedora.',
  ];

  var reflexao = [
    'Este espaço receberá a reflexão da passagem, escrita com calma, como uma conversa próxima. Ela partirá do que o texto realmente diz e do seu contexto, sem frases soltas ou genéricas.',
    'A reflexão poderá ter vários parágrafos, ligando a passagem a situações reais do dia a dia: o cansaço, as alegrias, as dúvidas e as pequenas decisões de cada dia.',
    'No fim, ela pode deixar um convite prático e delicado, como uma oração curta ou um gesto simples para viver aquela palavra ao longo do dia.',
  ];

  var texto = 'Aqui aparecerá o texto bíblico completo, exatamente como está na tradução escolhida. Este parágrafo é provisório e serve apenas para mostrar o tamanho das letras, o espaço entre as linhas e o ritmo da leitura.';

  J.passagensDeExemplo = function (idCategoria) {
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
      return {
        id: idCategoria + '-exemplo-' + n,
        categoria: idCategoria,
        livro: 'Livro',
        referencia: 'Passagem de exemplo ' + n,
        traducao: 'NVI',
        texto: texto,
        significado: significado,
        reflexao: reflexao,
      };
    });
  };
})(window.JARDIM);
