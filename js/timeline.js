/* Module TIMELINE : chronologie des événements (histoire.html) et navigateur de mandats (mandats.html) */
const Timeline = {
  events(list) {
    const el = $('#tl');
    if (!el) return;
    const a = [...list].sort((x, y) => (x.date || '9').localeCompare(y.date || '9'));
    el.innerHTML =
      a
        .map(
          (e) =>
            `<article class="it rv"><time>${fmtD(e.date) || 'Date à compléter'}${e.fin ? ' → ' + fmtD(e.fin) : ''}</time><h3>${esc(e.titre)}</h3><p>${V(e.description)}</p></article>`,
        )
        .join('') || '<p>Aucun événement.</p>';
    Anim.reveal();
  },
  mandats(list) {
    const rail = $('#rail');
    if (!rail) return;
    let cm = list.findIndex((m) => m.enCours);
    if (cm < 0) cm = list.length - 1;
    rail.innerHTML = list
      .map(
        (m, i) =>
          `<button class="yr" data-i="${i}" aria-pressed="false"><b>${esc(m.id)}</b><small>${m.enCours ? 'En cours' : m.president ? esc(m.president) : 'À compléter'}</small></button>`,
      )
      .join('');
    const show = (i, sc = true) => {
      cm = (i + list.length) % list.length;
      const m = list[cm];
      $$('.yr').forEach((b, k) => {
        b.classList.toggle('on', k == cm);
        b.setAttribute('aria-pressed', k == cm);
      });
      if (sc)
        $$('.yr')[cm].scrollIntoView({
          inline: 'center',
          block: 'nearest',
          behavior: RM ? 'auto' : 'smooth',
        });
           /* Affiche une section seulement si elle contient quelque chose */
      const bloc = (titre, contenu) => (contenu ? `<h4>${titre}</h4>${contenu}` : '');
      const liste = (a) =>
        Array.isArray(a) && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';

      /* Comité : accepte "Nom" ou { nom: "Nom", fonction: "Poste" } */
      const comite =
        Array.isArray(m.comite) && m.comite.length
          ? `<ul>${m.comite
              .map((c) =>
                typeof c === 'string'
                  ? `<li>${esc(c)}</li>`
                  : `<li>${esc(c.nom)}${c.fonction ? ' — ' + esc(c.fonction) : ''}</li>`,
              )
              .join('')}</ul>`
          : '';

            const photos =
        Array.isArray(m.photos) && m.photos.length
          ? `<div class="gr c3">${m.photos
              .map((p) => {
                const src = typeof p === 'string' ? p : p.src;
                const legende = (typeof p === 'object' && p.legende) || `Mandat ${m.id}`;
                return `<img src="${esc(src)}" alt="${esc(legende)}" title="${esc(legende)}" loading="lazy">`;
              })
              .join('')}</div>`
          : '';

      const contenu =
        (m.resume ? `<p>${esc(m.resume)}</p>` : '') +
        bloc('Président(e)', m.president ? `<p>${esc(m.president)}</p>` : '') +
        bloc('Thème du mandat', m.theme ? `<p>${esc(m.theme)}</p>` : '') +
        bloc('Comité exécutif', comite) +
        bloc('Projets', liste(m.projets)) +
        bloc('Événements', liste(m.evenements)) +
        bloc('Photographies', photos) +
        bloc('Archives', liste(m.documents));

      $('#det').innerHTML =
        `<h3>${esc(m.id)}</h3>` +
        (contenu || `<p>Archives de ce mandat : ${TD}</p>`); };
    rail.onclick = (e) => {
      const b = e.target.closest('.yr');
      if (b) show(+b.dataset.i, false);
    };
    $('#pv').onclick = () => show(cm - 1);
    $('#nx').onclick = () => show(cm + 1);
    show(cm, false);
  },
};
