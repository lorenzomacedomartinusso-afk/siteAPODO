// "Ler mais" nas avaliações longas: mostra 5 linhas e abre o texto inteiro no toque.
// Mede o texto de verdade, então funciona em qualquer largura de tela. Sem JavaScript,
// o texto aparece completo.
(function () {
  var LINHAS = 5;      // quantas linhas ficam à mostra
  var MINIMO = 6.5;    // só encurta se o texto passar de 6 linhas (não esconde uma linha só)

  function prepara(texto) {
    var cartao = texto.parentNode, aberto = false, largura = 0;
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'pac-ler-mais';
    botao.hidden = true;
    texto.parentNode.insertBefore(botao, texto.nextSibling);
    texto.style.setProperty('--linhas', LINHAS);

    function mostra(longo) {
      texto.classList.toggle('is-curto', longo && !aberto);
      botao.hidden = !longo;
      botao.textContent = aberto ? 'Ler menos' : 'Ler mais';
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    }
    function mede(forca) {
      var l = texto.clientWidth;
      if (!l || (!forca && l === largura)) return; // escondido, ou a largura não mudou
      largura = l;
      texto.classList.remove('is-curto');
      mostra(texto.scrollHeight / parseFloat(getComputedStyle(texto).lineHeight) > MINIMO);
    }
    botao.addEventListener('click', function () { aberto = !aberto; mostra(true); });
    mede();
    if ('ResizeObserver' in window) new ResizeObserver(function () { mede(); }).observe(cartao);
    else window.addEventListener('resize', function () { mede(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { mede(true); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.pac-review-texto'), prepara);
})();
