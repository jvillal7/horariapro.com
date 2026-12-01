#!/usr/bin/env node
/* Genera versions estàtiques en castellà (/es/) i valencià (/va/) de les guies i el blog,
 * a partir de les pàgines en català i de les traduccions de i18n.js + i18n-guies.js.
 * Així Google indexa cada idioma (abans només veia el català, perquè la traducció es feia amb JS).
 *
 *   node build-idiomes.js           → genera /es/ i /va/ i actualitza hreflang a les pàgines CA
 *   node build-idiomes.js --check   → només llista textos sense traducció
 *
 * Per canviar un text: edita la pàgina catalana i la fila corresponent de i18n-guies.js
 * ([català, castellà, valencià]) i torna a executar l'script.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SITE = 'https://horariapro.com';
const CHECK = process.argv.includes('--check');

// Pàgines a traduir: fitxer CA → nom del fitxer a cada idioma
const PAGES = [
  { ca: 'cas-real-mati-mes-absencies.html', es: 'caso-real-manana-mas-ausencias.html', va: 'cas-real-mati-mes-absencies.html' },
  { ca: 'model-normes-guardies.html', es: 'modelo-normas-guardias.html', va: 'model-normes-guardies.html' },
  { ca: 'absencies-educacio-especial-cee-siei.html', es: 'ausencias-educacion-especial.html', va: 'absencies-educacio-especial.html' },
  { ca: 'guardies-institut-secundaria.html', es: 'guardias-instituto-secundaria.html', va: 'guardies-institut-secundaria.html' },
  { ca: 'qui-hi-ha-darrere.html', es: 'quien-hay-detras.html', va: 'qui-hi-ha-darrere.html' },
  { ca: 'per-que-vaig-crear-horariapro.html', es: 'por-que-cree-horariapro.html', va: 'per-que-vaig-crear-horariapro.html' },
  { ca: 'guia-guardies-centre-educatiu.html', es: 'guia-guardias-centro-educativo.html', va: 'guia-guardies-centre-educatiu.html' },
  { ca: 'guia-cobertures-professorat.html', es: 'guia-sustituciones-profesorado.html', va: 'guia-cobertures-professorat.html' },
  { ca: 'presentacio-seminari-caps-estudis.html', es: 'presentacion-seminario-jefes-estudios.html', va: 'presentacio-seminari-caps-estudis.html' },
  { ca: 'blog.html', es: 'blog.html', va: 'blog.html' },
];
const LANGS = ['es', 'va'];
const HTML_LANG = { ca: 'ca', es: 'es', va: 'ca-ES-valencia' };
const HREFLANG = { ca: 'ca', es: 'es', va: 'ca-ES-valencia' };
const OG_LOCALE = { ca: 'ca_ES', es: 'es_ES', va: 'ca_ES' };

function urlFor(page, lang) {
  return lang === 'ca' ? `${SITE}/${page.ca}` : `${SITE}/${lang}/${page[lang]}`;
}
function pathFor(page, lang) {
  return lang === 'ca' ? `/${page.ca}` : `/${lang}/${page[lang]}`;
}

// ── Carrega el motor de traduccions en un entorn fals de navegador ──
function loadTranslator() {
  const noop = () => {};
  const fakeEl = { setAttribute: noop, getAttribute: () => null, hasAttribute: () => false, querySelector: () => null, querySelectorAll: () => [], addEventListener: noop };
  const document = {
    readyState: 'loading', title: '', documentElement: fakeEl, body: fakeEl,
    addEventListener: noop, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
    createTreeWalker: () => ({ nextNode: () => null }), dispatchEvent: noop,
  };
  const window = {};
  const ctx = {
    window, document, NodeFilter: { SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2 },
    location: { search: '', href: SITE + '/' }, localStorage: { getItem: () => null, setItem: noop },
    navigator: { languages: ['ca'] }, URLSearchParams, URL, CustomEvent: function () {}, console,
  };
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8'), ctx);
  ctx.HPI18N = ctx.window.HPI18N;
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'i18n-guies.js'), 'utf8'), ctx);
  const H = ctx.window.HPI18N;
  return function tr(text, lang) {
    H.setLang(lang); // només canvia l'idioma actual (el DOM és fals)
    const out = H.t(text);
    return out;
  };
}

const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const encodeText = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encodeAttr = s => encodeText(s).replace(/"/g, '&quot;');

function translatePage(html, page, lang, tr, missing) {
  const T = s => {
    const out = tr(s, lang);
    if (out === s && /\p{L}{3,}/u.test(s) && !/^HorariaPro$|^Horaria Pro$/.test(s.trim())) missing.add(s.trim());
    return out;
  };

  // 1) Textos del <body> i <title>, fora de <script>/<style>
  let inRaw = null;
  const parts = html.split(/(<!--[\s\S]*?-->|<[^>]+>)/);
  let inTitle = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith('<!--')) continue;
    if (p.startsWith('<')) {
      const m = p.match(/^<\/?\s*([a-zA-Z0-9]+)/);
      const tag = m ? m[1].toLowerCase() : '';
      if (!inRaw && (tag === 'script' || tag === 'style') && !p.startsWith('</')) inRaw = tag;
      else if (inRaw && p.startsWith('</') && tag === inRaw) inRaw = null;
      if (tag === 'title') inTitle = !p.startsWith('</');
      // Atributs traduïbles
      if (!inRaw) {
        parts[i] = p.replace(/\s(alt|title|aria-label|placeholder)="([^"]*)"/g, (all, a, v) => {
          if (!v.trim() || a === 'title' && v === 'Idioma') return all;
          return ` ${a}="${encodeAttr(T(decode(v)))}"`;
        });
      }
      continue;
    }
    if (inRaw || !/\S/.test(p)) continue;
    const src = decode(p);
    const lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
    parts[i] = encodeText(lead + T(src.trim()) + trail);
  }
  html = parts.join('');

  // 2) Meta description / og / twitter
  html = html.replace(/(<meta\s+(?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"\s+content=")([^"]*)(")/g,
    (all, a, v, b) => a + encodeAttr(T(decode(v))) + b);

  // 3) Idioma, canonical, og:url, og:locale
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${HTML_LANG[lang]}" data-hp-page-lang="${lang}"`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${urlFor(page, lang)}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${urlFor(page, lang)}$2`);
  html = html.replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${OG_LOCALE[lang]}$2`);

  // 4) Enllaços interns: guies → versió d'aquest idioma; inici i alta → amb ?lang=
  for (const pg of PAGES) {
    html = html.split(`href="/${pg.ca}"`).join(`href="${pathFor(pg, lang)}"`);
  }
  html = html.replace(/href="\/(#[^"]*)?"/g, (all, hash) => `href="/?lang=${lang}${hash || ''}"`);
  html = html.replace(/href="\/(incorporacio\.html|onboarding-escola\.html|accedir\.html)"/g, `href="/$1?lang=${lang}"`);
  html = html.replace(/href="\/(rgpd|avis-legal|politica-privacitat|politica-cookies)\.html"/g, `href="/$1.html?lang=${lang}"`);

  // 5) JSON-LD: FAQPage a partir de les preguntes visibles; Article amb els camps traduïts
  html = jsonLd(html, page, lang, T);

  // Enllaços amb una versió per idioma (p. ex. la plantilla): data-href-es / data-href-va
  html = html.replace(/href="[^"]*"((?:\s+[\w-]+(?:="[^"]*")?)*?\s+data-href-es="([^"]*)"\s+data-href-va="([^"]*)")/g,
    (all, rest, es, va) => `href="${lang === 'es' ? es : va}"${rest}`);

  // 6) A les versions estàtiques la traducció en viu no cal
  html = html.replace(/\s*<script src="\/i18n-guies\.js[^"]*"><\/script>/, '');
  html = html.replace(/(data-lang-current>)CA(<)/g, `$1${lang.toUpperCase()}$2`);
  return html;
}

function jsonLd(html, page, lang, T) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (all, json) => {
    let data;
    try { data = JSON.parse(json); } catch (e) { return all; }
    if (data['@type'] === 'FAQPage') {
      const qs = [...html.matchAll(/<div class="faq-item">\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)];
      const strip = s => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      data.mainEntity = qs.map(q => ({ '@type': 'Question', name: strip(q[1]), acceptedAnswer: { '@type': 'Answer', text: strip(q[2]) } }));
    } else if (lang !== 'ca') {
      // Altres tipus (Article...): tradueix els camps de text coneguts
      for (const k of ['headline', 'name', 'description', 'inLanguage']) {
        if (typeof data[k] === 'string') data[k] = k === 'inLanguage' ? HTML_LANG[lang] : T(data[k]);
      }
      for (const p of [data.author, data.mainEntity]) if (p && typeof p.jobTitle === 'string') p.jobTitle = T(p.jobTitle);
      if (data.mainEntity && data.mainEntity.url) data.mainEntity.url = urlFor(page, lang);
      if (data.url) data.url = urlFor(page, lang);
      if (data.mainEntityOfPage) data.mainEntityOfPage = urlFor(page, lang);
    }
    return `<script type="application/ld+json">\n  ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')}\n  </script>`;
  });
}

function hreflangBlock(page) {
  // Google només accepta idioma (+ regió) a hreflang: el valencià ('ca-ES-valencia') no hi cap,
  // així que /va/ s'enllaça sense hreflang (el selector d'idioma la troba per data-hp-lang).
  const lines = ['ca', 'es', 'va'].map(l => l === 'va'
    ? `  <link rel="alternate" data-hp-lang="va" href="${urlFor(page, l)}" />`
    : `  <link rel="alternate" hreflang="${HREFLANG[l]}" data-hp-lang="${l}" href="${urlFor(page, l)}" />`);
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${urlFor(page, 'ca')}" />`);
  return '<!-- hreflang:start -->\n' + lines.join('\n') + '\n  <!-- hreflang:end -->';
}
function withHreflang(html, page) {
  html = html.replace(/\s*<!-- hreflang:start -->[\s\S]*?<!-- hreflang:end -->/, '');
  return html.replace(/(<link rel="canonical"[^>]*>)/, `$1\n  ${hreflangBlock(page)}`);
}

function main() {
  const tr = loadTranslator();
  let total = 0;
  for (const lang of LANGS) {
    const missing = new Set();
    for (const page of PAGES) {
      const caPath = path.join(ROOT, page.ca);
      let ca = fs.readFileSync(caPath, 'utf8');
      const caClean = ca.replace(/\s*<!-- hreflang:start -->[\s\S]*?<!-- hreflang:end -->/, '');
      const out = withHreflang(translatePage(caClean, page, lang, tr, missing), page);
      if (!CHECK) {
        fs.mkdirSync(path.join(ROOT, lang), { recursive: true });
        fs.writeFileSync(path.join(ROOT, lang, page[lang]), out);
        if (lang === LANGS[0]) fs.writeFileSync(caPath, withHreflang(jsonLd(ca, page, 'ca', s => s), page));
        total++;
      }
    }
    if (missing.size) {
      console.log(`\n[${lang}] ${missing.size} textos sense variant pròpia (es queden en català):`);
      for (const m of missing) console.log('  · ' + (process.argv.includes('--full') ? m : m.slice(0, 140)));
    }
  }
  if (!CHECK) console.log(`\n${total} pàgines generades a /es/ i /va/.`);
}
main();
