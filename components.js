/* ==========================================
   COMPONENTS.JS – Shared Navbar & Footer
   Alphaville Odontologia – Site Institucional
   ========================================== */

(function () {
  'use strict';

  // ── Detect current page for active nav link ──
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const isSubDir = window.location.pathname.includes('/tratamentos/');
  const basePath = isSubDir ? '../' : '';

  function isActive(href) {
    const hrefFile = href.split('/').pop();
    if ((hrefFile === 'index.html' || hrefFile === '') && (currentPath === 'index.html' || currentPath === '' || currentPath === '/' || currentPath === 'home')) return true;
    return currentPath === hrefFile;
  }

  function isTratamentoActive() {
    return currentPath.includes('tratamento') || currentPath.includes('emergencia') ||
      currentPath.includes('clinico') || currentPath.includes('estetica') ||
      currentPath.includes('implante') || currentPath.includes('canal') ||
      currentPath.includes('clareamento') ||
      currentPath.includes('protese') || window.location.pathname.includes('/tratamentos/');
  }

  // ── Build Navbar ("ilha flutuante"; estilos em navbar.css) ──
  function buildNavbar() {
    const WA_URL = 'https://wa.me/5511978201000?text=Olá%2C%20gostaria%20de%20agendar%20um%20horário';
    // "Ligar" no site é só um chamariz: nunca disca, sempre abre o WhatsApp.
    // Botões comuns: mesma mensagem do botão verde da página. "24h" e "Emergência
    // agora?": mensagem de emergência.
    const WA_EMERGENCIA = 'https://wa.me/5511978201000?text=Ol%C3%A1!%20Preciso%20de%20atendimento%20odontol%C3%B3gico%20de%20emerg%C3%AAncia.';
    const flutuante = document.querySelector('a.whatsapp-float');
    const WA_LIGAR = flutuante && flutuante.href.includes('?text=') ? flutuante.href : 'https://wa.me/5511978201000?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20cl%C3%ADnica.';

    const ICON_CHEV = '<svg class="sn-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
    const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"/></svg>';
    const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.554 4.189 1.605 6.006L0 24l6.117-1.605a11.845 11.845 0 005.928 1.573h.006c6.635 0 12.032-5.396 12.035-12.03.001-3.213-1.252-6.234-3.528-8.51"/></svg>';

    const tratamentos = [
      { href: `${basePath}tratamentos/emergencia-24h.html`, label: 'Emergência 24h', text: 'Dor e urgências, a qualquer hora', live: true },
      { href: `${basePath}tratamentos/clinico-geral.html`, label: 'Clínico Geral', text: 'Prevenção, limpeza e diagnóstico' },
      { href: `${basePath}tratamentos/implantes-dentarios.html`, label: 'Implantes Dentários', text: 'Dentes fixos no lugar dos perdidos' },
      { href: `${basePath}tratamentos/odontologia-estetica.html`, label: 'Odontologia Estética', text: 'Lentes, facetas e design do sorriso' },
      { href: `${basePath}tratamentos/tratamento-de-canal.html`, label: 'Tratamento de Canal', text: 'Trata a infecção e preserva o dente' },
      { href: `${basePath}tratamentos/clareamento-dental.html`, label: 'Clareamento Dental', text: 'Dentes mais claros, com segurança' },
      { href: `${basePath}tratamentos/protese-dentaria.html`, label: 'Prótese Dentária', text: 'Fixas, removíveis e sobre implantes' },
    ];
    const visaoGeral = `${basePath}tratamentos.html`;

    const navLinks = [
      { href: `/`, label: 'Home' },
      { href: `${basePath}sobre-o-doutor.html`, label: 'Sobre o Doutor' },
      { label: 'Tratamentos', menu: true },
      { href: `${basePath}pacientes.html`, label: 'Pacientes' },
      { href: `${basePath}faq.html`, label: 'FAQ' },
      { href: `${basePath}contato.html`, label: 'Contato' },
    ];

    const cur = (href) => (isActive(href) ? ' is-active" aria-current="page' : '');
    const items = tratamentos.map(t =>
      `<li><a href="${t.href}" class="sn-item${cur(t.href)}">
        <span class="sn-item-title">${t.live ? '<span class="sn-live" aria-hidden="true"></span>' : ''}${t.label}</span>
        <span class="sn-item-text">${t.text}</span>
      </a></li>`).join('');

    const desktopLinks = navLinks.map(l => {
      if (l.menu) {
        return `<li class="sn-has-menu">
          <button type="button" class="sn-link${isTratamentoActive() ? ' is-active' : ''}" aria-expanded="false" aria-controls="sn-panel">${l.label}${ICON_CHEV}</button>
          <div class="sn-panel" id="sn-panel">
            <ul class="sn-grid">${items}</ul>
            <div class="sn-panel-foot">
              <a href="${visaoGeral}">Ver todos os tratamentos</a>
              <span>Emergência agora? <a href="${WA_EMERGENCIA}" target="_blank" rel="noopener">(11) 97820-1000</a></span>
            </div>
          </div>
        </li>`;
      }
      return `<li><a href="${l.href}" class="sn-link${cur(l.href)}">${l.label}</a></li>`;
    }).join('');

    const mobileLinks = navLinks.map((l, i) => {
      if (l.menu) {
        return `<li style="--i:${i}">
          <button type="button" class="sn-mlink${isTratamentoActive() ? ' is-active' : ''}" aria-expanded="false" aria-controls="sn-msub">${l.label}${ICON_CHEV}</button>
          <div class="sn-msub" id="sn-msub"><div>
            <ul>${items}</ul>
            <a class="sn-mall" href="${visaoGeral}">Ver todos os tratamentos</a>
          </div></div>
        </li>`;
      }
      return `<li style="--i:${i}"><a href="${l.href}" class="sn-mlink${cur(l.href)}">${l.label}</a></li>`;
    }).join('');

    // No topo da página o menu fixo (a cápsula) fica escondido; quem aparece é
    // o cabeçalho da própria página (logo + menu/botões), que rola junto.
    // A cápsula só desliza para dentro quando a pessoa sobe no meio da página.
    const mobileMQ = window.matchMedia('(max-width: 1023px)');

    const nav = document.createElement('nav');
    nav.className = 'sn is-hidden';
    nav.id = 'site-navbar';
    nav.setAttribute('aria-label', 'Menu principal');
    // .sn-main é a cápsula dos links e botões. No celular ela fica dentro da
    // ilha junto com o logo; no computador o logo fica separado, fixo à esquerda.
    nav.innerHTML = `
      <div class="sn-bar">
        <a href="/" class="sn-brand" aria-label="Alphaville Odontologia, página inicial">
          <span class="sn-mark" aria-hidden="true"></span><span class="sn-word" aria-hidden="true"></span>
        </a>
        <div class="sn-main">
          <div class="sn-nav">
            <span class="sn-pill" aria-hidden="true"></span>
            <ul class="sn-links">${desktopLinks}</ul>
          </div>
          <div class="sn-actions">
            <a href="${WA_LIGAR}" target="_blank" rel="noopener" class="sn-call" aria-label="Ligar pelo WhatsApp, atendimento 24h">${ICON_PHONE}<span class="sn-call-label">24h</span></a>
            <a href="${WA_URL}" target="_blank" rel="noopener" class="sn-cta" id="nav-cta-agendar">${ICON_WA}<span class="sn-cta-short">Agendar</span><span class="sn-cta-long">Agendar consulta</span></a>
            <button type="button" class="sn-burger" aria-expanded="false" aria-controls="sn-sheet" aria-label="Abrir menu"><span></span><span></span></button>
          </div>
        </div>
      </div>
      <div class="sn-scrim"></div>
      <div class="sn-sheet" id="sn-sheet">
        <ul class="sn-mlist">${mobileLinks}</ul>
        <div class="sn-mfoot">
          <a href="${WA_URL}" target="_blank" rel="noopener" class="sn-cta" id="nav-mobile-cta-agendar">${ICON_WA}Agendar</a>
          <a href="${WA_LIGAR}" target="_blank" rel="noopener" class="sn-call">${ICON_PHONE}<span class="sn-call-label">Ligar</span></a>
          <p class="sn-mnote"><span class="sn-live" aria-hidden="true"></span>Aberto 24 horas, todos os dias. Al. Rio Negro, 967, Alphaville.</p>
        </div>
      </div>
    `;
    document.body.prepend(nav);

    // ── Cabeçalho do topo da página (rola junto; não acompanha a tela) ──
    // Celular: três botões à direita (ligar, WhatsApp e menu).
    // Computador: a mesma cápsula do menu, sem o símbolo do logo.
    // A cápsula fixa (com o símbolo) só desliza para dentro ao subir pelo
    // conteúdo; no topo quem aparece é este cabeçalho. Nenhuma peça muda de forma.
    const pageTop = document.createElement('div');
    pageTop.className = 'sn-top';
    pageTop.innerHTML = `
      <div class="sn-top-m">
        <a href="${WA_LIGAR}" target="_blank" rel="noopener" class="sn-call" aria-label="Ligar pelo WhatsApp">${ICON_PHONE}</a>
        <a href="${WA_URL}" target="_blank" rel="noopener" class="sn-wa" id="nav-top-whatsapp" aria-label="Agendar pelo WhatsApp">${ICON_WA}</a>
        <button type="button" class="sn-burger" aria-expanded="false" aria-controls="sn-sheet" aria-label="Abrir menu"><span></span><span></span></button>
      </div>
      <div class="sn-top-d"></div>`;
    const topMain = nav.querySelector('.sn-main').cloneNode(true);
    topMain.querySelector('.sn-burger').remove();
    topMain.querySelector('#sn-panel').id = 'sn-panel-top';
    topMain.querySelector('[aria-controls="sn-panel"]').setAttribute('aria-controls', 'sn-panel-top');
    topMain.querySelector('#nav-cta-agendar').id = 'nav-top-cta-agendar';
    pageTop.querySelector('.sn-top-d').appendChild(topMain);
    nav.after(pageTop);

    // No computador o botão mostra "24h": mensagem de emergência. No celular é só
    // o telefone, sem texto: mensagem da página.
    const telaGrande = window.matchMedia('(min-width: 1024px)');
    const ajusta24h = () => document.querySelectorAll('.sn-actions .sn-call').forEach(a => { a.href = telaGrande.matches ? WA_EMERGENCIA : WA_LIGAR; });
    ajusta24h();
    if (telaGrande.addEventListener) telaGrande.addEventListener('change', ajusta24h);

    // Logo original (empilhado) no canto esquerdo, nas páginas que ainda não têm
    // o logo grande no topo. Celular: inicial, tratamentos e implantes já têm.
    // Computador: inicial e tratamentos já têm (implantes não).
    const needMobileLogo = !document.querySelector('[data-hero-logo], .hero-section .logo-wrap');
    const needDesktopLogo = !document.querySelector('#hero .logo-wrap, .hero-content-wrapper > img[src*="logo"]');
    if (needMobileLogo || needDesktopLogo) {
      const pageLogo = document.createElement('a');
      pageLogo.href = '/';
      pageLogo.className = 'sn-pagelogo' + (needMobileLogo ? ' for-mobile' : '') + (needDesktopLogo ? ' for-desktop' : '');
      pageLogo.innerHTML = `<img src="${basePath}assets/images/logo.png" alt="Alphaville Odontologia – Dr. Eduardo Martinusso" width="1000" height="1000" />`;
      nav.after(pageLogo);
    }

    // ── Painel de tratamentos e realce dos links (computador) ──
    // Vale para as duas cápsulas: a do topo da página e a que aparece ao subir.
    const canHover = window.matchMedia('(hover: hover)').matches;
    function wireMenu(root) {
      const item = root.querySelector('.sn-has-menu');
      const btn = item.querySelector('.sn-link');
      let closeTimer = null;
      let openedByHover = false;

      function open(byHover) {
        clearTimeout(closeTimer);
        openedByHover = !!byHover;
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
      function close() {
        clearTimeout(closeTimer);
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
      item.addEventListener('mouseenter', () => { if (canHover) open(true); });
      item.addEventListener('mouseleave', () => { if (canHover) closeTimer = setTimeout(close, 160); });
      btn.addEventListener('click', () => {
        if (item.classList.contains('is-open')) {
          if (openedByHover) { openedByHover = false; return; }
          close();
        } else {
          open(false);
        }
      });
      item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) close(); });
      document.addEventListener('click', (e) => { if (!item.contains(e.target)) close(); });

      // realce que desliza entre os links
      const navWrap = root.querySelector('.sn-nav');
      const pill = root.querySelector('.sn-pill');
      function movePill(el) {
        const x = el.getBoundingClientRect().left - navWrap.getBoundingClientRect().left;
        if (!pill.classList.contains('is-on')) {
          pill.style.transition = 'none';
          pill.style.width = el.offsetWidth + 'px';
          pill.style.transform = `translateX(${x}px)`;
          void pill.offsetWidth;
          pill.style.transition = '';
        }
        pill.style.width = el.offsetWidth + 'px';
        pill.style.transform = `translateX(${x}px)`;
        pill.classList.add('is-on');
      }
      navWrap.querySelectorAll('.sn-link').forEach(el => {
        el.addEventListener('mouseenter', () => movePill(el));
        el.addEventListener('focus', () => movePill(el));
      });
      navWrap.addEventListener('mouseleave', () => pill.classList.remove('is-on'));
      navWrap.addEventListener('focusout', (e) => { if (!navWrap.contains(e.relatedTarget)) pill.classList.remove('is-on'); });

      return { item, btn, close, isOpen: () => item.classList.contains('is-open') };
    }
    const menus = [wireMenu(nav), wireMenu(pageTop)];
    const closePanel = () => menus.forEach(m => m.close());
    const anyPanelOpen = () => menus.some(m => m.isOpen());

    // ── Folha de menu (celular) ──
    // Abre pelo botão de menu da cápsula ou pelo do cabeçalho do topo.
    const burgers = [nav.querySelector('.sn-burger'), pageTop.querySelector('.sn-top-m .sn-burger')];
    const scrim = nav.querySelector('.sn-scrim');
    const sheet = nav.querySelector('.sn-sheet');
    const subBtn = sheet.querySelector('.sn-mlink[aria-controls="sn-msub"]');
    const sub = sheet.querySelector('#sn-msub');
    let sheetOpener = burgers[0];

    function setBurgers(open) {
      burgers.forEach(b => {
        b.setAttribute('aria-expanded', String(open));
        b.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      });
    }
    function openSheet(opener) {
      sheetOpener = opener || burgers[0];
      nav.classList.add('is-menu-open');
      nav.classList.remove('is-hidden');
      setBurgers(true);
      document.body.classList.add('sn-lock');
      document.documentElement.style.overflow = 'hidden';
    }
    function closeSheet() {
      if (!nav.classList.contains('is-menu-open')) return;
      nav.classList.remove('is-menu-open');
      setBurgers(false);
      document.body.classList.remove('sn-lock');
      document.documentElement.style.overflow = '';
      onScroll(); // no topo da página, a cápsula volta a se esconder
    }
    burgers.forEach(b => b.addEventListener('click', () => (nav.classList.contains('is-menu-open') ? closeSheet() : openSheet(b))));
    scrim.addEventListener('click', closeSheet);
    sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', closeSheet));
    subBtn.addEventListener('click', () => {
      const open = !sub.classList.contains('is-open');
      sub.classList.toggle('is-open', open);
      subBtn.setAttribute('aria-expanded', String(open));
    });

    // ── Esc fecha o que estiver aberto ──
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      menus.forEach(m => { if (m.isOpen()) { m.close(); m.btn.focus(); } });
      if (nav.classList.contains('is-menu-open')) {
        const opener = sheetOpener;
        closeSheet();
        // se o menu foi aberto pelo cabeçalho do topo e a cápsula voltou a se
        // esconder, o foco volta para o botão do cabeçalho
        (nav.classList.contains('is-hidden') ? burgers[1] : opener).focus();
      }
    });

    // ── Quando a cápsula fixa aparece (celular e computador) ──
    // Nunca no topo da página: lá estão o logo e o menu da própria página.
    // Mais abaixo, ela desce deslizando quando a pessoa rola para cima e sobe
    // quando rola para baixo. Dentro da primeira tela ela não surge ao subir
    // (o cabeçalho da página já está logo ali); se já estava visível, fica até
    // perto do topo, onde dá lugar ao cabeçalho. Nenhuma peça muda de forma.
    const TOP_ZONE_MOBILE = 90;   // altura dos botões do topo no celular
    const TOP_ZONE_DESKTOP = 140; // altura do logo e da cápsula do topo no computador
    let lastY = window.scrollY;
    let ticking = false;
    function onScroll() {
      ticking = false;
      const y = Math.max(0, window.scrollY);
      nav.classList.toggle('is-scrolled', y > 8);

      if (nav.classList.contains('is-menu-open') || menus[0].isOpen() || nav.querySelector(':focus-visible')) {
        nav.classList.remove('is-hidden');
        lastY = y;
        return;
      }
      if (y < (mobileMQ.matches ? TOP_ZONE_MOBILE : TOP_ZONE_DESKTOP)) {
        nav.classList.add('is-hidden');
        lastY = y;
        return;
      }
      if (y > lastY + 6) {
        nav.classList.add('is-hidden');
        closePanel();
        lastY = y;
      } else if (y < lastY - 6) {
        const canAppear = !nav.classList.contains('is-hidden') || y > window.innerHeight;
        if (canAppear) nav.classList.remove('is-hidden');
        lastY = y;
      }
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    mobileMQ.addEventListener('change', () => { closeSheet(); onScroll(); });
    onScroll();
  }

  // ── Build Footer ──
  function buildFooter() {
    // Remove existing footer if any
    const existingFooter = document.querySelector('.section-footer-map');
    const existingFooterStandalone = document.querySelector('footer.footer');

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col footer-brand-col">
            <a href="/">
              <img src="${basePath}assets/images/logo.png" alt="Alphaville Odontologia" class="site-footer-logo" />
            </a>
            <p class="footer-desc">Atendimento odontológico de excelência 24 horas em Alphaville. Emergências, tratamentos estéticos e clínico geral com Dr. Eduardo Martinusso.</p>
            <div class="footer-social-icons">
              <a href="https://instagram.com/dr.eduardomartinusso" target="_blank" aria-label="Instagram" class="footer-social-link">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
              <a href="https://facebook.com/eduardomartinusso" target="_blank" aria-label="Facebook" class="footer-social-link">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Navegação</h4>
            <a href="/" class="footer-nav-link">Home</a>
            <a href="${basePath}sobre-o-doutor.html" class="footer-nav-link">Sobre o Doutor</a>
            <a href="${basePath}tratamentos.html" class="footer-nav-link">Tratamentos</a>
            <a href="${basePath}pacientes.html" class="footer-nav-link">Pacientes</a>
            <a href="${basePath}faq.html" class="footer-nav-link">FAQ</a>
            <a href="${basePath}contato.html" class="footer-nav-link">Contato</a>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Tratamentos</h4>
            <a href="${basePath}tratamentos/emergencia-24h.html" class="footer-nav-link">Emergência 24h</a>
            <a href="${basePath}tratamentos/implantes-dentarios.html" class="footer-nav-link">Implantes Dentários</a>
            <a href="${basePath}tratamentos/clareamento-dental.html" class="footer-nav-link">Clareamento Dental</a>
            <a href="${basePath}tratamentos/odontologia-estetica.html" class="footer-nav-link">Odontologia Estética</a>
            <a href="${basePath}tratamentos/protese-dentaria.html" class="footer-nav-link">Prótese Dentária</a>
          </div>
          <div class="footer-col">
            <h4 class="footer-col-title">Contato</h4>
            <p class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#F9BD7B" stroke-width="1.8" class="footer-contact-icon"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
              (11) 97820-1000
            </p>
            <p class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#F9BD7B" stroke-width="1.8" class="footer-contact-icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              contato@alphavilleodontologia.com.br
            </p>
            <p class="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="#F9BD7B" stroke-width="1.8" class="footer-contact-icon"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Al. Rio Negro, 967 – Sala 129<br>Alphaville, Barueri – SP
            </p>
            <div class="footer-hours">
              <span class="footer-hours-badge">
                <span class="footer-hours-dot"></span>
                Atendimento 24 horas
              </span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy">&copy; 2026 Alphaville Odontologia. Todos os direitos reservados.</p>
          <div class="footer-bottom-links">
            <a href="${basePath}termos.html" class="footer-bottom-link">Termos de Uso</a>
            <a href="${basePath}privacidade.html" class="footer-bottom-link">Política de Privacidade</a>
            <span class="footer-dev">Desenvolvido por Designs LM</span>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(footer);
  }

  // ── Inject Schema.org JSON-LD ──
  function injectSchema() {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Dentist",
      "name": "Alphaville Odontologia",
      "description": "Clínica odontológica com atendimento 24 horas em Alphaville, Barueri. Emergências, implantes, estética dental, clareamento e mais.",
      "url": "https://alphavilleodontologia.com.br",
      "telephone": "+5511978201000",
      "email": "contato@alphavilleodontologia.com.br",
      "image": "https://alphavilleodontologia.com.br/logo.png",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Alameda Rio Negro, 967 - Sala 129, Edifício Alpha Premium",
        "addressLocality": "Barueri",
        "addressRegion": "SP",
        "postalCode": "06454-000",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -23.5007,
        "longitude": -46.8489
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "50"
      },
      "founder": {
        "@type": "Person",
        "name": "Dr. Eduardo Martinusso",
        "jobTitle": "Cirurgião-Dentista",
        "description": "Especialista com mais de 29 anos de experiência em odontologia clínica e estética."
      },
      "sameAs": [
        "https://instagram.com/dr.eduardomartinusso",
        "https://facebook.com/eduardomartinusso"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  // ── Scroll to Top Button ──
  function buildScrollTop() {
    const btn = document.createElement('button');
    btn.className = 'scroll-top-btn';
    btn.id = 'scroll-top-btn';
    btn.setAttribute('aria-label', 'Voltar ao topo');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="18 15 12 9 6 15"/></svg>`;
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Initialize ──
  document.addEventListener('DOMContentLoaded', () => {
    buildNavbar();
    buildFooter();
    injectSchema();
    buildScrollTop();
  });
})();
