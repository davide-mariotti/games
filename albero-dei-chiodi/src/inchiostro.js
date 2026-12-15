// Strumenti di disegno: tutto il gioco è inchiostro nero, carta e una tinta, generato in SVG.
// Ogni sagoma nasce in tre versioni leggermente diverse che si alternano (classi b0 b1 b2): è la linea che trema.
const caso = (seme) => () => { // mulberry32: stesso seme, stesso disegno
  seme = (seme + 0x6D2B79F5) | 0;
  let t = Math.imul(seme ^ (seme >>> 15), 1 | seme);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const n1 = (v) => Math.round(v * 10) / 10;

// Curva morbida chiusa che passa per i punti (Catmull-Rom). Un punto con terzo valore 1 resta uno spigolo.
function curva(punti, chiusa = true) {
  const N = punti.length, p = (i) => (chiusa ? punti[(i + N) % N] : punti[Math.max(0, Math.min(N - 1, i))]);
  let d = `M${n1(punti[0][0])} ${n1(punti[0][1])}`;
  for (let i = 0; i < (chiusa ? N : N - 1); i++) {
    const [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)], kb = b[2] ? 0 : 1 / 6, kc = c[2] ? 0 : 1 / 6;
    d += `C${n1(b[0] + (c[0] - a[0]) * kb)} ${n1(b[1] + (c[1] - a[1]) * kb)} ${n1(c[0] - (e[0] - b[0]) * kc)} ${n1(c[1] - (e[1] - b[1]) * kc)} ${n1(c[0])} ${n1(c[1])}`;
  }
  return d + (chiusa ? 'Z' : '');
}

// Aggiunge punti lungo i lati e li sposta un poco: il bordo sembra tagliato a mano.
function irregolare(punti, r, forza = 1.2, passo = 14) {
  const out = [];
  punti.forEach((a, i) => {
    const b = punti[(i + 1) % punti.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / passo));
    out.push([a[0] + (r() - 0.5) * forza, a[1] + (r() - 0.5) * forza, a[2]]);
    if (a[2] && b[2]) for (let j = 1; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k + (r() - 0.5) * forza, a[1] + (b[1] - a[1]) * j / k + (r() - 0.5) * forza]);
  });
  return out;
}

// Un segno di sgorbia: sottile alle punte, largo in mezzo. `arco` lo piega.
function taglio(x1, y1, x2, y2, w = 2, arco = 0) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const mx = (x1 + x2) / 2 + nx * arco, my = (y1 + y2) / 2 + ny * arco;
  return `M${n1(x1)} ${n1(y1)}Q${n1(mx + nx * w)} ${n1(my + ny * w)} ${n1(x2)} ${n1(y2)}Q${n1(mx - nx * w)} ${n1(my - ny * w)} ${n1(x1)} ${n1(y1)}Z`;
}

// Fila di tagli paralleli lungo una linea: dà volume alle sagome nere.
function tratteggio(x1, y1, x2, y2, quanti, dx, dy, w, r) {
  let d = '';
  for (let i = 0; i < quanti; i++) {
    const t = quanti === 1 ? 0 : i / (quanti - 1), x = x1 + (x2 - x1) * t + (r() - 0.5) * 3, y = y1 + (y2 - y1) * t + (r() - 0.5) * 3, k = 0.6 + r() * 0.6;
    d += taglio(x, y, x + dx * k, y + dy * k, w * (0.7 + r() * 0.6), (r() - 0.5) * 3);
  }
  return d;
}

// Tre versioni di uno stesso disegno. `fn(r, i)` restituisce l'SVG della versione i.
const tremolo = (seme, fn) => [0, 1, 2].map((i) => `<g class="b b${i}">${fn(caso(seme * 100 + i), i)}</g>`).join('');

// Macchia d'inchiostro: un corpo tondo con qualche lingua che scappa, e gocce allungate verso fuori.
function macchia(x, y, raggio, r, schizzi = 9) {
  const pts = [], N = 26; let lingua = 0;
  for (let i = 0; i < N; i++) {
    lingua = lingua > 0 ? 0 : (r() > 0.74 ? 0.35 + r() * 0.75 : 0);
    const a = i / N * Math.PI * 2, k = raggio * (0.74 + r() * 0.14 + lingua);
    pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k]);
  }
  let d = curva(pts);
  for (let i = 0; i < schizzi; i++) {
    const a = r() * Math.PI * 2, q = raggio * (1.15 + r() * r() * 1.8), s = Math.min(raggio * (0.03 + r() * r() * 0.16), 16), l = s * (1 + r() * 1.4), c = Math.cos(a), n = Math.sin(a), p = (u, v) => [x + c * (q + u) - n * v, y + n * (q + u) + c * v];
    d += curva([p(-l, 0), p(-l * 0.5, -s * 0.8), p(l * 0.4, -s), p(l, 0), p(l * 0.4, s), p(-l * 0.5, s * 0.8)]);
  }
  return d;
}

// Ramo che si divide: alberi della palude, radici, crepe.
function ramo(x, y, ang, lung, spess, r, livelli, out = [], storto = 0.5) {
  const x2 = x + Math.cos(ang) * lung, y2 = y + Math.sin(ang) * lung, nx = -Math.sin(ang), ny = Math.cos(ang), f = spess * 0.66;
  const mx = (x + x2) / 2 + nx * (r() - 0.5) * lung * 0.35, my = (y + y2) / 2 + ny * (r() - 0.5) * lung * 0.35;
  out.push(`M${n1(x + nx * spess)} ${n1(y + ny * spess)}Q${n1(mx + nx * spess * 0.8)} ${n1(my + ny * spess * 0.8)} ${n1(x2 + nx * f)} ${n1(y2 + ny * f)}L${n1(x2 - nx * f)} ${n1(y2 - ny * f)}Q${n1(mx - nx * spess * 0.8)} ${n1(my - ny * spess * 0.8)} ${n1(x - nx * spess)} ${n1(y - ny * spess)}Z`);
  if (livelli > 0) {
    const figli = r() > 0.35 ? 2 : 3;
    for (let i = 0; i < figli; i++) ramo(x2, y2, ang + (i - (figli - 1) / 2) * (0.55 + r() * 0.5) + (r() - 0.5) * storto, lung * (0.58 + r() * 0.24), f, r, livelli - 1, out, storto);
  }
  return out;
}
