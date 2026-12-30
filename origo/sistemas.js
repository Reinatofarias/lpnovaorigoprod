/* Página /sistemas: comparação caderno x sistema, conta do improviso e escolha do plano.
   Sem JavaScript a página segue inteira, com os valores de exemplo. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reais = function (n) { return 'R$\u00a0' + Math.round(n).toLocaleString('pt-BR'); };
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PISO = 4000;

  // caderno x sistema
  var cmp = $('cmp'), r = $('cmp-r');
  if (cmp && r) {
    var tocou = false;
    var por = function (v) { cmp.style.setProperty('--p', v + '%'); };
    r.addEventListener('input', function () { tocou = true; por(r.value); });
    por(r.value);
    if (!reduzir) {
      // abre com o caderno inteiro e revela o sistema
      var t0 = null, de = 0, ate = +r.value;
      por(de);
      setTimeout(function () {
        requestAnimationFrame(function passo(t) {
          if (tocou) return;
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - p, 4);
          por(de + (ate - de) * e);
          if (p < 1) requestAnimationFrame(passo);
        });
      }, 700);
    }
  }

  // conta do improviso
  var horas = $('c-horas'), valor = $('c-valor');
  function conta() {
    var h = +horas.value, v = +valor.value, ano = h * v * 52, meses = Math.max(1, Math.round(PISO / (ano / 12)));
    $('o-horas').textContent = h + (h === 1 ? ' hora' : ' horas');
    $('o-valor').textContent = reais(v);
    $('o-ano').textContent = reais(ano);
    $('o-frase').textContent = 'Um sistema próprio começa em ' + reais(PISO) + (meses > 12 ? '.' : ', o que esse tempo custa em cerca de ' + meses + (meses === 1 ? ' mês.' : ' meses.'));
  }
  if (horas && valor) {
    horas.addEventListener('input', conta);
    valor.addEventListener('input', conta);
    conta();
  }

  // áreas marcadas indicam o plano e vão na mensagem do WhatsApp
  var caixas = Array.prototype.slice.call(document.querySelectorAll('.area input'));
  var planos = Array.prototype.slice.call(document.querySelectorAll('.plano'));
  function lista(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }
  function escolher() {
    var nomes = caixas.filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
    var n = nomes.length, i = n === 0 ? 1 : n <= 2 ? 0 : n <= 4 ? 1 : 2;
    planos.forEach(function (p, k) {
      p.classList.toggle('on', k === i);
      var a = p.querySelector('a');
      a.href = 'https://wa.me/5581985647633?text=' + encodeURIComponent(a.getAttribute('data-msg') + (n ? '. Áreas: ' + lista(nomes) : '') + ' (site, sistemas oferta)');
    });
    $('escolha').textContent = !n ? 'Comece marcando o que mais dá trabalho hoje.'
      : (n === 1 ? '1 área marcada' : n + ' áreas marcadas') + '. O plano ' + planos[i].getAttribute('data-plano') + ' atende.';
  }
  if (caixas.length && planos.length) {
    caixas.forEach(function (c) { c.addEventListener('change', escolher); });
    escolher();
  }

  // barra do celular: some na abertura, na oferta e no fim
  var barra = $('barra'), vistos = {};
  if (barra && 'IntersectionObserver' in window) {
    barra.classList.add('fora');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vistos[e.target.id] = e.isIntersecting; });
      barra.classList.toggle('fora', !!(vistos.inicio || vistos.oferta || vistos.final));
    });
    ['inicio', 'oferta', 'final'].forEach(function (id) { var el = $(id); if (el) io.observe(el); });
  }
})();
