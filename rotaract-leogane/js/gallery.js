/* Module GALERIE : filtres + mosaïque + visionneuse plein écran */
const Filter = (el, vals, cb) => {
  el.innerHTML = ['Tous', ...vals]
    .map((v, i) => `<button class="${i ? '' : 'on'}">${esc(v)}</button>`)
    .join('');
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', el).forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    cb(b.textContent);
  };
};
const Gallery = {
  init(list) {
    const mos = $('#mos');
    if (!mos) return;
    let cur = [],
      i = 0;
    const lb = $('#lb'),
      draw = (c) => {
        cur = list.filter((g) => c == 'Tous' || g.categorie == c || g.mandat == c);
        mos.innerHTML = cur.length
          ? cur
              .map(
                (g, k) =>
                  `<button data-k="${k}"><img src="${esc(g.src)}" alt="${esc(g.legende)}" loading="lazy"><figcaption>${esc(g.legende)}</figcaption></button>`,
              )
              .join('')
          : Array(7)
              .fill('<button disabled style="cursor:default">Photo à ajouter</button>')
              .join('');
      },
      sh = () => {
        $('#li').src = cur[i].src;
        $('#li').alt = cur[i].legende || '';
        $('#lc').textContent = cur[i].legende || '';
      };
    Filter(
      $('#gf'),
      [...new Set(list.flatMap((g) => [g.categorie, g.mandat]).filter(Boolean))],
      draw,
    );
    draw('Tous');
    mos.onclick = (e) => {
      const b = e.target.closest('[data-k]');
      if (b) {
        i = +b.dataset.k;
        sh();
        lb.showModal();
      }
    };
    $('#lp').onclick = () => {
      i = (i - 1 + cur.length) % cur.length;
      sh();
    };
    $('#ln').onclick = () => {
      i = (i + 1) % cur.length;
      sh();
    };
    $('#lx').onclick = () => lb.close();
    lb.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowLeft') $('#lp').click();
      if (e.key == 'ArrowRight') $('#ln').click();
    });
  },
};
