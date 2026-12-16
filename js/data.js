/* Module DONNÉES : lit les fichiers data/*.js (chargés par chaque page) — fonctionne en double-clic, sans serveur */
const Data = {
  async get(n) {
    return (window.DATA && window.DATA[n]) ?? null;
  },
};
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)],
  esc = (s) =>
    String(s ?? '').replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    ),
  TD = '<span class="td">À compléter</span>',
  V = (v) => (v ? esc(v) : TD),
  RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LI = (a) =>
  Array.isArray(a) && a.length
    ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
    : `<p>${TD}</p>`;
const IM = (s, a, t) =>
  s
    ? `<img src="${esc(s)}" alt="${esc(a)}" loading="lazy" onerror="this.parentNode.textContent='${t}'">`
    : t;
const fmtD = (d) =>
  d
    ? new Date(d + 'T00:00').toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;
