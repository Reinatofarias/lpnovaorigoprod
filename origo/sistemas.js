/* Página /sistemas: conta do improviso e escolha das áreas.
   Sem JavaScript a página segue inteira, com os valores de exemplo. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reais = function (n) { return 'R$\u00a0' + Math.round(n).toLocaleString('pt-BR'); };
  var PRECO = 4000;

  var horas = $('c-horas'), valor = $('c-valor');
  function conta() {
    var h = +horas.value, v = +valor.value, semana = h * v, meses = Math.max(1, Math.round(PRECO / (semana * 52 / 12)));
    $('o-horas').textContent = h + (h === 1 ? ' hora' : ' horas');
    $('o-valor').textContent = reais(v);
    $('o-ano').textContent = reais(semana * 52);
    $('o-frase').textContent = 'O sistema custa ' + reais(PRECO) + ', uma vez.' + (meses > 12 ? '' : ' É o que esse tempo custa em cerca de ' + meses + (meses === 1 ? ' mês.' : ' meses.'));
  }
  if (horas && valor) {
    horas.addEventListener('input', conta);
    valor.addEventListener('input', conta);
    conta();
  }

  var MAX = 3, caixas = Array.prototype.slice.call(document.querySelectorAll('.area input')), cta = $('cta-oferta'), aviso = $('escolha');
  function lista(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; }
  function escolher() {
    var nomes = caixas.filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
    caixas.forEach(function (c) { c.disabled = !c.checked && nomes.length >= MAX; });
    var falta = MAX - nomes.length;
    aviso.textContent = !nomes.length ? 'Marque as áreas acima ou decida com a gente na conversa.'
      : 'Você escolheu: ' + lista(nomes) + '.' + (falta ? ' Dá para marcar mais ' + falta + '.' : '');
    var msg = cta.getAttribute('data-msg') + (nomes.length ? '. Áreas: ' + lista(nomes) : '') + ' (site, sistemas oferta)';
    cta.href = 'https://wa.me/5581985647633?text=' + encodeURIComponent(msg);
  }
  if (cta && caixas.length) {
    caixas.forEach(function (c) { c.addEventListener('change', escolher); });
    escolher();
  }

  // barra do celular: some na abertura e enquanto a oferta está na tela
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
