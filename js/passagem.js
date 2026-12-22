/* ==========================================================
   JARDIM DA MADU — PÁGINA DE LEITURA DE UMA PASSAGEM
   O endereço diz qual mostrar:  passagem.html?id=paz-01
   A categoria é descoberta pelo começo do id.
   ========================================================== */

(function (J) {
  var e = J.escapar;
  var area = document.getElementById('leitura');
  var id = new URLSearchParams(location.search).get('id') || '';
  var cat = J.categoriaDaPassagem(id);

  function naoEncontrada(destino) {
    area.innerHTML =
      '<div class="categoria__aviso">' +
        '<p>Esta passagem não foi encontrada.</p>' +
        '<a class="botao" href="' + destino + '">Voltar</a>' +
      '</div>';
  }

  if (!cat) {
    naoEncontrada('jardim.html');
    return;
  }

  var cap = cat.capitulo;
  var linkCategoria = J.linkCategoria(cat.id);

  function paragrafos(valor, classe) {
    return J.paragrafos(valor).map(function (p) {
      return '<p' + (classe ? ' class="' + classe + '"' : '') + '>' + e(p) + '</p>';
    }).join('');
  }

  J.carregarPassagens(cat.id).then(function (passagens) {
    var i = passagens.findIndex(function (p) { return p.id === id; });

    // Mesmo sem achar, o "voltar" continua levando à categoria
    document.querySelectorAll('[data-voltar-categoria]').forEach(function (link) {
      link.href = linkCategoria + (i >= 0 ? '#passagem-' + encodeURIComponent(id) : '');
    });

    if (i < 0) {
      naoEncontrada(linkCategoria);
      return;
    }

    var p = passagens[i];
    var anterior = passagens[i - 1];
    var proxima = passagens[i + 1];
    var sigla = String(p.traducao || J.traducaoPadrao || '').toUpperCase();
    var nomeTraducao = J.traducoes[sigla];
    document.title = p.referencia + ' · Jardim da Madu';

    function vizinha(q, rotulo, classe) {
      if (!q) return '<span></span>';
      return '<a class="vizinha ' + classe + '" href="passagem.html?id=' + encodeURIComponent(q.id) + '">' +
        '<span class="vizinha__rotulo">' + rotulo + '</span>' +
        '<span class="vizinha__titulo">' + e(q.referencia) + '</span></a>';
    }

    area.dataset.categoria = cat.id;
    area.innerHTML =
      (passagens.provisoria ? '<p class="aviso-exemplo">Demonstração · passagem provisória, ainda sem conteúdo bíblico</p>' : '') +
      '<nav class="trilha" aria-label="Você está em">' +
        '<a href="jardim.html">Jardim</a><span aria-hidden="true">›</span>' +
        '<a href="jardim.html#capitulo-' + cap.id + '">Capítulo ' + cap.numero + '</a><span aria-hidden="true">›</span>' +
        '<a href="' + linkCategoria + '#passagem-' + encodeURIComponent(p.id) + '">' + e(cat.titulo) + '</a>' +
      '</nav>' +

      '<article class="folha moldura">' +
        '<img class="canto canto--sup-esq" src="assets/ilustracoes/canto.svg" alt="">' +
        '<img class="canto canto--sup-dir" src="assets/ilustracoes/canto.svg" alt="">' +
        '<img class="canto canto--inf-esq" src="assets/ilustracoes/canto.svg" alt="">' +
        '<img class="canto canto--inf-dir" src="assets/ilustracoes/canto.svg" alt="">' +

        '<header class="folha__cabecalho">' +
          '<span class="folha__ilustracao"><img src="' + J.ilustracao(cat.id) + '" alt=""></span>' +
          '<p class="folha__rotulo">' + e(cat.titulo) +
            '<span aria-hidden="true"> · </span>' + (i + 1) + ' de ' + (passagens.provisoria ? passagens.length : (cat.total || passagens.length)) + '</p>' +
          '<h1 class="folha__referencia">' + e(p.referencia) + '</h1>' +
          (sigla ? '<p class="folha__traducao"' + (nomeTraducao ? ' title="' + e(nomeTraducao) + '"' : '') + '>' +
            e(sigla) + (nomeTraducao ? ' · ' + e(nomeTraducao) : '') + '</p>' : '') +
        '</header>' +

        '<img class="divisor folha__divisor" src="assets/ilustracoes/divisor.svg" alt="">' +

        '<blockquote class="folha__texto">' + paragrafos(p.texto) + '</blockquote>' +

        (J.paragrafos(p.significado).length ?
          '<section class="folha__significado" aria-labelledby="titulo-significado">' +
            '<h2 class="folha__secao-titulo" id="titulo-significado">' +
              '<img src="assets/ilustracoes/categorias/sabedoria.svg" alt="">Significado e contexto' +
            '</h2>' +
            paragrafos(p.significado) +
          '</section>' : '') +

        (J.paragrafos(p.reflexao).length ?
          '<section class="folha__reflexao" aria-labelledby="titulo-reflexao">' +
            '<div class="folha__reflexao-cabecalho">' +
              '<img class="ramo--espelhado" src="assets/ilustracoes/ramo-oliveira.svg" alt="">' +
              '<h2 class="folha__secao-titulo" id="titulo-reflexao">Reflexão</h2>' +
              '<img src="assets/ilustracoes/ramo-oliveira.svg" alt="">' +
            '</div>' +
            paragrafos(p.reflexao) +
          '</section>' : '') +

        '<footer class="folha__fim">' +
          '<img class="divisor" src="assets/ilustracoes/divisor.svg" alt="">' +
          '<a class="botao-voltar" href="' + linkCategoria + '#passagem-' + encodeURIComponent(p.id) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            'Voltar à categoria</a>' +
        '</footer>' +
      '</article>' +

      '<nav class="vizinhas" aria-label="Outras passagens desta categoria">' +
        vizinha(anterior, '‹ Passagem anterior', 'vizinha--anterior') +
        vizinha(proxima, 'Próxima passagem ›', 'vizinha--proxima') +
      '</nav>';

  });
})(window.JARDIM);
