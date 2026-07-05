// ============================================
// HERO POINT CLOUD
// A tree-canopy shaped scatter (LiDAR nod) that
// fades from forest green to amethyst purple
// (crystal nod) with a few lattice facet lines.
// ============================================
(function () {
  const svg = document.getElementById('cloud-svg');
  if (!svg) return;

  const W = 480, H = 480;

  function seededRandom(seed) {
    let value = seed;
    return function () {
      value = (value * 9301 + 49297) % 233280;
      return value / 233280;
    };
  }
  const rand = seededRandom(11);

  function lerpColor(c1, c2, t) {
    const a = c1.match(/\w\w/g).map((h) => parseInt(h, 16));
    const b = c2.match(/\w\w/g).map((h) => parseInt(h, 16));
    const rgb = a.map((v, i) => Math.round(v + (b[i] - v) * t));
    return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  }

  const FOREST = '1F7A5C';
  const AMETHYST = '6E4E9E';

  const points = [];

  // canopy: dense elliptical cluster, upper 60% of frame
  const canopyCx = W / 2, canopyCy = H * 0.36;
  for (let i = 0; i < 130; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = Math.pow(rand(), 0.5) * 150;
    const x = canopyCx + Math.cos(angle) * radius * 1.05;
    const y = canopyCy + Math.sin(angle) * radius * 0.85;
    points.push({ x, y });
  }

  // trunk: narrow vertical band, lower 35%
  for (let i = 0; i < 26; i++) {
    const x = W / 2 + (rand() - 0.5) * 26;
    const y = H * 0.62 + rand() * (H * 0.32);
    points.push({ x, y });
  }

  let markup = '';

  // a few facet lines among upper canopy points (crystal-lattice nod)
  const upperPoints = points.slice(0, 130);
  for (let i = 0; i < 18; i++) {
    const p1 = upperPoints[Math.floor(rand() * upperPoints.length)];
    const p2 = upperPoints[Math.floor(rand() * upperPoints.length)];
    const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    if (dist < 70) {
      const delay = (0.9 + i * 0.03).toFixed(2);
      markup += `<line class="lattice-line" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" style="animation-delay:${delay}s" />`;
    }
  }

  // dots, colored by vertical position (green near top/canopy -> purple lower/trunk)
  points.forEach((p, i) => {
    const t = Math.min(1, Math.max(0, (p.y - H * 0.12) / (H * 0.78)));
    const color = lerpColor(FOREST, AMETHYST, t);
    const r = 2.4 + rand() * 2.2;
    const delay = (rand() * 0.9).toFixed(2);
    markup += `<circle class="cloud-dot" cx="${p.x}" cy="${p.y}" r="0" style="fill:${color}">
      <animate attributeName="r" from="0" to="${r}" dur="0.5s" begin="${delay}s" fill="freeze" calcMode="spline" keySplines="0.2 0.8 0.2 1" />
      <animate attributeName="opacity" from="0" to="0.9" dur="0.5s" begin="${delay}s" fill="freeze" />
    </circle>`;
  });

  svg.innerHTML = markup;
})();

// ============================================
// SCROLL REVEAL for sections
// ============================================
(function () {
  const sections = document.querySelectorAll('.section');
  if (!('IntersectionObserver' in window) || sections.length === 0) return;

  sections.forEach((s) => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(16px)';
    s.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((s) => observer.observe(s));
})();
