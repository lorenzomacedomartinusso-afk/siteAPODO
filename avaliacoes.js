// Avaliações do Google nas páginas de tratamento: setas do carrossel e "há X" atualizado.
(function () {
  var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('[data-hc]'), function (c) {
    var t = c.querySelector('.home-car-trilho'), a = c.querySelector('.home-car-ant'), p = c.querySelector('.home-car-prox');
    if (!t || !a || !p) return;
    function passo() {
      var it = t.children[0];
      return it ? it.getBoundingClientRect().width + (parseFloat(getComputedStyle(t).columnGap) || 0) : t.clientWidth;
    }
    function estado() {
      a.disabled = t.scrollLeft <= 8;
      p.disabled = t.scrollLeft >= t.scrollWidth - t.clientWidth - 8;
    }
    function anda(n) { t.scrollBy({ left: n * passo(), behavior: calmo ? 'auto' : 'smooth' }); }
    a.addEventListener('click', function () { anda(-1); });
    p.addEventListener('click', function () { anda(1); });
    t.addEventListener('scroll', estado, { passive: true });
    window.addEventListener('resize', estado);
    estado();
  });
  function rel(iso) {
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var d = Math.round((hoje - new Date(iso + 'T00:00:00')) / 864e5);
    if (d < 1) return 'hoje';
    if (d < 7) return d === 1 ? 'há 1 dia' : 'há ' + d + ' dias';
    if (d < 30) { var s = Math.floor(d / 7); return s === 1 ? 'há 1 semana' : 'há ' + s + ' semanas'; }
    if (d < 365) { var m = Math.max(1, Math.floor(d / 30.44)); return m === 1 ? 'há 1 mês' : 'há ' + m + ' meses'; }
    var a = Math.floor(d / 365); return a === 1 ? 'há 1 ano' : 'há ' + a + ' anos';
  }
  Array.prototype.forEach.call(document.querySelectorAll('time.pac-review-data[datetime]'), function (t) {
    t.textContent = (t.getAttribute('data-editado') ? 'Editado ' : '') + rel(t.getAttribute('datetime'));
  });
})();
