/* ==========================================================
   JARDIM DA MADU — FUNÇÕES COMUNS
   Pequenas ajudas usadas por várias páginas.
   ========================================================== */

window.JARDIM = window.JARDIM || {};

(function (J) {
  // Caminho até a raiz do site (páginas em subpastas definem '../')
  J.raiz = J.raiz || '';

  // Protege textos antes de colocá-los na página
  J.escapar = function (texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  J.ilustracao = function (idCategoria) {
    return J.raiz + 'assets/ilustracoes/categorias/' + idCategoria + '.svg';
  };

  J.linkCategoria = function (idCategoria) {
    return 'categoria.html?id=' + encodeURIComponent(idCategoria);
  };

  // Lista única com todas as categorias, cada uma sabendo seu capítulo
  J.todasCategorias = function () {
    var lista = [];
    (J.capitulos || []).forEach(function (cap) {
      cap.categorias.forEach(function (cat) {
        lista.push(Object.assign({}, cat, { capitulo: cap }));
      });
    });
    return lista;
  };

  // Descobre a categoria pelo começo do id da passagem (ex.: "paz-07" → "paz")
  J.categoriaDaPassagem = function (idPassagem) {
    var achada = null;
    J.todasCategorias().forEach(function (cat) {
      if (String(idPassagem).indexOf(cat.id + '-') === 0 && (!achada || cat.id.length > achada.id.length)) achada = cat;
    });
    return achada;
  };

  // ---------- Passagens ----------
  // Cada arquivo de js/dados/passagens/ chama registrarPassagens(...)
  J.passagens = J.passagens || {};
  J.arquivosComProblema = {};

  J.registrarPassagens = function (idCategoria, lista) {
    J.passagens[idCategoria] = lista || [];
  };

  J.carregarScript = function (caminho) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = J.raiz + caminho;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  };

  // Carrega só as passagens da categoria pedida.
  // Enquanto a categoria não tiver passagens reais, usa a demonstração
  // provisória (js/dados/exemplo.js). A lista devolvida informa isso em
  // lista.provisoria = true. Com { semExemplo: true }, devolve só as reais.
  J.carregarPassagens = function (idCategoria, opcoes) {
    var semExemplo = opcoes && opcoes.semExemplo;
    var reais = J.passagens[idCategoria]
      ? Promise.resolve(J.passagens[idCategoria])
      : J.carregarScript('js/dados/passagens/' + idCategoria + '.js').then(function (carregou) {
          // Arquivo ausente ou com erro de digitação: anota para a página de conferência
          if (!carregou || !J.passagens[idCategoria]) J.arquivosComProblema[idCategoria] = carregou ? 'erro de digitação' : 'arquivo não encontrado';
          return J.passagens[idCategoria] || [];
        });

    return reais.then(function (lista) {
      if (lista.length || semExemplo) return lista;
      return J.carregarScript('js/dados/exemplo.js').then(function () {
        var exemplo = J.passagensDeExemplo ? J.passagensDeExemplo(idCategoria) : [];
        exemplo.provisoria = true;
        return exemplo;
      });
    });
  };

  // Aceita um texto único ou uma lista de parágrafos
  J.paragrafos = function (valor) {
    if (!valor) return [];
    var lista = Array.isArray(valor) ? valor : String(valor).split(/\n\s*\n/);
    return lista.map(function (p) { return String(p).trim(); }).filter(Boolean);
  };

  // Tradução usada em todo o site (cada passagem pode indicar outra no campo traducao)
  J.traducaoPadrao = 'NVI';

  J.traducoes = {
    NVI: 'Nova Versão Internacional',
    NAA: 'Nova Almeida Atualizada',
    ARA: 'Almeida Revista e Atualizada',
    ARC: 'Almeida Revista e Corrigida',
    ACF: 'Almeida Corrigida Fiel',
    NVT: 'Nova Versão Transformadora',
    NTLH: 'Nova Tradução na Linguagem de Hoje',
  };

  // As listas são montadas pelo JavaScript depois que a página abre; por isso
  // o próprio site cuida da rolagem ao voltar, em vez do navegador.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  // Ao clicar num link marcado com data-lembrar, anota no endereço da página
  // atual onde a visitante estava. Assim o "voltar" do navegador (ou o gesto
  // de voltar do celular) também retorna ao mesmo ponto da lista.
  document.addEventListener('click', function (evento) {
    var link = evento.target.closest && evento.target.closest('a[data-lembrar]');
    if (!link || !history.replaceState) return;
    var ancora = link.closest('[id]');
    if (ancora) history.replaceState(null, '', location.pathname + location.search + '#' + ancora.id);
  });

  // Depois de montar a página, volta ao ponto indicado no endereço (#...)
  J.irParaAncora = function () {
    if (!location.hash) return null;
    var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!alvo) return null;
    // Rolagem imediata (sem deslizar) e repetida quando as imagens terminam
    // de carregar, para compensar qualquer mudança de altura da página.
    var posicionar = function () { alvo.scrollIntoView({ block: 'center', behavior: 'instant' }); };
    posicionar();
    if (document.readyState !== 'complete') window.addEventListener('load', posicionar, { once: true });
    return alvo;
  };
})(window.JARDIM);
