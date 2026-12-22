/* ==========================================================
   JARDIM DA MADU — PÁGINA PRINCIPAL
   Monta o sumário e os quatro capítulos a partir de categorias.js.
   Cada capítulo tem uma composição própria.
   ========================================================== */

(function (J) {
  var e = J.escapar;
  var seta = '<span class="seta" aria-hidden="true">›</span>';

  function cabecalho(cap) {
    return (
      '<header class="capitulo__cabecalho">' +
        '<div class="medalhao medalhao--' + cap.id + '">' +
          '<img src="assets/ilustracoes/capitulos/' + cap.id + '.svg" alt="">' +
          '<span class="medalhao__numero" aria-hidden="true">' + cap.numero + '</span>' +
        '</div>' +
        '<p class="capitulo__rotulo">Capítulo ' + cap.numero + '</p>' +
        '<h2 class="capitulo__titulo" id="titulo-' + cap.id + '">' + e(cap.titulo) + '</h2>' +
        '<p class="capitulo__descricao">' + e(cap.descricao) + '</p>' +
      '</header>'
    );
  }

  function abrirLink(cat, classe) {
    return '<a class="' + classe + '" id="categoria-' + cat.id + '" href="' + J.linkCategoria(cat.id) + '" data-lembrar>';
  }

  var composicoes = {
    // I — como o sumário de um livro
    indice: function (cap) {
      return '<ol class="indice">' + cap.categorias.map(function (cat) {
        return '<li>' + abrirLink(cat, 'indice__item') +
          '<span class="indice__icone"><img src="' + J.ilustracao(cat.id) + '" alt=""></span>' +
          '<span class="indice__texto">' +
            '<span class="item__titulo">' + e(cat.titulo) + '</span>' +
            '<span class="item__descricao">' + e(cat.descricao) + '</span>' +
          '</span>' + seta + '</a></li>';
      }).join('') + '</ol>';
    },

    // II — arcos de jardim
    arcos: function (cap) {
      return '<ol class="arcos">' + cap.categorias.map(function (cat) {
        return '<li>' + abrirLink(cat, 'arco') +
          '<img class="arco__imagem" src="' + J.ilustracao(cat.id) + '" alt="">' +
          '<span class="item__titulo">' + e(cat.titulo) + '</span>' +
          '<span class="item__descricao">' + e(cat.descricao) + '</span>' +
          seta + '</a></li>';
      }).join('') + '</ol>';
    },

    // III — flores prensadas em medalhões ovais
    medalhoes: function (cap) {
      return '<ol class="flores">' + cap.categorias.map(function (cat) {
        return '<li>' + abrirLink(cat, 'flor') +
          '<span class="flor__moldura"><img src="' + J.ilustracao(cat.id) + '" alt=""></span>' +
          '<span class="item__titulo">' + e(cat.titulo) + '</span>' +
          '<span class="item__descricao">' + e(cat.descricao) + '</span>' +
          seta + '</a></li>';
      }).join('') + '</ol>';
    },

    // IV — noite e manhã
    'dia-e-noite': function (cap) {
      return '<ol class="momentos">' + cap.categorias.map(function (cat) {
        var tom = cat.id === 'antes-de-dormir' ? 'noite' : 'dia';
        return '<li>' + abrirLink(cat, 'momento momento--' + tom) +
          '<span class="momento__imagem"><img src="' + J.ilustracao(cat.id) + '" alt=""></span>' +
          '<span class="momento__texto">' +
            '<span class="item__titulo">' + e(cat.titulo) + '</span>' +
            '<span class="item__descricao">' + e(cat.descricao) + '</span>' +
          '</span>' + seta + '</a></li>';
      }).join('') + '</ol>';
    },
  };

  // Sumário
  document.getElementById('sumario-lista').innerHTML = J.capitulos.map(function (cap) {
    var n = cap.categorias.length;
    return '<li><a class="sumario__link" href="#capitulo-' + cap.id + '">' +
      '<span class="sumario__numero">' + cap.numero + '</span>' +
      '<span class="sumario__nome">' + e(cap.titulo) + '</span>' +
      '<span class="sumario__quantidade">' + n + (n === 1 ? ' categoria' : ' categorias') + '</span>' +
      '</a></li>';
  }).join('');

  // Capítulos
  // As ovelhinhas recebendo a visitante (capítulo marcado com ovelhinhas: true)
  var acolhida =
    '<div class="acolhida">' +
      '<img class="cena__relva" src="assets/ilustracoes/relva.svg" alt="">' +
      '<img class="acolhida__ovelha acolhida__ovelha--preta" src="assets/ilustracoes/ovelhinha-preta.svg" alt="Ovelhinha preta">' +
      '<img class="acolhida__ovelha acolhida__ovelha--branca" src="assets/ilustracoes/ovelhinha-branca.svg" alt="Ovelhinha branca">' +
    '</div>';

  document.getElementById('capitulos').innerHTML = J.capitulos.map(function (cap) {
    return '<section class="capitulo capitulo--' + cap.composicao + '" id="capitulo-' + cap.id + '" aria-labelledby="titulo-' + cap.id + '">' +
      '<img class="divisor capitulo__divisor" src="assets/ilustracoes/divisor.svg" alt="">' +
      '<div class="capitulo__corpo">' + cabecalho(cap) + (cap.ovelhinhas ? acolhida : '') + composicoes[cap.composicao](cap) + '</div>' +
      '</section>';
  }).join('');

  J.irParaAncora();
})(window.JARDIM);
