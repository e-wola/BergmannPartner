import fs from 'node:fs';
import crypto from 'node:crypto';
import { PLAN, CASE, DEADLINES, STEPS, COSTS, FAQ } from './src/content.mjs';
import { AREAS } from './src/pages.mjs';

const C = { name: 'v. Bergmann & Partner', full: 'v. Bergmann & Partner Rechtsanwälte mbB – Erbrecht & Vermögensnachfolge', street: 'Ludwigstraße 21', zip: '80539', city: 'München', phone: '176 52791840', tel: '17652791840', staging: true, url: 'https://e-wola.github.io/BergmannPartner' }; // url: public address without slash at the end, used for canonical, share image and sitemap
const h = (s) => s.replace(/&(?!\w+;)/g, '&amp;');
const tel = `tel:${C.tel}`, maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.street}, ${C.zip} ${C.city}`)}`;
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(`site/${f}`)).digest('hex').slice(0, 8);
const P = { arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>', pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>', menu: '<path d="M4 8h16M4 16h16"/>', minus: '<path d="M6 12h12"/>', plus: '<path d="M6 12h12M12 6v12"/>',
  key: '<circle cx="8" cy="15.500" r="4"/><path d="m11 12.500 8-8M16 7.500l2.500 2.500M13.500 10l2 2"/>', back: '<path d="M5 9h9.500a4.750 4.750 0 0 1 0 9.500H8"/><path d="M9 5 5 9l4 4"/>',
  will: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 11h6M9 14.500h3"/><path d="M9 18c1.200-1.500 2 .8 3 0s1.500-.8 3 0"/>', gift: '<path d="M4 11.500 12 5l8 6.500"/><path d="M6 10v9h12v-9"/><path d="M12 19v-5m-2.300 2.300L12 14l2.300 2.300"/>', firm: '<path d="M4 20h16M6 20V9l6-4v15M12 9h6v11"/><path d="M9 11v.01M9 14.500v.01M15 12.500v.01M15 16v.01"/>',
  heirs: '<circle cx="12" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><circle cx="18" cy="17.500" r="2.500"/><path d="M12 9v3.500M6 15v-2.500h12V15"/>', part: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500V12h8.500"/>', exec: '<path d="M9 4h6v3H9z"/><path d="M9 5.500H6V21h12V5.500h-3"/><path d="m9 14 2.200 2.200L15.500 12"/>',
  cal: '<path d="M4 6h16v14H4zM4 10.500h16M8 3.500V7M16 3.500V7"/><path d="m9.500 15 2 2 3.500-3.500"/>', tax: '<path d="M4 9.500 12 4l8 5.500zM4 20h16M6.500 10v7M12 10v7M17.500 10v7"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
  talk: '<path d="M4 5h12v8H9l-3.500 3v-3H4z"/><path d="M19 9v8h-1.500v2.800L14 17h-3"/>', docs: '<path d="M4 6h6l2 2.500h8V19H4z"/>', draft: '<path d="m5 19 1-4L16.500 4.500l3 3L9 18z"/><path d="m14.500 6.500 3 3"/>', done: '<path d="M5 12.500 10 17 19 7"/>' };
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const tile = (n) => `<span class="tile">${ic(n)}</span>`;
const pic = (f, alt, cls = '', sizes = '(max-width:980px) 100vw, 480px', load = 'loading="lazy" decoding="async"') => fs.existsSync(`site/img/${f}-800.webp`) ? `<img class="ph ${cls}" src="/img/${f}-800.webp" srcset="/img/${f}-800.webp 800w, /img/${f}-1400.webp 1400w" sizes="${sizes}" width="1400" height="933" alt="${alt}" ${load}>` : '';
const mark = '<svg class="mark" viewBox="0 0 34 22" aria-hidden="true"><rect width="15" height="22" rx="1.5"/><rect class="m2" x="18" width="7" height="22" rx="1.5"/><rect class="m2" x="28" width="6" height="22" rx="1.5"/></svg>';
const logo = `<span class="logo">${mark}<span>v. Bergmann <em>&amp; Partner</em></span></span>`;

const LINK = { 'Testament und Erbvertrag': '/testament-erbvertrag/', 'Schenken zu Lebzeiten': '/schenkung/', Unternehmensnachfolge: '/unternehmensnachfolge/', Erbengemeinschaft: '/erbengemeinschaft/', Pflichtteil: '/pflichtteil/', Testamentsvollstreckung: '/testament-erbvertrag/#testamentsvollstreckung' };
const SUB = { vorsorgen: PLAN, erbfall: CASE };
const NAV = [['vorsorgen', 'Vorsorgen'], ['erbfall', 'Im Erbfall'], ['fristen', 'Fristen'], ['ablauf', 'Ablauf und Kosten'], ['fragen', 'Fragen']];
const header = (home) => `<a class="skip" href="#main">Zum Inhalt</a>
<header class="hd"><div class="wrap hd-in"><a class="brand" href="/" aria-label="${h(C.name)}, Startseite">${logo}</a>
<nav id="nav" aria-label="Hauptnavigation"><ul>${NAV.map(([k, t]) => `<li${SUB[k] ? ' class="has"' : ''}><a href="${home ? '' : '/'}#${k}">${t}</a>${SUB[k] ? `<ul class="sub">${SUB[k].map(([n]) => `<li><a href="${LINK[n]}">${n}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></nav>
<a class="hd-tel" href="${tel}" aria-label="Anrufen: ${C.phone}">${ic('phone')}</a><a class="btn hd-c" href="#kontakt">Gespräch anfragen</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menü öffnen">${ic('menu')}</button></div></header>`;

const hero = () => `<section class="hero" id="top" aria-labelledby="h1"><div class="wrap hero-t"><h1 id="h1"><span class="ln"><span>Ihr Vermögen wird geteilt.</span></span> <span class="ln g"><span>Von Ihnen oder vom Gesetz.</span></span></h1>
<p class="lead">Rechtsanwälte für Erbrecht und Vermögensnachfolge in München. Sehen Sie, was heute ohne Testament gelten würde.</p></div>
<div class="stage" id="stage" data-src="/js/block.js?v=${ver('js/block.js')}" role="img" aria-label="Steinblock als Bild für das Vermögen, geteilt in die gesetzlichen Erbteile. Die Werte stehen in der Tabelle darunter."><div class="slab" id="slab" aria-hidden="true"></div><ul class="labs" id="labs" aria-hidden="true"></ul></div>
<div class="wrap"><form class="tool" id="tool" aria-label="Gesetzliche Erbteile berechnen">
<fieldset class="t-a"><legend>Sie sind</legend><div class="seg"><label><input type="radio" name="stand" value="zugewinn" checked><span>verheiratet</span></label><label><input type="radio" name="stand" value="trennung"><span>verheiratet, Gütertrennung</span></label><label><input type="radio" name="stand" value="ledig"><span>nicht verheiratet</span></label></div></fieldset>
<div class="t-b"><span class="lb" id="lb-k">Kinder</span><div class="stp" role="group" aria-labelledby="lb-k"><button type="button" data-step="-1" aria-label="Ein Kind weniger">${ic('minus')}</button><output id="kinder-out" aria-live="polite">2</output><button type="button" data-step="1" aria-label="Ein Kind mehr">${ic('plus')}</button><input type="hidden" name="kinder" value="2"></div></div>
<div class="t-c"><label class="lb" for="wert">Vermögen <output id="wert-out" for="wert">2 Mio. €</output></label><input id="wert" type="range" name="wert" min="0" max="14" step="1" value="7"></div></form></div></section>`;

const result = () => `<section class="res" id="ergebnis" aria-labelledby="h-er"><div class="wrap two-col"><div class="side"><h2 id="h-er" class="sr">Ihr Ergebnis</h2><p class="msg" id="msg" aria-live="polite"></p><a class="btn" href="#kontakt" data-carry>Mit diesen Angaben anfragen${ic('arrow')}</a></div>
<div><table class="tab"><thead><tr><th scope="col">Erbe</th><th scope="col">Erbteil</th><th scope="col">Wert</th><th scope="col">Erbschaftsteuer</th><th scope="col">Pflichtteil bei Enterbung</th></tr></thead><tbody id="rows"></tbody></table>
<p class="fine"><b id="sum"></b> Orientierung nach BGB und ErbStG, Stand Dezember 2026. Gerechnet mit leiblichen Kindern oder lebenden Eltern und den persönlichen Freibeträgen, ohne frühere Schenkungen, Familienheim, Versorgungsfreibetrag und Zugewinnausgleich. Diese Punkte ändern das Ergebnis oft deutlich.</p></div></div></section>`;

const area = (id, t, sub, list, img, icons) => `<div class="two-col area" id="${id}"><div class="side"><h2>${t}</h2><p>${sub}</p>${img}</div><ul class="rows">${list.map(([n, p, f], i) => `<li class="row"><h3>${tile(icons[i])}<a href="${LINK[n]}">${n}</a></h3><div><p>${p}</p><p class="fact">${f}</p></div><a class="go" href="${LINK[n]}" tabindex="-1" aria-hidden="true">${ic('arrow')}</a></li>`).join('')}</ul></div>`;
const services = () => `<section class="svc"><div class="wrap">${area('vorsorgen', 'Sie wollen es regeln.', 'Solange Sie entscheiden können, ist fast alles möglich.', PLAN, pic('testament', 'Hand schreibt mit einem Füller einen Brief am Fenster, im Hintergrund die Türme der Münchner Frauenkirche'), ['will', 'gift', 'firm'])}${area('erbfall', 'Es ist schon passiert.', 'Dann zählen Fristen, Belege und ein kühler Kopf.', CASE, pic('erbfall', 'Alter Schlüsselbund, Umschlag und Familienfotos auf einer Kommode'), ['heirs', 'part', 'exec'])}</div></section>`;

const gift = () => `<section class="gift" aria-labelledby="h-gi"><div class="stick"><div class="wrap gi"><div class="gi-t"><h2 id="h-gi">Eine Schenkung verblasst in zehn Jahren.</h2><p>Wer früh schenkt, verkleinert den Pflichtteil anderer. Jedes volle Jahr zählt die Schenkung ein Zehntel weniger mit.</p></div>
<p class="pct"><b id="pct">100 %</b><span>zählen noch mit, <span id="pct-t">im ersten Jahr nach der Schenkung</span></span></p>
<div class="yr${fs.existsSync('site/img/haus-1400.webp') ? ' pics' : ''}" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
<div class="gi-r"><label for="yr">Volle Jahre seit der Schenkung</label><input id="yr" type="range" min="0" max="10" step="1" value="0"></div>
<p class="gi-n">Bei Schenkungen an den Ehepartner beginnt die Frist nicht vor dem Ende der Ehe. Auch ein vorbehaltenes Nutzungsrecht kann den Beginn hinausschieben. Das gehört vor den Notartermin geklärt.</p></div></div></section>`;

const deadlines = () => `<section class="dls" id="fristen" aria-labelledby="h-fr"><div class="wrap"><h2 id="h-fr">Drei Fristen nach einem Todesfall</h2><ol class="dl">${DEADLINES.map(([n, t, p], i) => `<li class="row"><b>${n}</b><h3>${tile(['cal', 'tax', 'clock'][i])}${t}</h3><p>${p}</p></li>`).join('')}</ol></div></section>`;

const course = () => `<section class="course" id="ablauf" aria-labelledby="h-ab"><div class="wrap two-col"><div class="side"><h2 id="h-ab">So arbeiten wir.</h2><p>Erbrecht, Steuern und Gesellschaftsrecht liegen bei uns in einer Akte. Sie erklären Ihre Familie nur einmal.</p>${pic('gespraech', 'Besprechung an einem Tisch mit Unterlagen, Hände zeigen auf ein Dokument')}</div>
<div><ol class="steps">${STEPS.map(([t, p], i) => `<li>${tile(['talk', 'docs', 'draft', 'done'][i])}<h3>${t}</h3><p>${p}</p></li>`).join('')}</ol><h3 class="c-h">Was es kostet</h3><dl class="cost">${COSTS.map(([n, p]) => `<div><dt>${n}</dt><dd>${p}</dd></div>`).join('')}</dl></div></div></section>`;

const faq = (list = FAQ, img = pic('dokumente', 'Versiegelter Umschlag und Aktenmappe auf einem hellen Holztisch')) => `<section class="faq" id="fragen" aria-labelledby="h-fq"><div class="wrap two-col"><div class="side"><h2 id="h-fq">Häufig gefragt</h2>${img}</div><div>${list.map(([q, a]) => `<details class="row"><summary>${q}${ic('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const contact = (topic = '') => `<section class="contact" id="kontakt" aria-labelledby="h-kt"><div class="wrap contact-in"><div><h2 id="h-kt">Sprechen wir, bevor es eilig wird.</h2><p>Und wenn es schon eilig ist: Rufen Sie an.</p>
<a class="tel-xl" href="${tel}">${C.phone}</a><p><a class="addr" href="${maps}" target="_blank" rel="noopener">${ic('pin')}${C.street}, ${C.zip} ${C.city}</a></p>${pic('eingang', 'Treppenhaus eines Münchner Altbaus mit Steinstufen und hoher Holztür', 'ph-c', '(max-width:980px) 100vw, 620px')}</div>
<form id="kf" action="/danke/" method="post" novalidate><h3>Wir rufen Sie zurück</h3>
<div class="two"><label><span>Name</span><input name="name" autocomplete="name" required></label><label><span>Telefon</span><input name="telefon" type="tel" autocomplete="tel" required></label></div>
<label><span>Thema</span><select name="thema">${['Noch unklar', ...PLAN.map((x) => x[0]), ...CASE.map((x) => x[0])].map((t) => `<option${t === topic ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
<label><span>Worum geht es?</span><textarea name="nachricht" rows="4"></textarea></label>
<label class="chk"><input type="checkbox" name="consent" required><span>Ich habe die <a href="/datenschutz/">Datenschutzhinweise</a> gelesen und bin einverstanden, dass meine Angaben für die Anfrage verarbeitet werden.</span></label>
<input class="hp" tabindex="-1" autocomplete="off" name="website" aria-hidden="true"><p class="err" id="kf-err" role="alert" hidden></p>
<button class="btn" type="submit">Rückruf anfordern${ic('arrow')}</button></form></div></section>`;

const footer = (home) => `<footer class="ft"><div class="wrap ft-in"><div>${logo}<p>${h(C.full)}<br>${C.street}, ${C.zip} ${C.city}</p></div>
<ul>${Object.entries(LINK).map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul><ul><li><a href="${tel}">${C.phone}</a></li><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div></footer>`;

const simple = (t, body) => `<section class="text"><div class="wrap"><h1>${t}</h1><div class="prose">${body}</div></div></section>`;
const page = (p) => {
  const ld = [{ '@context': 'https://schema.org', '@type': 'LegalService', name: C.full, telephone: C.phone, areaServed: 'München', address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.zip, addressLocality: C.city, addressCountry: 'DE' }, knowsAbout: [...PLAN, ...CASE].map((s) => s[0]) }];
  if (p.faq) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  if (p.crumb && C.url) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Startseite', item: `${C.url}/` }, { '@type': 'ListItem', position: 2, name: p.crumb, item: C.url + p.path }] });
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${h(p.title)}</title><meta name="description" content="${h(p.desc)}">
${C.staging || !p.faq ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta property="og:title" content="${h(p.title)}"><meta property="og:description" content="${h(p.desc)}"><meta property="og:type" content="website">${C.url ? `<link rel="canonical" href="${C.url}${p.path}"><meta property="og:url" content="${C.url}${p.path}"><meta property="og:image" content="${C.url}/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">` : ''}<meta property="og:locale" content="de_DE"><meta name="theme-color" content="#ecebe7"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/host-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/main.css?v=${ver('css/main.css')}">
<noscript><style>.ln-b{display:grid!important}.p-sent{height:auto!important;padding:80px 0!important}.p-sent>.wrap{position:static!important;height:auto!important}[role=tabpanel][hidden]{display:block!important}.tool,.res,.stage,.gcalc,.gi-r{display:none!important}.gift{height:auto!important}</style></noscript>
<script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body${p.home ? ' class="home"' : p.cls ? ` class="${p.cls}"` : ''}>${header(p.home)}<main id="main">${p.body}</main>${footer(p.home)}
${p.faq ? `<script src="/vendor/gsap.min.js" defer></script><script src="/vendor/ScrollTrigger.min.js" defer></script><script src="/js/estate.js?v=${ver('js/estate.js')}" defer></script>` : ''}<script src="/js/main.js?v=${ver('js/main.js')}" defer></script></body></html>`;
};
const areas = AREAS({ tile, ic, pic });
const inner = (a, i) => { const next = [areas[(i + 1) % areas.length], areas[(i + 2) % areas.length]];
  return `<section class="ihero" id="top" aria-labelledby="h1"><div class="wrap"><nav class="crumb" aria-label="Brotkrumen"><a href="/">Startseite</a><span aria-hidden="true">/</span><span aria-current="page">${a.nav}</span></nav>
<div class="ih"><div><h1 id="h1"><span class="ln"><span>${a.h1[0]}</span></span> <span class="ln g"><span>${a.h1[1]}</span></span></h1><p class="lead">${a.lead}</p><p class="ih-a"><a class="btn" href="#kontakt">Gespräch anfragen${ic('arrow')}</a><a class="ih-t" href="${tel}">${ic('phone')}${C.phone}</a></p></div>${pic(a.img, a.alt, 'ih-p', '(max-width:980px) 100vw, 640px', 'fetchpriority="high"')}</div></div></section>`
  + a.body.join('') + faq(a.faq, '') + `<section class="more" aria-label="Weitere Themen"><div class="wrap">${next.map((n) => `<a href="/${n.slug}/">${pic(n.img, '', '', '(max-width:700px) 100vw, 660px')}<span><b>${n.nav}</b>${ic('arrow')}</span></a>`).join('')}</div></section>` + contact(a.topic); };
const back = '<p><a class="btn" href="/">Zur Startseite</a></p>';
const pages = [
  { path: '/', home: true, faq: FAQ, title: 'Kanzlei für Erbrecht München | v. Bergmann & Partner', desc: 'Rechtsanwälte für Erbrecht und Vermögensnachfolge in München: Testament, Unternehmensnachfolge, Pflichtteil, Erbengemeinschaft. Mit Erbteil-Rechner.', body: hero() + result() + services() + gift() + deadlines() + course() + faq() + contact() },
  ...areas.map((a, i) => ({ path: `/${a.slug}/`, faq: a.faq, crumb: a.nav, cls: 'inner', title: a.title, desc: a.desc, body: inner(a, i) })),
  { path: '/danke/', title: 'Anfrage | v. Bergmann & Partner', desc: 'So erreichen Sie die Kanzlei v. Bergmann & Partner.', body: simple('Bitte rufen Sie an.', `<p>Das Online-Formular ist noch nicht freigeschaltet, Ihre Angaben wurden nicht übermittelt. Sie erreichen die Kanzlei unter <a href="${tel}">${C.phone}</a>.</p>${back}`) },
  { path: '/impressum/', title: 'Impressum | v. Bergmann & Partner', desc: 'Anbieterkennzeichnung der Kanzlei v. Bergmann & Partner in München.', body: simple('Impressum', `<h2>Angaben gemäß § 5 DDG</h2><p>${h(C.full)}<br>${C.street}<br>${C.zip} ${C.city}<br>Deutschland</p><h2>Kontakt</h2><p>Telefon: ${C.phone}</p><h2>Rechtsform</h2><p>Partnerschaft mit beschränkter Berufshaftung</p><h2>Berufsbezeichnung</h2><p>Rechtsanwalt (Bundesrepublik Deutschland)</p>`) },
  { path: '/datenschutz/', title: 'Datenschutz | v. Bergmann & Partner', desc: 'Datenschutzhinweise der Kanzlei v. Bergmann & Partner: Formular, Rechner, Logdateien und Ihre Rechte.', body: simple('Datenschutz', `<h2>Verantwortlich</h2><p>${h(C.full)}, ${C.street}, ${C.zip} ${C.city}, Telefon ${C.phone}</p><h2>Server-Logdateien</h2><p>Beim Aufruf werden technisch notwendige Daten kurzzeitig verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).</p><h2>Anfrageformular</h2><p>Ihre Angaben werden nur zur Bearbeitung der Anfrage verarbeitet (Art. 6 Abs. 1 lit. a und b DSGVO), unterliegen der anwaltlichen Verschwiegenheit und werden gelöscht, sobald sie nicht mehr erforderlich sind.</p><h2>Rechner</h2><p>Ihre Eingaben im Rechner werden nur in Ihrem Browser verarbeitet. Übertragen werden sie erst, wenn Sie sie in das Formular übernehmen und absenden.</p><h2>Cookies, Schriften und Tracking</h2><p>Die Website setzt keine Cookies und kein Tracking ein. Die Schrift wird vom eigenen Server geladen.</p><h2>Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Beschwerde bei einer Aufsichtsbehörde, in Bayern dem Bayerischen Landesamt für Datenschutzaufsicht in Ansbach.</p>`) },
  { path: '/404.html', file: true, title: 'Seite nicht gefunden', desc: 'Diese Seite gibt es nicht.', body: simple('Diese Seite gibt es nicht.', `<p>Vielleicht wurde sie verschoben.</p>${back}`) }
];
for (const p of pages) { if (p.file) { fs.writeFileSync(`site${p.path}`, page(p)); continue; } fs.mkdirSync(`site${p.path}`, { recursive: true }); fs.writeFileSync(`site${p.path}index.html`, page(p)); }
fs.writeFileSync('site/robots.txt', C.staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${C.url ? `Sitemap: ${C.url}/sitemap.xml\n` : ''}`);
if (C.url) fs.writeFileSync('site/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter((p) => p.faq).map((p) => `<url><loc>${C.url}${p.path}</loc></url>`).join('')}</urlset>\n`);
fs.writeFileSync('site/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="6" width="13" height="20" rx="2" fill="#10254a"/><rect x="18" y="6" width="5" height="20" rx="1.5" fill="#1c2f9c"/><rect x="25.500" y="6" width="5" height="20" rx="1.500" fill="#1c2f9c"/></svg>');
console.log(`built ${pages.length} pages`);
