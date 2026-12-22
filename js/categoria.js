/* ==========================================================
   JARDIM DA MADU — PÁGINA DE CATEGORIA
   Uma única página para as 16 categorias.
   O endereço diz qual mostrar:  categoria.html?id=paz
   ========================================================== */

(function (J) {
  var e = J.escapar;
  var area = document.getElementById('categoria');
  var id = new URLSearchParams(location.search).get('id');
  var todas = J.todasCategorias();
  var posicao = todas.findIndex(function (c) { return c.id === id; });

  if (posicao < 0) {
    area.innerHTML =
      '<div class="categoria__aviso">' +
        '<p>Esta categoria não foi encontrada.</p>' +
        '<a class="botao" href="jardim.html">Voltar ao jardim</a>' +
      '</div>';
    return;
  }

  var cat = todas[posicao];
  var cap = cat.capitulo;
  document.title = cat.titulo + ' · Jardim da Madu';

  // "Voltar ao jardim" leva ao ponto exato do jardim onde esta categoria está
  document.querySelectorAll('[data-voltar-jardim]').forEach(function (link) {
    link.href = 'jardim.html#categoria-' + cat.id;
  });

  function vizinha(c, rotulo, classe) {
    if (!c) return '<span></span>';
    return '<a class="vizinha ' + classe + '" href="' + J.linkCategoria(c.id) + '">' +
      '<span class="vizinha__rotulo">' + rotulo + '</span>' +
      '<span class="vizinha__titulo">' + e(c.titulo) + '</span></a>';
  }

  area.innerHTML =
    '<nav class="trilha" aria-label="Você está em">' +
      '<a href="jardim.html">Jardim</a><span aria-hidden="true">›</span>' +
      '<a href="jardim.html#capitulo-' + cap.id + '">Capítulo ' + cap.numero + ' · ' + e(cap.titulo) + '</a>' +
    '</nav>' +
    '<header class="categoria__abertura moldura">' +
      '<span class="categoria__moldura-ilustracao"><img src="' + J.ilustracao(cat.id) + '" alt=""></span>' +
      '<p class="capitulo__rotulo">Capítulo ' + cap.numero + ' · ' + e(cap.titulo) + '</p>' +
      '<h1 class="categoria__titulo">' + e(cat.titulo) + '</h1>' +
      '<p class="categoria__descricao">' + e(cat.descricao) + '</p>' +
      '<img class="divisor" src="assets/ilustracoes/divisor.svg" alt="">' +
      (cat.introducao ? '<p class="categoria__introducao">' + e(cat.introducao) + '</p>' : '') +
    '</header>' +
    '<section class="passagens" id="passagens" aria-label="Passagens"></section>' +
    '<nav class="vizinhas" aria-label="Outras categorias">' +
      vizinha(todas[posicao - 1], '‹ Anterior', 'vizinha--anterior') +
      vizinha(todas[posicao + 1], 'Próxima ›', 'vizinha--proxima') +
    '</nav>';

  // Trecho curto do versículo para a lista
  function trecho(texto) {
    var t = J.paragrafos(texto).join(' ');
    if (t.length <= 150) return t;
    return t.slice(0, 150).replace(/\s+\S*$/, '') + '…';
  }

  function numero(n) {
    return n < 10 ? '0' + n : String(n);
  }

  J.carregarPassagens(cat.id).then(function (passagens) {
    var secao = document.getElementById('passagens');

    if (!passagens.length) {
      secao.innerHTML =
        '<div class="passagens__vazio">' +
          '<img src="assets/ilustracoes/ramo-oliveira.svg" alt="">' +
          '<p>As passagens desta categoria serão plantadas aqui em breve.</p>' +
        '</div>';
      return;
    }

    var itens = '';
    passagens.forEach(function (p, i) {
      itens +=
        '<li class="leituras__linha" id="passagem-' + e(p.id) + '">' +
          '<a class="leitura-item" href="passagem.html?id=' + encodeURIComponent(p.id) + '" data-lembrar>' +
            '<span class="leitura-item__numero">' + numero(i + 1) + '</span>' +
            '<span class="leitura-item__corpo">' +
              '<span class="leitura-item__referencia">' + e(p.referencia) + '</span>' +
              '<span class="leitura-item__trecho">' + e(trecho(p.texto)) + '</span>' +
              '<span class="leitura-item__recente">Última leitura</span>' +
            '</span>' +
            '<span class="seta" aria-hidden="true">›</span>' +
          '</a>' +
        '</li>';
    });

    secao.innerHTML =
      (passagens.provisoria ? '<p class="aviso-exemplo">Demonstração · passagens provisórias, ainda sem conteúdo bíblico</p>' : '') +
      '<h2 class="leituras__titulo">' + (passagens.provisoria ? 'Passagens' :
        passagens.length + (passagens.length === 1 ? ' passagem' : ' passagens')) + '</h2>' +
      '<ol class="leituras">' + itens + '</ol>';

    // Ao voltar de uma passagem, para nela e a destaca
    var alvo = J.irParaAncora();
    if (alvo && alvo.classList.contains('leituras__linha')) alvo.classList.add('leituras__linha--recente');
  });
})(window.JARDIM);
