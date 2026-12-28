(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, burger = $('.burger'), nav = $('#nav');
  function menu(o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#"]'); if (!a) { if (!e.target.closest('.hd')) menu(false); return; } menu(false);
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.pathname !== location.pathname) return;
    var t = document.getElementById(a.hash.slice(1)); if (!t) return; e.preventDefault(); history.pushState(null, '', a.hash);
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    if (a.dataset.topic && $('#kf')) $('#kf').elements.thema.value = a.dataset.topic;
    if (a.dataset.carry !== undefined) carry();
  });

  // sub menus close with Escape
  addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.hd .has').forEach(function (x) { if (x.matches(':hover,:focus-within')) { x.classList.add('shut'); if (x.contains(document.activeElement)) $('a', x).focus(); } }); });
  $$('.hd .has').forEach(function (x) { ['mouseleave', 'focusout'].forEach(function (n) { x.addEventListener(n, function (e) { if (n === 'mouseleave' || !x.contains(e.relatedTarget)) x.classList.remove('shut'); }); }); });

  // the 3D block starts after the page is usable; until then the flat bar shows the same shares
  var stage = $('#stage'); if (stage) { var go3d = function () { var s = document.createElement('script'); s.type = 'module'; s.src = stage.dataset.src; document.body.appendChild(s); }, idle = function () { window.requestIdleCallback ? requestIdleCallback(go3d, { timeout: 1500 }) : setTimeout(go3d, 300); }; if (document.readyState === 'complete') idle(); else addEventListener('load', idle); }

  // ---- calculator
  var tool = $('#tool'), VALUES = [200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000], last = null;
  function eur(n) { return Math.round(n).toLocaleString('de-DE') + ' €'; }
  function big(k) { return k < 1000 ? (k * 1000).toLocaleString('de-DE') + ' €' : (k / 1000).toLocaleString('de-DE') + ' Mio. €'; }
  function message(st, k) {
    if (st === 'ledig') return k === 0 ? ['Ihre Eltern erben alles.', 'Ein Partner ohne Trauschein bekommt nach dem Gesetz nichts.'] : k === 1 ? ['Ihr Kind erbt allein.', 'Ein Partner ohne Trauschein bekommt nach dem Gesetz nichts.'] : ['Ihre Kinder erben gemeinsam.', 'Über Haus, Depot und Konten können sie nur zusammen verfügen, bis alles aufgeteilt ist.'];
    if (k === 0) return ['Ihre Eltern erben mit.', 'Ihr Ehepartner bekommt nicht alles und muss sich mit Ihren Eltern einigen.'];
    return ['Ihr Ehepartner erbt nicht allein.', (k === 1 ? 'Er bildet mit Ihrem Kind' : 'Er bildet mit den Kindern') + ' eine Erbengemeinschaft. Über das Haus können alle nur zusammen verfügen.'];
  }
  function calc() {
    var st = tool.elements.stand.value, k = +tool.elements.kinder.value, v = VALUES[+tool.elements.wert.value] * 1000, h = window.Estate.shares(st, k), total = 0;
    $('#wert-out').textContent = big(v / 1000); tool.elements.wert.setAttribute('aria-valuetext', big(v / 1000)); $('#kinder-out').textContent = k;
    $('[data-step="-1"]').disabled = k === 0; $('[data-step="1"]').disabled = k === 5;
    var rows = h.map(function (x) { var q = x.q[0] / x.q[1], w = v * q, t = window.Estate.tax(w, x.free); total += t;
      return '<tr><th scope="row">' + x.who + '</th><td data-l="Erbteil"><b>' + x.q.join('/') + '</b></td><td data-l="Wert">' + eur(w) + '</td><td data-l="Erbschaftsteuer">' + (t ? eur(t) : 'keine') + '</td><td data-l="Pflichtteil">' + eur(v * x.min[0] / x.min[1]) + '</td></tr>'; }).join('');
    $('#rows').innerHTML = rows; var m = message(st, k); $('#msg').innerHTML = '<b>' + m[0] + '</b> ' + m[1];
    $('#sum').textContent = total ? 'Zusammen etwa ' + eur(total) + ' Erbschaftsteuer.' : 'Die Freibeträge reichen hier aus.';
    $('#labs').innerHTML = Array.apply(null, Array(7)).map(function (_, i) { var x = h[i]; return '<li>' + (x ? '<b>' + x.q.join('/') + '</b><span>' + x.who + '</span>' : '') + '</li>'; }).join('');
    $('#slab').innerHTML = h.map(function (x) { return '<i style="flex:' + x.q[0] / x.q[1] + '"><b>' + x.q.join('/') + '</b></i>'; }).join('');
    window.EST = { shares: h.map(function (x) { return x.q[0] / x.q[1]; }) }; dispatchEvent(new CustomEvent('estate', { detail: window.EST }));
    last = 'Familienstand: ' + { zugewinn: 'verheiratet', trennung: 'verheiratet mit Gütertrennung', ledig: 'nicht verheiratet' }[st] + '\nKinder: ' + k + '\nVermögen: etwa ' + big(v / 1000);
  }
  function carry() { var f = $('#kf'); if (!f || !last) return; var t = f.elements.nachricht; if (!t.value.trim() || t.dataset.auto === t.value) { t.value = last; t.dataset.auto = last; } f.elements.thema.value = 'Testament und Erbvertrag'; }
  if (tool) {
    tool.addEventListener('input', calc); tool.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-step]').forEach(function (b) { b.addEventListener('click', function () { var i = tool.elements.kinder; i.value = Math.max(0, Math.min(5, +i.value + +b.dataset.step)); calc(); }); });
    calc();
  }

  // ---- gift in one step or two (page Schenkung)
  var gc = $('#gcalc'); if (gc) {
    var gift2 = function () {
      var free = +gc.elements.rel.value, v = +gc.elements.gw.value * 1000, one = window.Estate.tax(v, free), half = window.Estate.tax(v / 2, free);
      $('#gw-out').textContent = big(v / 1000); gc.elements.gw.setAttribute('aria-valuetext', big(v / 1000)); $('#gfb').textContent = eur(free); $('#g1').textContent = one ? eur(one) : 'Keine'; $('#g2').textContent = half ? eur(half * 2) : 'Keine';
      var f = Math.min(1, free / v), h = Math.min(1, free / (v / 2)); [['g1', f], ['g2', h], ['g3', h]].forEach(function (x) { $('#' + x[0] + 'f').style.flexGrow = x[1]; $('#' + x[0] + 't').style.flexGrow = 1 - x[1]; });
    }; gc.elements.gw.setAttribute('name', 'gw'); gc.addEventListener('input', gift2); gc.addEventListener('submit', function (e) { e.preventDefault(); }); gift2();
  }

  // ---- two sides (page Pflichtteil)
  var tabs = $$('[role=tab]'); function pick(i, foc) { tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = k !== i; }); if (foc) tabs[i].focus(); if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pick((i + 1) % tabs.length, true); } }); });

  // ---- three sentences (page Testament): held on desktop, one after another by scroll; tap everywhere
  var ps = $('.p-sent'), ls = $$('.lines>li'), at = -1;
  function line(n) { if (n === at) return; at = n; ls.forEach(function (x, i) { x.classList.toggle('on', i === n); $('button', x).setAttribute('aria-expanded', i === n); }); }
  function psHeld() { return !reduce && innerWidth > 980 && innerHeight > 620; }
  if (ps) {
    line(0); ls.forEach(function (x, i) { $('button', x).addEventListener('click', function () { if (psHeld()) scrollTo(0, ps.getBoundingClientRect().top + scrollY - 72 + (ps.offsetHeight - innerHeight + 72) * (i + .5) / ls.length); line(!psHeld() && at === i ? -1 : i); }); });
    addEventListener('scroll', function () { if (!psHeld()) return; var r = ps.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) line(Math.max(0, Math.min(ls.length - 1, Math.floor((72 - r.top) / (r.height - innerHeight + 72) * ls.length)))); }, { passive: true });
  }

  // ---- enquiry form
  var kf = $('#kf'); if (kf) kf.addEventListener('submit', function (e) {
    e.preventDefault(); var el = kf.elements, miss = [], first = null, err = $('.err', kf);
    function need(ok, n, x) { x.setAttribute('aria-invalid', !ok); if (ok) x.removeAttribute('aria-describedby'); else x.setAttribute('aria-describedby', 'kf-err'); if (!ok) { miss.push(n); first = first || x; } }
    need(el.name.value.trim(), 'Name', el.name); need(el.telefon.value.replace(/\D/g, '').length > 5, 'Telefonnummer', el.telefon); need(el.consent.checked, 'Einwilligung', el.consent);
    err.hidden = !miss.length; err.textContent = miss.length ? 'Bitte ergänzen Sie: ' + miss.join(', ') + '.' : ''; if (first) first.focus(); else if (!el.website.value) location.href = kf.getAttribute('action');
  });

  // ---- "gift-melt": ten years of a gift, driven by scroll while the section is held; the slider does the same by hand
  var gift = $('.gift'), bars = $$('.gift .yr i'), yr = $('#yr'), cur = -1;
  function year(n) { if (n === cur) return; cur = n; var p = 100 - n * 10; // n = full years since the gift
    bars.forEach(function (b, i) { b.classList.toggle('off', i < n); }); $('#pct').textContent = p + ' %'; yr.value = n;
    var txt = n === 0 ? 'im ersten Jahr nach der Schenkung' : n === 10 ? 'nach zehn vollen Jahren' : n === 1 ? 'nach einem vollen Jahr' : 'nach ' + n + ' vollen Jahren'; $('#pct-t').textContent = txt; yr.setAttribute('aria-valuetext', p + ' Prozent ' + txt); }
  function held() { return !reduce && innerHeight > 540; }
  if (gift) {
    year(0); var room = function () { return gift.offsetHeight - innerHeight; };
    var onS = function () { if (!held()) return; var r = gift.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; year(Math.max(0, Math.min(10, Math.floor((-r.top / room()) * 1.12 * 11 - .3)))); };
    addEventListener('scroll', onS, { passive: true }); onS();
    yr.addEventListener('input', function () { var n = +yr.value; if (held()) scrollTo(0, gift.getBoundingClientRect().top + scrollY + room() * (n + .8) / (1.12 * 11)); year(n); });
  }

  var G = window.gsap, ST = window.ScrollTrigger; if (!G || !ST || reduce) return; G.registerPlugin(ST);
  // GSAP "headline-rise", "hairline-draw", "deadline-rise", "step-line"
  if ($('h1 .ln')) G.from('h1 .ln>span', { yPercent: 108, duration: 1, stagger: .1, ease: 'power4.out' });
  $$('.row').forEach(function (r) { G.fromTo(r, { '--l': 0 }, { '--l': 1, duration: 1, ease: 'power3.inOut', scrollTrigger: { trigger: r, start: 'top 92%' } }); });
  $$('.dl b').forEach(function (b) { G.from(b, { yPercent: 60, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' } }); });
  if ($('.steps')) G.fromTo('.steps', { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: .4 } });
  $$('.etap,.ways,.who').forEach(function (l) { G.from(l.children, { y: 28, opacity: 0, duration: .7, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 84%' } }); }); // "stage-in"
  $$('.yrs').forEach(function (l) { G.from(l.children, { scaleX: 0, transformOrigin: '0 50%', duration: .45, stagger: .16, ease: 'power2.out', scrollTrigger: { trigger: l, start: 'top 85%' } }); }); // "years-fill"
  $$('details').forEach(function (x) { x.addEventListener('toggle', function () { ST.refresh(); }); });
})();
