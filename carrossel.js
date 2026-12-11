(() => {
  const root = document.getElementById('campanhas');
  const slides = [...root.querySelectorAll('.promo-slide')];
  const area = document.getElementById('slides-campanha');
  const controls = document.getElementById('controles-campanha');
  const toggle = document.getElementById('carrossel-pausa');
  const count = document.getElementById('carrossel-contador');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 6500;
  let index = 0;
  let playing = !reduced.matches;
  let hovered = false;
  let timer;

  function render() {
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    count.textContent = '0' + (index + 1) + ' / 0' + slides.length;
    toggle.textContent = playing ? 'Pausar' : 'Reproduzir';
    toggle.setAttribute('aria-label', playing ? 'Pausar rotação das campanhas' : 'Reproduzir rotação das campanhas');
    area.setAttribute('aria-live', playing ? 'off' : 'polite');
  }

  function schedule() {
    clearTimeout(timer);
    if (playing && !hovered && !document.hidden) timer = setTimeout(() => step(1), duration);
  }
  function step(direction) {
    index = (index + direction + slides.length) % slides.length;
    render();
    schedule();
  }
  function manual(direction) {
    playing = false;
    step(direction);
  }

  document.getElementById('carrossel-anterior').addEventListener('click', () => manual(-1));
  document.getElementById('carrossel-proximo').addEventListener('click', () => manual(1));
  toggle.addEventListener('click', () => { playing = !playing; render(); schedule(); });
  root.addEventListener('mouseenter', () => { hovered = true; schedule(); });
  root.addEventListener('mouseleave', () => { hovered = false; schedule(); });
  root.addEventListener('focusin', (event) => {
    if (event.target !== toggle && playing) { playing = false; render(); schedule(); }
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', (event) => {
    if (event.matches) { playing = false; render(); schedule(); }
  });

  controls.hidden = false;
  render();
  schedule();
})();
