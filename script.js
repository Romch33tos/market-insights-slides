(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let idx = 0;
  const curEl = document.getElementById('cur');
  const totalEl = document.getElementById('total');
  const progress = document.getElementById('progress');

  totalEl.textContent = total;

  function show(n) {
    idx = Math.max(0, Math.min(total - 1, n));
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    curEl.textContent = idx + 1;
    progress.style.width = ((idx + 1) / total * 100) + '%';
  }

  function next() {
    show(idx + 1);
  }

  function prev() {
    show(idx - 1);
  }

  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);

  show(0);
})();
