/* Module NAVIGATION : header/footer communs, menu mobile, retour en haut */
const NAV = [
  ['index', 'Accueil'],
  ['histoire', 'Histoire'],
  ['mandats', 'Mandats'],
  ['membres', 'Membres'],
  ['bureau', 'Bureau'],
  ['actions', 'Actions'],
  ['galerie', 'Galerie'],
  ['rejoindre', 'Rejoindre'],
  ['contact', 'Contact'],
];
function buildHeader() {
  const p = document.body.dataset.page;
  $('#hd').outerHTML =
    `<header class="top" id="hd"><div class="w nb"><a class="lg" href="index.html"><img src="assets/images/logos/logo_roue.png" alt="Logo Rotaract Club de Léogâne" onerror="this.outerHTML='<i>R</i>'">Rotaract Léogâne</a><nav aria-label="Navigation principale"><button id="bg" aria-expanded="false" aria-controls="mn">Menu</button><ul id="mn">${NAV.map(([f, t]) => `<li><a href="${f}.html" ${f == p ? 'class="on" aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav></div></header>`;
  const bg = $('#bg'),
    mn = $('#mn');
  bg.onclick = () => bg.setAttribute('aria-expanded', mn.classList.toggle('o'));
  const up = $('#up');
  addEventListener(
    'scroll',
    () => {
      $('#hd').classList.toggle('sc', scrollY > 30);
      up.style.display = scrollY > 600 ? 'block' : 'none';
    },
    { passive: true },
  );
  up.onclick = () => scrollTo({ top: 0 });
}
function buildFooter(c) {
  const C = c.contact,
    q = encodeURIComponent(c.lieu.requeteCarte),
    m = c.mentionsLegales;
  $('#ft').innerHTML =
    `<div class="w"><div class="big">${esc(c.slogan)}.</div><div class="gr c3"><div><strong>${esc(c.nom)}</strong><br>${esc(c.district)}<br>${esc(c.promesse)}.<br><a href="${esc(c.siteDistrict)}" target="_blank" rel="noopener">Site du district</a></div><div>${esc(C.adresse)}<br><a href="tel:${esc(C.tel)}">${esc(C.telAffiche)}</a><br><a href="mailto:${esc(C.email)}">${esc(C.email)}</a><br><a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Nous trouver</a></div><div>${c.reseaux.map((r) => (r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nom)}</a>` : `<span>${esc(r.nom)} : ${TD}</span>`)).join('<br>')}</div></div><p><a href="contact.html">Nous écrire</a> · <button class="lk" id="ml">Mentions légales</button></p></div>
<dialog class="lg2" id="mlg"><h3>Mentions légales</h3><p style="margin:12px 0">Éditeur : ${V(m.editeur)}<br>Responsable de publication : ${V(m.responsable)}<br>Hébergeur : ${V(m.hebergeur)}</p><form method="dialog" style="padding:0;box-shadow:none"><button>Fermer</button></form></dialog>`;
  $('#ml').onclick = () => $('#mlg').showModal();
}
