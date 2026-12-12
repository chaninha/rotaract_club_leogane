/* Module ANIMATIONS : révélations au défilement, inclinaison des cartes, parallaxe douce (désactivées si "réduire les animations") */
const Anim = {
  io: new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.12 },
  ),
  reveal() {
    $$('.rv:not(.in)').forEach((e) => this.io.observe(e));
  },
  tilt(el) {
    if (RM) return;
    el.onmousemove = (e) => {
      const r = el.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    };
    el.onmouseleave = () => (el.style.transform = '');
  },
  parallax() {
    if (RM || !$('.orb')) return;
    addEventListener('mousemove', (e) => {
      const x = e.clientX / innerWidth - 0.5,
        y = e.clientY / innerHeight - 0.5;
      $$('.orb').forEach((o, i) => {
        const d = [30, -24, 14][i] || 10;
        o.style.transform = `translate(${x * d * 2}px,${y * d * 2}px)`;
      });
    });
  },
};
