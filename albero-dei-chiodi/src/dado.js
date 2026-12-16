// Il dado d'osso: un vero solido a dieci facce che rimbalza in un vassoio di legno, disegnato a inchiostro su canvas.
// Si lancia tenendolo premuto e scuotendolo, trascinandolo, toccandolo o con Invio. Il gesto decide solo come rotola: la cifra è sorteggiata a parte.
const prod = (a, b) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j]));
const applica = (m, v) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const norma = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const vett = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const giro = ([x, y, z], t) => { const c = Math.cos(t), s = Math.sin(t), k = 1 - c; return [[c + x * x * k, x * y * k - z * s, x * z * k + y * s], [y * x * k + z * s, c + y * y * k, y * z * k - x * s], [z * x * k - y * s, z * y * k + x * s, c + z * z * k]]; };

const FACCE = (() => { // trapezoedro pentagonale: due punte e una corona di dieci vertici a zig zag
  const c = 0.1106, h = 1.05, g = Math.PI / 5, anello = (k, z) => [Math.cos(k * g), Math.sin(k * g), z];
  const su = [0, 1, 2, 3, 4].map((j) => [[0, 0, h], anello(2 * j - 1, c), anello(2 * j, -c), anello(2 * j + 1, c)]);
  const giu = [0, 1, 2, 3, 4].map((j) => [[0, 0, -h], anello(2 * j + 2, -c), anello(2 * j + 1, c), anello(2 * j, -c)]);
  const cifre = [1, 7, 3, 9, 5, 0, 6, 2, 8, 4];
  return [...su, ...giu].map((v, i) => {
    const centro = [0, 1, 2].map((k) => (v[0][k] * 0.6 + v[1][k] + v[2][k] * 1.25 + v[3][k]) / 3.85);
    let n = norma(vett(v[1].map((x, k) => x - v[0][k]), v[3].map((x, k) => x - v[0][k]))); if (n[0] * centro[0] + n[1] * centro[1] + n[2] * centro[2] < 0) n = n.map((x) => -x);
    const alto = norma(v[0].map((x, k) => x - centro[k]).map((x, k, d) => x - n[k] * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2])));
    return { v, centro, n, alto, destra: vett(alto, n), cifra: cifre[i] };
  });
})();

const VERTICI = [...new Map(FACCE.flatMap((f) => f.v).map((v) => [v.map((x) => x.toFixed(3)).join(), v])).values()];
const piu = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Un lancio intero, calcolato prima di mostrarlo: corpo rigido, urti con rimbalzo e attrito sul fondo e sulle sponde. x a destra, y verso chi gioca, z in alto; il raggio del dado è 1
function rotola(p, v, w, R, LX, LY) {
  const passi = [], urti = [], dt = 1 / 480, I = 0.34, piani = [[[0, 0, 1], 0], [[1, 0, 0], -LX], [[-1, 0, 0], -LX], [[0, 1, 0], -LY], [[0, -1, 0], -LY]]; let quieto = 0, ultimo = -99;
  for (let i = 0; i < 1300 && quieto < 50; i++) {
    v = [v[0], v[1], v[2] - 36 * dt]; p = piu(p, v, dt); const g = Math.hypot(...w); if (g > 1e-6) R = prod(giro(w.map((x) => x / g), g * dt), R);
    let tocca = false, forza = 0; const r = VERTICI.map((q) => applica(R, q));
    for (const [n, d] of piani) {
      if (punto(p, n) - d > 1.1) continue; let fuori = 0;
      for (const q of r) {
        const giu = d - punto(p, n) - punto(q, n); if (giu <= 0) continue; fuori = Math.max(fuori, giu); tocca ||= n[2] > 0;
        const u = piu(v, vett(w, q)), un = punto(u, n); if (un >= 0) continue;
        const rn = vett(q, n), j = -(un < -1.6 ? 1.44 : 1) * un / (1 + punto(rn, rn) / I); v = piu(v, n, j); w = piu(w, rn, j / I); forza = Math.max(forza, j);
        const s = piu(u, n, -un), m = Math.hypot(...s); if (m < 1e-4) continue; const e = s.map((x) => x / m), re = vett(q, e), a = Math.min(0.32 * j, m / (1 + punto(re, re) / I)); v = piu(v, e, -a); w = piu(w, re, -a / I);
      }
      p = piu(p, n, fuori * 0.5);
    }
    if (tocca) { w = w.map((x) => x * 0.9965); v = [v[0] * 0.9985, v[1] * 0.9985, v[2]]; }
    if (forza > 1.1 && i - ultimo > 14) { urti.push([passi.length, Math.min(1, forza / 9), p[0], p[1]]); ultimo = i; }
    quieto = tocca && Math.hypot(...v) + Math.hypot(...w) < 0.5 ? quieto + 1 : 0;
    if (i % 4 === 0) passi.push([p, R]);
  }
  const faccia = FACCE.reduce((a, f, i) => (applica(R, f.n)[2] > applica(R, FACCE[a].n)[2] ? i : a), 0), su = applica(R, FACCE[faccia].alto);
  return { passi, urti, faccia, piatto: applica(R, FACCE[faccia].n)[2] > 0.985, storto: Math.atan2(su[0], -su[1]) };
}
// il contorno di un mucchio di punti
function guscio(pt) { const l = [...pt].sort((a, b) => a[0] - b[0] || a[1] - b[1]), meta = (q) => { const o = []; for (const c of q) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (c[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (c[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(c); } o.pop(); return o; }; return [...meta(l), ...meta(l.reverse())]; }

class Dado {
  constructor(el, calmo) {
    Object.assign(this, { el, calmo, c: el.querySelector('canvas'), fase: 'fermo', cifre: FACCE.map((f) => f.cifra), segni: [], schegge: [], scossa: 0, lampo: 0, crepa: null, uscita: -1 });
    this.x = this.c.getContext('2d'); this.R = prod(giro([1, 0, 0], -0.5), giro([0, 1, 0], 0.4)); this.p = [0, 1.15, 1.7];
    this.cam = { phi: 0.72, rot: 0, zoom: 1.3, x: 0, y: 0 }; this.verso = { ...this.cam };
    const r = caso(9); this.vene = [...Array(46)].map(() => [r() * 2 - 1, r() * 2 - 1, 0.3 + r() * 1.1]);
    new ResizeObserver(() => this.misura()).observe(this.c); this.misura();
    let da = null; const qui = (e) => { const q = this.c.getBoundingClientRect(); return [e.clientX - q.left, e.clientY - q.top]; };
    el.addEventListener('pointerdown', (e) => { this.fretta = true; if (this.fase !== 'mano') return; da = [...qui(e), performance.now()]; this.presa = this.daSchermo(...qui(e)); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (da && this.fase === 'mano') this.presa = this.daSchermo(...qui(e)); });
    const su = (e) => { if (!da) return; const [x, y, t] = da, q = qui(e), ms = performance.now() - t; da = null; this.presa = null; if (Math.hypot(q[0] - x, q[1] - y) > 12) this.vola([(q[0] - x) / ms * 22, (q[1] - y) / ms * 22]); else if (ms > 220) this.vola(); };
    el.addEventListener('pointerup', su); el.addEventListener('pointercancel', () => { da = null; this.presa = null; });
    el.addEventListener('click', () => this.vola()); // tocco breve o tastiera
  }
  misura() {
    const k = Math.min(2, devicePixelRatio || 1), q = this.c.getBoundingClientRect(); this.w = q.width || 320; this.h = q.height || 220; this.c.width = this.w * k; this.c.height = this.h * k; this.k = k;
    this.U = Math.min(52, this.h * 0.175); this.LX = Math.max(2.2, this.w / 2 / this.U * 0.9); this.LY = this.h / 2 / this.U * 0.95; this.disegna();
  }
  daSchermo(x, y) { const s = this.U * this.cam.zoom * 1.16; return [Math.max(-this.LX + 1, Math.min(this.LX - 1, (x - this.w / 2) / s)), Math.max(-this.LY + 1, Math.min(this.LY - 0.6, ((y - this.h / 2) / s + 1.7 * Math.sin(0.72)) / Math.cos(0.72))), 1.7]; }
  tiro() { // aspetta il lancio e restituisce la cifra
    this.fase = 'mano'; this.uscita = -1; this.crepa = null; this.fretta = false; this.presa = null; this.verso = { phi: 0.72, rot: 0, zoom: 1.3, x: 0, y: 0 }; this.el.classList.add('pronto');
    if (this.calmo) { this.p = [0, 1.15, 1.7]; this.cam = { ...this.verso }; this.disegna(); } else this.gira();
    return new Promise((ok) => { this.ok = ok; });
  }
  vola(mano) {
    if (this.fase !== 'mano') return; this.el.classList.remove('pronto'); this.presa = null;
    const n = this.prossimo ?? Math.floor(Math.random() * 10), m = Math.hypot(...(mano || [0])); this.prossimo = undefined; let t;
    for (let i = 0; i < 45; i++) { // si riprova finché il dado finisce piatto, in un tempo giusto e con la cifra quasi dritta
      const a = Math.random() * 6.283, q = m > 3 ? [mano[0] / m, mano[1] / m] : [Math.cos(a), -0.35 - Math.abs(Math.sin(a))], f = 9 + Math.min(6, m) + Math.random() * 4, g = () => (Math.random() - 0.5) * 22;
      const l = rotola(this.p, [q[0] * f, q[1] * f * 0.8, 1 + Math.random() * 5], [-q[1] * f * 1.1 + g(), q[0] * f * 1.1 + g(), g()], this.R, this.LX, this.LY), buono = l.piatto && l.passi.length > 85 && l.passi.length < 235;
      const voto = (buono ? 0 : 9) + Math.abs(l.storto); if (!t || voto < t.voto) t = { ...l, voto }; if (voto < 0.6) break;
    }
    this.cifre = FACCE.map((f) => f.cifra); const j = this.cifre.indexOf(n); [this.cifre[t.faccia], this.cifre[j]] = [n, this.cifre[t.faccia]]; // la cifra giusta va sulla faccia che resterà in alto
    this.volo = t; this.n = n; this.quando = 0; this.fase = 'volo'; this.fretta = false; this.verso = { phi: 0.72, rot: 0, zoom: 0.94, x: 0, y: -0.45 };
    if (this.calmo) { [this.p, this.R] = t.passi.at(-1); this.posa(); this.cam = { ...this.verso }; this.fase = 'fermo'; this.disegna(); this.ok(n); }
  }
  posa() { // fermo sul legno: la telecamera si abbassa a leggere
    const { faccia, storto } = this.volo; this.fase = 'posa'; this.quando = 0; this.uscita = faccia; this.verso = { phi: 0.2, rot: -storto * 0.8, zoom: 1.75, x: this.p[0], y: this.p[1] };
    if (this.n === 0) { this.macchia(34, 2.6); this.lampo = 1; this.scossa = 12; suoni.tonfo(); } else if (this.n === 1) { this.crepa = Math.random() * 1e5 | 0; this.scossa = 5; suoni.ferro(); } else suoni.osso(1.2);
  }
  macchia(n, k) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = 0.9 + Math.random() * k; this.segni.push([this.p[0] + Math.cos(a) * q, this.p[1] + Math.sin(a) * q, (0.02 + Math.random() * 0.1) * (2.2 - q / (k + 1)), a]); } }
  gira() {
    if (this.vivo) return; this.vivo = true; let prima = performance.now(), rumore = 0;
    const f = (t) => {
      if (!this.el.isConnected) { this.vivo = false; return; } const dt = Math.max(0, Math.min(0.034, (t - prima) / 1000)), s = t / 1000; prima = t; this.quando += dt;
      if (this.fase === 'mano') {
        const giu = !!this.presa, q = this.presa || [0, 1.15 + Math.sin(s * 1.9) * 0.08, 1.7 + Math.sin(s * 2.7) * 0.12], e = 1 - Math.exp(-dt * (giu ? 16 : 7)); this.p = this.p.map((x, i) => x + (q[i] - x) * e + (giu ? (Math.random() - 0.5) * 0.16 : 0));
        this.R = prod(giro(norma(giu ? [Math.sin(s * 31), Math.cos(s * 27), Math.sin(s * 19)] : [0.35, 1, 0.15]), dt * (giu ? 15 : 0.75)), this.R); if (giu && s - rumore > 0.085) { suoni.osso(0.3 + Math.random() * 0.3); rumore = s; }
      } else if (this.fase === 'volo') {
        const v = this.volo, i = Math.min(v.passi.length - 1, Math.floor((this.giunto = (this.giunto || 0) + dt * 120 * (this.fretta ? 4 : 1)))); [this.p, this.R] = v.passi[i];
        while (v.urti[0]?.[0] <= i) { const [, u] = v.urti.shift(); suoni.osso(u); this.scossa = Math.max(this.scossa, u * 9); this.macchia(Math.round(u * 5), 0.5); for (let k = 0; k < 4 + u * 12; k++) { const a = Math.random() * 6.283, l = 1.5 + Math.random() * 5 * u; this.schegge.push([this.p[0] + Math.cos(a) * 0.8, this.p[1] + Math.sin(a) * 0.8, 0.05, Math.cos(a) * l, Math.sin(a) * l, 1.5 + Math.random() * 5 * u, 1]); } this.anello = [this.p[0], this.p[1], 0, u]; }
        this.scia = [4, 8, 13].map((k) => v.passi[i - k]).filter(Boolean); this.verso.x = this.p[0] * 0.3; if (i === v.passi.length - 1) { this.giunto = 0; this.scia = null; this.posa(); }
      } else if (this.fase === 'posa' && this.quando > (this.fretta ? 0.12 : 0.36)) { this.fase = 'fermo'; this.quando = 0; this.ok(this.n); }
      const e = 1 - Math.exp(-dt * 9); for (const k in this.cam) this.cam[k] += (this.verso[k] - this.cam[k]) * e; this.scossa *= Math.exp(-dt * 11); this.lampo = Math.max(0, this.lampo - dt * 8);
      for (const g of this.schegge) { g[0] += g[3] * dt; g[1] += g[4] * dt; g[2] = Math.max(0, g[2] + g[5] * dt); g[5] -= 30 * dt; g[6] -= dt * 2.4; } this.schegge = this.schegge.filter((g) => g[6] > 0); if (this.anello && (this.anello[2] += dt * 3.2) > 1) this.anello = null;
      this.disegna(); if (this.fase === 'fermo' && this.quando > 1) { this.vivo = false; return; } requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  disegna() {
    const { x, U, cam, w, h, LX, LY } = this, st = getComputedStyle(this.el), leggi = (k, d) => st.getPropertyValue(k).trim() || d, tinta = leggi('--tinta', '#7f9a2e'); let osso = leggi('--osso', '#dcdfcb'), ink = leggi('--ink', '#11140f'); if (this.lampo > 0.35) [osso, ink] = [ink, osso];
    const cr = Math.cos(cam.rot), sr = Math.sin(cam.rot), cf = Math.cos(cam.phi), sf = Math.sin(cam.phi), vista = ([a, b, c]) => { const X = a * cr - b * sr, Y = a * sr + b * cr; return [X, Y * cf - c * sf, Y * sf + c * cf]; };
    const sx = (Math.random() - 0.5) * this.scossa, sy = (Math.random() - 0.5) * this.scossa, pr = (q) => { const v = vista([q[0] - cam.x, q[1] - cam.y, q[2]]), s = U * cam.zoom * 9 / (9 - v[2]); return [w / 2 + sx + v[0] * s, h / 2 + sy + v[1] * s, s]; };
    const via = (pt, chiusa = true) => { x.beginPath(); pt.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]))); if (chiusa) x.closePath(); }, riga = (a, b) => { const A = pr(a), B = pr(b); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); };
    x.setTransform(this.k, 0, 0, this.k, 0, 0); x.lineJoin = x.lineCap = 'round'; x.fillStyle = '#0c0e0a'; x.fillRect(0, 0, w, h);
    // il vassoio: fondo di assi, vene del legno, sponde
    via([[-LX, -LY, 0], [LX, -LY, 0], [LX, LY, 0], [-LX, LY, 0]].map(pr)); x.fillStyle = '#20261b'; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(220,223,203,.2)'; x.lineWidth = 1.2; x.beginPath(); for (let a = -LX + 1.15; a < LX; a += 1.15) riga([a, -LY, 0], [a, LY, 0]); x.stroke();
    x.strokeStyle = 'rgba(220,223,203,.1)'; x.beginPath(); for (const [a, b, l] of this.vene) riga([a * LX, b * LY, 0], [a * LX + 0.02, b * LY + l, 0]); x.stroke();
    x.fillStyle = tinta; for (const [a, b, s] of this.segni) { const q = pr([a, b, 0]); x.beginPath(); x.ellipse(q[0], q[1], s * q[2] * 1.3, s * q[2] * cf, 0, 0, 7); x.fill(); } x.restore();
    for (const [a, b] of [[[-LX, -LY], [LX, -LY]], [[-LX, -LY], [-LX, LY]], [[LX, -LY], [LX, LY]]]) { via([pr([...a, 0]), pr([...b, 0]), pr([...b, 0.75]), pr([...a, 0.75])]); x.fillStyle = '#12150f'; x.fill(); x.strokeStyle = 'rgba(220,223,203,.45)'; x.lineWidth = 1.6; x.stroke(); }
    // l'ombra vera: i vertici proiettati sul legno, più larga e più lontana quando il dado è in alto
    const corpo = (p, R) => VERTICI.map((q) => piu(p, applica(R, q))); x.fillStyle = 'rgba(0,0,0,.6)'; via(guscio(corpo(this.p, this.R).map((q) => pr([q[0] + q[2] * 0.28, q[1] + q[2] * 0.12, 0])))); x.fill();
    if (this.anello) { const [a, b, t, u] = this.anello; x.strokeStyle = osso; x.globalAlpha = (1 - t) * 0.6 * u; x.lineWidth = 2.5; via([...Array(22)].map((_, i) => pr([a + Math.cos(i / 22 * 6.283) * (0.9 + t * 2.2 * u), b + Math.sin(i / 22 * 6.283) * (0.9 + t * 2.2 * u), 0]))); x.stroke(); x.globalAlpha = 1; }
    (this.scia || []).forEach(([p, R], i) => { if (Math.hypot(...piu(p, this.p, -1)) < 0.35) return; x.globalAlpha = 0.2 - i * 0.055; x.fillStyle = osso; via(guscio(corpo(p, R).map(pr))); x.fill(); x.globalAlpha = 1; });
    const rr = caso(5);
    FACCE.forEach((f, i) => {
      const c = piu(this.p, applica(this.R, f.centro)), n = vista(applica(this.R, f.n)), vc = vista([c[0] - cam.x, c[1] - cam.y, c[2]]); if (n[0] * -vc[0] + n[1] * -vc[1] + n[2] * (9 - vc[2]) <= 0.12) return;
      const pt = f.v.map((v) => pr(piu(this.p, applica(this.R, v)))), [px, py, R] = pr(c), su = i === this.uscita; via(pt); x.fillStyle = su ? tinta : osso; x.fill();
      const buio = Math.max(0, Math.min(1, 0.95 - (n[0] * -0.4 + n[1] * -0.5 + n[2] * 0.78))); // più la faccia è girata via dalla luce, più è fitto il tratteggio
      if (buio > 0.1) { x.save(); x.clip(); x.strokeStyle = ink; x.lineWidth = 0.7 + buio * 1.9; const a = 0.7 + n[0] * 0.5, ca = Math.cos(a), sa = Math.sin(a); x.beginPath(); for (let d = -R * 1.5; d < R * 1.5; d += 9 - buio * 6.2) { const j = (rr() - 0.5) * 2; x.moveTo(px - ca * R * 1.6 - sa * (d + j), py - sa * R * 1.6 + ca * (d + j)); x.lineTo(px + ca * R * 1.6 - sa * d, py + sa * R * 1.6 + ca * d); } x.stroke(); x.restore(); via(pt); }
      x.strokeStyle = ink; x.lineWidth = 2.4; x.stroke(); if (n[2] < 0.16) return;
      const u = vista(applica(this.R, f.destra)), a = vista(applica(this.R, f.alto)), cifra = this.cifre[i]; x.save(); x.transform(u[0], u[1], -a[0], -a[1], px, py); x.font = `${R * 0.78}px "IM Fell English", serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.lineWidth = R * 0.14; x.strokeStyle = su ? tinta : osso; x.strokeText(cifra, 0, 0); x.fillStyle = ink; x.fillText(cifra, 0, R * 0.02); if (cifra === 6 || cifra === 9) x.fillRect(-R * 0.16, R * 0.34, R * 0.32, 2.4); x.restore();
      if (su && this.crepa !== null) { x.save(); via(pt); x.clip(); x.translate(px, py); x.fillStyle = ink; x.fill(new Path2D(ramo(-R * 0.7, -R * 0.5, 0.6, R * 0.44, 2.4, caso(this.crepa), 3).join(''))); x.restore(); }
    });
    x.strokeStyle = osso; x.lineWidth = 2; for (const g of this.schegge) { const A = pr(g), B = pr([g[0] - g[3] * 0.035, g[1] - g[4] * 0.035, g[2]]); x.globalAlpha = Math.max(0, g[6]); x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke(); } x.globalAlpha = 1;
  }
}
