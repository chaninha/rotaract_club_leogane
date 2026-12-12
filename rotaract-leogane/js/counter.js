/* Module COMPTEUR : temps écoulé depuis la date de fondation (informations-club.json), calculé en temps réel */
const Counter = {
  U: [
    ['y', 'Années'],
    ['m', 'Mois'],
    ['d', 'Jours'],
    ['h', 'Heures'],
    ['mi', 'Minutes'],
    ['s', 'Secondes'],
  ],
  MX: { m: 12, d: 31, h: 24, mi: 60, s: 60 },
  diff(a, b) {
    let y = b.getFullYear() - a.getFullYear(),
      m = b.getMonth() - a.getMonth(),
      d = b.getDate() - a.getDate(),
      h = b.getHours() - a.getHours(),
      mi = b.getMinutes() - a.getMinutes(),
      s = b.getSeconds() - a.getSeconds();
    if (s < 0) {
      s += 60;
      mi--;
    }
    if (mi < 0) {
      mi += 60;
      h--;
    }
    if (h < 0) {
      h += 24;
      d--;
    }
    if (d < 0) {
      d += new Date(b.getFullYear(), b.getMonth(), 0).getDate();
      m--;
    }
    if (m < 0) {
      m += 12;
      y--;
    }
    return { y, m, d, h, mi, s };
  },
  init(iso) {
    const el = $('#cd');
    if (!el) return;
    const S = new Date(iso);
    el.innerHTML = this.U.map(
      ([k, n]) =>
        `<div class="u" data-k="${k}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="t" cx="50" cy="50" r="46"/><circle class="p" cx="50" cy="50" r="46" stroke-dasharray="289" stroke-dashoffset="289"/></svg><div><strong>0</strong><small>${n}</small></div></div>`,
    ).join('');
    const t = () => {
      const n = new Date(),
        d = this.diff(S, n),
        ly = n.getFullYear() - (new Date(n.getFullYear(), S.getMonth(), S.getDate()) > n ? 1 : 0),
        last = new Date(ly, S.getMonth(), S.getDate()),
        next = new Date(ly + 1, S.getMonth(), S.getDate());
      $('#by').textContent = d.y;
      this.U.forEach(([k]) => {
        const u = $(`.u[data-k=${k}]`),
          st = $('strong', u),
          v = k == 'y' ? String(d.y) : String(d[k]).padStart(2, '0');
        if (st.textContent !== v) {
          st.textContent = v;
          if (!RM) {
            st.classList.remove('tk');
            void st.offsetWidth;
            st.classList.add('tk');
          }
        }
        $('.p', u).style.strokeDashoffset =
          289 * (1 - Math.min(1, k == 'y' ? (n - last) / (next - last) : d[k] / this.MX[k]));
      });
    };
    t();
    setInterval(t, 1000);
  },
};
