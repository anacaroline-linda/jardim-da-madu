/* ==========================================================
   JARDIM DA MADU — ANIMAÇÕES
   - Revela os elementos com suavidade quando entram na tela.
   - Na abertura, faz a travessia pelo portão ao clicar em ENTRAR.
   - No jardim, recebe a visitante que chegou pelo portão.

   Cuidados:
   - Quem pediu "reduzir movimento" vê tudo pronto e parado.
   - Sem este arquivo, o site continua funcionando normalmente:
     nada fica escondido se o JavaScript não rodar.
   - Este arquivo é carregado no <head>, para marcar a página
     antes de ela aparecer na tela (evita "piscar").
   ========================================================== */

(function () {
  'use strict';

  var raiz = document.documentElement;
  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var suporta = 'IntersectionObserver' in window && window.CSS && CSS.supports && CSS.supports('translate', '0 0');
  if (reduzir || !suporta) return;

  raiz.classList.add('anima');
  var inicio = Date.now();

  // Voltando pelo botão "voltar" ou para um ponto da página: mostra tudo de imediato
  var direto = !!location.hash;
  try {
    var nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'back_forward') direto = true;
  } catch (erro) { /* navegador antigo: segue normalmente */ }

  // Chegou ao jardim atravessando o portão?
  var chegouPeloPortal = false;
  try {
    if (sessionStorage.getItem('jardim-portal')) {
      sessionStorage.removeItem('jardim-portal');
      chegouPeloPortal = true;
      direto = false;
      raiz.classList.add('chegada-portal');
    }
  } catch (erro) { /* sem sessionStorage: sem efeito de chegada */ }
  var folga = chegouPeloPortal ? 700 : 0; // espera a luz se dissolver


  /* ---------- O que anima em cada página ----------
     seletor, tipo de animação, atraso mínimo (ms, contado desde
     que a página abriu) e duração opcional. Elementos que só
     aparecem mais abaixo animam quando chegam à tela. */
  var REGRAS = [
    // Abertura
    ['.abertura .canto', 'florescer', 0],
    ['.abertura__titulo', 'subir', 200, '1.1s'],
    ['.abertura__titulo-linha .ramo', 'ramo', 520],
    ['.abertura__cabecalho .divisor', 'crescer', 750],
    ['.abertura__mensagem', 'subir', 900],
    ['.cena .cena__relva', 'surgir', 1000, '1.2s'],
    ['.cena .portao', 'subir', 1080, '1.2s'],
    ['.cena__ovelha--preta', 'chegar', 1450],
    ['.cena__ovelha--branca', 'chegar', 1650],
    ['.portao__placa', 'placa', 1750],
    ['.assinatura', 'surgir', 1950, '1.4s'],

    // Topo das páginas internas
    ['.topo__marca img', 'ramo', 150],
    ['.topo__marca span', 'surgir', 0],

    // Jardim: boas-vindas
    ['.boas-vindas .canto', 'florescer', folga],
    ['.boas-vindas__ovelha', 'chegar', folga + 250],
    ['.epigrafe', 'subir', folga + 450],
    ['.sumario__titulo', 'surgir', folga + 650],
    ['.sumario__lista > li', 'subir', folga + 750],

    // Jardim: capítulos (aparecem conforme a rolagem)
    ['.capitulo__divisor', 'crescer', 0],
    ['.medalhao', 'florescer', 0],
    ['.capitulo__rotulo', 'subir', 0],
    ['.capitulo__titulo', 'subir', 0],
    ['.capitulo__descricao', 'subir', 0],
    ['.acolhida__ovelha', 'chegar', 0],
    ['.indice > li', 'subir', 0],
    ['.arcos > li', 'subir', 0],
    ['.flores > li', 'subir', 0],
    ['.momentos > li', 'subir', 0],

    // Categoria
    ['.categoria__moldura-ilustracao', 'florescer', 0],
    ['.categoria__titulo', 'subir', 120],
    ['.categoria__descricao', 'subir', 220],
    ['.categoria__abertura .divisor', 'crescer', 320],
    ['.categoria__introducao', 'subir', 420],
    ['.leituras__linha', 'subir', 500],

    // Leitura: a referência aparece primeiro, depois o texto,
    // depois o significado e a reflexão
    ['.folha .canto', 'florescer', 0],
    ['.folha__referencia', 'referencia', 80],
    ['.folha__traducao', 'surgir', 380],
    ['.folha__ilustracao', 'florescer', 380],
    ['.folha__rotulo', 'surgir', 450],
    ['.folha__divisor', 'crescer', 600],
    ['.folha__texto', 'texto', 800],
    ['.folha__secao-titulo img', 'florescer', 1700],
    ['.folha__significado .folha__secao-titulo', 'subir', 1700],
    ['.folha__significado > p', 'subir', 1850],
    ['.folha__reflexao-cabecalho img', 'ramo', 2300],
    ['.folha__reflexao-cabecalho .folha__secao-titulo', 'subir', 2300],
    ['.folha__reflexao > p', 'subir', 2450],
    ['.folha__fim', 'surgir', 2700],

    // Rodapés e navegação
    ['.vizinhas', 'surgir', 300],
    ['.rodape__cena', 'surgir', 0]
  ];

  var pendentes = [];

  function revelar(el, posicaoNoLote) {
    if (el.classList.contains('visivel') || el.classList.contains('sem-animacao')) return;
    observador.unobserve(el);
    var i = pendentes.indexOf(el);
    if (i >= 0) pendentes.splice(i, 1);
    if (direto && Date.now() - inicio < 900) {
      el.classList.add('sem-animacao');
      return;
    }
    // Itens que entram juntos aparecem um pouquinho depois do outro
    var escalonado = Math.min(posicaoNoLote, 8) * 70;
    var minimo = Number(el.dataset.atrasoMinimo || 0) - (Date.now() - inicio);
    el.style.setProperty('--atraso', Math.max(escalonado, minimo) + 'ms');
    el.classList.add('visivel');
  }

  var observador = new IntersectionObserver(function (entradas) {
    var lote = 0;
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) revelar(entrada.target, lote++);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

  // Segunda garantia: ao rolar, confere quem já está na tela.
  // Assim nenhum conteúdo fica escondido, mesmo em navegadores
  // que avisam a entrada na tela com atraso.
  function conferirNaTela() {
    var altura = window.innerHeight;
    var lote = 0;
    pendentes.slice().forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return; // elemento oculto pelo próprio design
      if (r.top < altura * 0.97 && r.bottom > 0) revelar(el, lote++);
    });
  }
  var conferencia = 0;
  window.addEventListener('scroll', function () {
    clearTimeout(conferencia);
    conferencia = setTimeout(conferirNaTela, 120);
  }, { passive: true });
  window.addEventListener('resize', function () {
    clearTimeout(conferencia);
    conferencia = setTimeout(conferirNaTela, 120);
  });

  function preparar() {
    REGRAS.forEach(function (r) {
      document.querySelectorAll(r[0]).forEach(function (el) {
        if (el.dataset.anim) return;
        el.dataset.anim = r[1];
        el.dataset.atrasoMinimo = r[2];
        if (r[3]) el.style.setProperty('--duracao', r[3]);
        el.classList.add('revelar');
        pendentes.push(el);
        observador.observe(el);
      });
    });
  }

  // As páginas montam o conteúdo com JavaScript (às vezes depois de
  // carregar os dados), por isso observamos quando algo novo aparece.
  var agendado = false;
  function agendar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () { agendado = false; preparar(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    preparar();
    new MutationObserver(agendar).observe(document.body, { childList: true, subtree: true });
    prepararPortal();
  });


  /* ---------- Travessia pelo portão (abertura) ---------- */
  function prepararPortal() {
    var portao = document.querySelector('.abertura .portao');
    if (!portao) return;

    // Já deixa a página do jardim pronta, para a chegada ser rápida
    var pre = document.createElement('link');
    pre.rel = 'prefetch';
    pre.href = portao.getAttribute('href');
    document.head.appendChild(pre);

    var atravessando = false;

    portao.addEventListener('click', function (evento) {
      // Teclas de atalho (abrir em nova aba etc.) funcionam como antes
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.button > 0) return;
      evento.preventDefault();
      var destino = portao.href;
      if (atravessando) { location.href = destino; return; } // segundo clique: pula a animação
      atravessando = true;

      var imagem = portao.querySelector('.portao__imagem');
      var cena = document.querySelector('.cena');
      var ri = imagem.getBoundingClientRect();
      var rc = cena.getBoundingClientRect();

      // Centro da passagem do portão (um pouco abaixo do meio do arco)
      var px = ri.left + ri.width * 0.5;
      var py = ri.top + ri.height * 0.58;
      raiz.style.setProperty('--portal-px', px + 'px');
      raiz.style.setProperty('--portal-py', py + 'px');
      cena.style.setProperty('--portal-ox', (px - rc.left) + 'px');
      cena.style.setProperty('--portal-oy', (py - rc.top) + 'px');

      // Camadas: a luz atrás do portão e as duas folhas que se abrem
      var pos = 'left:' + imagem.offsetLeft + 'px;top:' + imagem.offsetTop + 'px;width:' + imagem.offsetWidth + 'px;height:' + imagem.offsetHeight + 'px;';
      var src = imagem.getAttribute('src');
      var camadas = [
        '<span class="portal__camada portal__luz" style="' + pos + '"></span>',
        '<span class="portal__camada portal__folha portal__folha--esq" style="' + pos + '"><img src="' + src + '" alt=""></span>',
        '<span class="portal__camada portal__folha portal__folha--dir" style="' + pos + '"><img src="' + src + '" alt=""></span>'
      ].join('');
      imagem.insertAdjacentHTML('afterend', camadas);
      document.body.insertAdjacentHTML('beforeend', '<div class="portal-raios" aria-hidden="true"></div><div class="portal-veu" aria-hidden="true"></div>');

      raiz.classList.add('atravessando');
      try { sessionStorage.setItem('jardim-portal', '1'); } catch (erro) { /* segue sem o efeito de chegada */ }
      setTimeout(function () { location.href = destino; }, 2350);
    });

    // Se a visitante voltar para a abertura pelo botão "voltar",
    // a página reaparece inteira, sem os restos da travessia
    window.addEventListener('pageshow', function (evento) {
      if (!evento.persisted) return;
      atravessando = false;
      raiz.classList.remove('atravessando');
      document.querySelectorAll('.portal__camada, .portal-raios, .portal-veu').forEach(function (el) { el.remove(); });
    });
  }
})();
