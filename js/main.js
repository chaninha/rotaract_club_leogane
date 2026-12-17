/* Point d'entrée : charge les données et lance le module de la page courante (body[data-page]) */
const person = (p, c) => {
  const fonction = p.posteActuel || p.fonction;
  const mandat = p.mandat ? ` · ${esc(p.mandat)}` : '';
  const anciens =
    Array.isArray(p.anciensPostes) && p.anciensPostes.length
      ? `<p><small>Anciens postes : ${p.anciensPostes
          .map((a) => `${esc(a.poste)} (${esc(a.mandat)})`)
          .join(', ')}</small></p>`
      : '';
      const intronisation = p.anneeIntronisation
  ? `<small> <br>Date d'intronisation : ${esc(p.anneeIntronisation)}</small>`
  : '';
  return `<article class="pc rv">
  <div class="av">${IM(p.photo, p.nom, esc((p.nom || '?')[0]))}</div>
  <h3>${V(p.nom)}</h3>
  <span class="tag">${fonction ? esc(fonction) + mandat : TD}</span>
  ${p.bio ? `<p>${esc(p.bio)}</p>` : ''}
  ${anciens}
  ${intronisation}
  ${c ? `<small>Responsabilités : ${V(p.responsabilites)}</small>` : p.annee ? `<small>Intégration : ${esc(p.annee)}</small>` : ''}
</article>`;
  
};
const evCard = (e) =>
  `<article class="pc rv"><span class="tag">${esc(e.categorie || 'Événement')}</span><h3>${esc(e.titre)}</h3><p class="lead" style="font-size:.95rem">${fmtD(e.date) || 'Date à compléter'}</p><p>${V(e.description)}</p></article>`;
/* Année rotarienne en cours, calculée automatiquement (du 1er juillet au 30 juin) */
const rotaryYear = () => {
  const n = new Date(),
    y = n.getFullYear(),
    s = n.getMonth() >= 6 ? y : y - 1;
  return `${s}-${s + 1}`;
};

/* Section « Thème de l'année » : lit le thème de l'année en cours dans informations-club.js */
const district = (c) => {
  const year = rotaryYear(),
    t = c.themes && c.themes[year];
  $$('.th-year').forEach((e) => (e.textContent = year));
  $$('.th-titre').forEach((e) => (e.textContent = t ? t.titre : 'Thème à annoncer'));
  $$('.ann').forEach((e) => (e.textContent = t ? `${year} : ${t.titre}` : `${year} : à annoncer`));
  $('#love').innerHTML =
    t && t.lettres && t.lettres.length
      ? t.lettres.map(([a, b]) => `<div><b>${a}</b>${esc(b)}</div>`).join('')
      : `<p class="lead">Le thème ${year} n'a pas encore été ajouté au site. Consultez rotary.org et le site du district.</p>`;
  $$('.th-links').forEach(
    (e) =>
      (e.innerHTML =
        `<a class="btn" href="${esc(c.liensTheme.rotary)}" target="_blank" rel="noopener">Voir sur rotary.org</a>` +
        `<a class="btn g" href="${esc(c.liensTheme.district)}" target="_blank" rel="noopener">Site du district</a>`),
  );
};
const PAGES = {
  index(c, D) {
    Counter.init(c.fondation);
    district(c);
    if (c.heroImage) $('#hbg').style.backgroundImage = `url(${c.heroImage})`;
    const t = new Date().toISOString().slice(0, 10),
      ev = D.ev || [],
      isU = (e) => e.date && (e.fin || e.date) >= t;
    $('#evs').innerHTML =
      [
        ...ev.filter(isU),
        ...ev
          .filter((e) => !isU(e))
          .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
          .slice(0, 3),
      ]
        .map(evCard)
        .join('') || '<p>Aucun événement.</p>';
  },
  histoire(c, D) {
    Timeline.events(D.ev || []);
    district(c);
  },
  mandats(c, D) {
    Timeline.mandats(D.mandats || []);
  },
  membres(c, D) {
    const l = D.membres || [],
      g = $('#mg'),
      draw = (q) =>
        (g.innerHTML =
          l
            .filter((p) => (p.nom || '').toLowerCase().includes(q.toLowerCase()))
            .map((p) => person(p))
            .join('') ||
          `<p class="lead">La liste des membres sera publiée ici. ${TD} (data/membres.js)</p>`);
    $('#sq').oninput = (e) => {
      draw(e.target.value);
      Anim.reveal();
    };
    draw('');
  },
      bureau(c, D) {
    const year = rotaryYear();
    $('#bm').textContent = year;

    /* Comité = membres ayant un poste actuel pour l'année rotarienne en cours (données de membres.js) */
    const comite = (D.membres || []).filter((p) => p.posteActuel && p.mandat === year);

    /* Si des membres sont aussi listés dans bureau.js, on les ajoute (optionnel) */
    const extra = (D.bureau && D.bureau.membres) || [];

    $('#cg').innerHTML =
      [...comite, ...extra].map((p) => personne(p, 1)).join('') ||
      `<p class="lead">Le comité exécutif ${year} sera présenté ici. ${TD}</p>`;
  },
  actions(c, D) {
    const l = D.projets || [],
      g = $('#pg'),
      draw = (k) => {
        g.innerHTML =
          l
            .filter((p) => k == 'Tous' || p.categorie == k)
            .map(
              (p) =>
                `<article class="pc rv"><div class="im">${IM(p.photos?.[0], p.titre, 'Photo à ajouter')}</div><span class="tag">${esc(p.categorie)}</span><h3>${esc(p.titre)}</h3><p>${V(p.description)}</p><details><summary>Détails</summary><p>Date : ${V(fmtD(p.date))}<br>Lieu : ${V(p.lieu)}<br>Objectifs : ${V(p.objectifs)}<br>Résultats : ${V(p.resultats)}</p></details></article>`,
            )
            .join('') || '<p>Aucun projet dans cette catégorie.</p>';
        $$('#pg .pc').forEach(Anim.tilt);
        Anim.reveal();
      };
    Filter(
      $('#pf'),
      ['Prévention et traitement des maladies', 'Santé de la mère et de l’enfant', 'Approvisionnement en eau, assainissement et hygiène', 'Alphabétisation et éducation de base', ' Développement économique local', 'Protection de l’environnement','Construction de la paix et prévention des conflits'],
      draw,
    );
    draw('Tous');
  },
      galerie(c, D) {
    const manuelles = D.galerie || [];

    /* Photos des mandats : acceptent un chemin simple ou un objet { src, legende, categorie } */
    const depuisMandats = (D.mandats || []).flatMap((m) =>
      (m.photos || [])
        .map((p) =>
          typeof p === 'string'
            ? { src: p, legende: `Mandat ${m.id}`, categorie: 'Mandats' }
            : p,
        )
        .map((p) => ({ ...p, mandat: p.mandat || m.id, legende: p.legende || `Mandat ${m.id}` }))
        .filter((p) => !manuelles.some((g) => g.src === p.src)),
    );

    Gallery.init([...manuelles, ...depuisMandats]);
  },
    
  rejoindre(c) {
    Form.init(c);
  },
  contact(c) {
    const L = c.lieu,
      q = encodeURIComponent(L.requeteCarte),
      C = c.contact;
    $('#map').src = `https://www.google.com/maps?q=${q}&output=embed`;
    $('#lieu').innerHTML =
      `<h3>${esc(L.nom)}</h3><p>${esc(L.adresse)}</p><p><strong>${esc(L.frequence)}</strong><br>Heure : ${L.heure ? esc(L.heure) : 'à confirmer'}</p>${L.infos ? `<p>${esc(L.infos)}</p>` : ''}<p><a href="tel:${esc(C.tel)}">${esc(C.telAffiche)}</a><br><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">Ouvrir l'itinéraire</a>`;
    Form.init(c);
  },
};
(async () => {
  buildHeader();
  Anim.parallax();
  const c = await Data.get('informations-club');
  if (!c) {
    $('main').insertAdjacentHTML(
      'afterbegin',
      '<div class="w"><p class="warn">Les données (dossier data/) n\'ont pas pu être chargées. Vérifiez les fichiers du dossier data/ (une virgule ou un guillemet manquant ?) et ouvrez la console (F12).</p></div>',
    );
    return;
  }
  buildFooter(c);
  const D = {
    mandats: await Data.get('mandats'),
    membres: await Data.get('membres'),
    bureau: await Data.get('bureau'),
    projets: await Data.get('projets'),
    ev: await Data.get('evenements'),
    galerie: await Data.get('galerie'),
  };
  (PAGES[document.body.dataset.page] || (() => {}))(c, D);
  Anim.reveal();
})();
