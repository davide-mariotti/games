// Il dado d'osso: un vero solido a dieci facce, disegnato a inchiostro su canvas. Si lancia trascinando, toccando o con Invio.
// Il gesto decide solo come rotola: la cifra è sorteggiata a parte.
const prod = (a, b) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j]));
const trasp = (m) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => m[j][i]));
const applica = (m, v) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const norma = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const vett = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const giro = ([x, y, z], t) => { const c = Math.cos(t), s = Math.sin(t), k = 1 - c; return [[c + x * x * k, x * y * k - z * s, x * z * k + y * s], [y * x * k + z * s, c + y * y * k, y * z * k - x * s], [z * x * k - y * s, z * y * k + x * s, c + z * z * k]]; };
const asseAngolo = (m) => { // da matrice a (asse, angolo)
  const t = Math.acos(Math.max(-1, Math.min(1, (m[0][0] + m[1][1] + m[2][2] - 1) / 2)));
  if (t < 1e-4) return [[0, 0, 1], 0];
  if (t > Math.PI - 1e-3) { const i = [0, 1, 2].reduce((a, b) => (m[b][b] > m[a][a] ? b : a)), e = [0, 1, 2].map((j) => (m[i][j] + (i === j ? 1 : 0))); return [norma(e), t]; }
  return [norma([m[2][1] - m[1][2], m[0][2] - m[2][0], m[1][0] - m[0][1]]), t];
};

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

class Dado {
  constructor(bottone, calmo) {
    this.el = bottone; this.calmo = calmo; this.c = bottone.querySelector('canvas'); this.x = this.c.getContext('2d');
    this.R = prod(giro([1, 0, 0], -0.5), giro([0, 1, 0], 0.4)); this.segni = []; this.alto = 0; this.crepa = null; this.attivo = false;
    addEventListener('resize', () => this.misura()); this.misura(); this.p = [this.w / 2, this.h / 2];
    let da = null;
    bottone.addEventListener('pointerdown', (e) => { if (this.attivo) da = [e.clientX, e.clientY, performance.now()]; });
    bottone.addEventListener('pointermove', (e) => { if (da && this.attivo) { const q = this.c.getBoundingClientRect(); this.p = [e.clientX - q.left, e.clientY - q.top]; this.R = prod(giro(norma([-e.movementY, e.movementX, 0.2]), 0.12), this.R); this.disegna(); } });
    addEventListener('pointerup', (e) => { if (!da) return; const dt = Math.max(30, performance.now() - da[2]), v = [(e.clientX - da[0]) / dt * 1000, (e.clientY - da[1]) / dt * 1000]; const mosso = Math.hypot(e.clientX - da[0], e.clientY - da[1]) > 12; da = null; if (mosso) this.vola(v); });
    bottone.addEventListener('click', () => this.vola()); // tocco o tastiera
  }
  misura() { const k = Math.min(2, devicePixelRatio || 1), q = this.c.getBoundingClientRect(); this.w = q.width || 320; this.h = q.height || 190; this.c.width = this.w * k; this.c.height = this.h * k; this.x.setTransform(k, 0, 0, k, 0, 0); this.r = Math.min(70, this.h * 0.33); if (!this.attivo || !this.p) this.p = [this.w / 2, this.h / 2]; this.disegna(); }
  tiro() { this.attivo = true; this.segni = []; this.crepa = null; this.uscita = null; this.p = [this.w / 2, this.h / 2]; this.el.classList.add('pronto'); this.dondola(); return new Promise((ok) => { this.ok = ok; }); }
  dondola() { if (this.calmo) { this.disegna(); return; } const b = this.R, t0 = performance.now(), f = (t) => { if (!this.attivo) return; const s = (t - t0) / 1000; this.R = prod(giro(norma([0.4, 1, 0.1]), Math.sin(s * 1.7) * 0.22), b); this.alto = 0.12 + Math.sin(s * 3.4) * 0.12; this.disegna(); this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f); }
  vola(v) {
    if (!this.attivo) return;
    this.attivo = false; this.el.classList.remove('pronto'); cancelAnimationFrame(this.raf);
    const n = this.prossimo ?? Math.floor(Math.random() * 10), faccia = FACCE.find((f) => f.cifra === n);
    this.prossimo = undefined;
    // in tavola la faccia guarda chi gioca, con la cifra dritta e un filo di sbieco
    const meta = prod(giro([0, 0, 1], (Math.random() - 0.5) * 0.36), prod(giro(norma([1, 0.4, 0]), 0.1), [faccia.destra, faccia.alto.map((x) => -x), faccia.n]));
    const fine = () => { this.R = meta; this.uscita = faccia; this.alto = 0; if (n === 0) this.schizzo(26, 1.5); else if (n === 1) this.crepa = Math.random() * 1e5 | 0; this.disegna(); suoni.osso(1.2); this.ok(n); };
    if (this.calmo) { this.p = [this.w / 2, this.h / 2]; fine(); return; }
    if (!v || Math.hypot(...v) < 200) { const a = Math.random() * Math.PI * 2; v = [Math.cos(a) * 900, Math.sin(a) * 500]; }
    const m = Math.hypot(...v), k = Math.min(1500, Math.max(650, m)) / m; let vx = v[0] * k, vy = v[1] * k, vz = 5.2, t0 = performance.now(), prima = t0, posa = null;
    const passo = (t) => {
      const dt = Math.min(0.032, (t - prima) / 1000); prima = t; const r = this.r * 0.95;
      if (!posa) {
        this.p[0] += vx * dt; this.p[1] += vy * dt; this.alto += vz * dt; vz -= 21 * dt;
        let urto = 0;
        if (this.alto < 0) { this.alto = 0; if (vz < -1.2) { urto = Math.min(1, -vz / 5); vz *= -0.52; vx += (Math.random() - 0.5) * 160; } else vz = 0; }
        if (this.p[0] < r || this.p[0] > this.w - r) { this.p[0] = Math.max(r, Math.min(this.w - r, this.p[0])); vx *= -0.72; urto = 0.8; }
        if (this.p[1] < r || this.p[1] > this.h - r) { this.p[1] = Math.max(r, Math.min(this.h - r, this.p[1])); vy *= -0.72; urto = 0.8; }
        if (urto) { suoni.osso(urto); this.schizzo(Math.round(urto * 4), 0.6); }
        const f = Math.exp(-(this.alto > 0 ? 0.5 : 2.6) * dt); vx *= f; vy *= f;
        const q = Math.hypot(vx, vy); this.R = prod(giro(norma([-vy, vx, 60]), q / this.r * dt * 1.15 + 0.01), this.R);
        if (q < 150 && this.alto === 0) { const [a, g] = asseAngolo(prod(meta, trasp(this.R))); posa = { a, g, da: this.R, t, p: [...this.p] }; }
      } else {
        const s = Math.min(1, (t - posa.t) / 420), e = 1 - (1 - s) ** 3 * Math.cos(s * 4.2); // si ribalta e si assesta
        this.R = prod(giro(posa.a, posa.g * e), posa.da); this.alto = Math.sin(s * Math.PI) * 0.35;
        this.p = [posa.p[0] + (this.w / 2 - posa.p[0]) * s * s * 0.5, posa.p[1] + (this.h / 2 - posa.p[1]) * s * s * 0.6];
        if (s === 1) { fine(); return; }
      }
      this.disegna(); requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  schizzo(n, k) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = this.r * (0.9 + Math.random() * k * 1.3); this.segni.push([this.p[0] + Math.cos(a) * q, this.p[1] + Math.sin(a) * q * 0.8 + this.r * 0.3, 0.6 + Math.random() * 3.4 * k, a]); } }
  disegna() {
    const { x, r } = this, stile = getComputedStyle(this.el), osso = stile.getPropertyValue('--osso') || '#dcdfcb', ink = stile.getPropertyValue('--ink') || '#11140f', tinta = stile.getPropertyValue('--tinta') || '#7f9a2e';
    x.clearRect(0, 0, this.w, this.h);
    x.fillStyle = tinta; for (const [sx, sy, s, a] of this.segni) { x.beginPath(); x.ellipse(sx, sy, s * 1.7, s, a, 0, 7); x.fill(); }
    const [px, py0] = this.p, py = py0 - this.alto * r * 0.9, R = r * (1 + this.alto * 0.16);
    x.fillStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.ellipse(px, py0 + r * 0.72, r * (1.0 - this.alto * 0.14), r * (0.3 - this.alto * 0.05), 0, 0, 7); x.fill();
    const caso2 = caso(5); x.lineJoin = 'round';
    for (const f of FACCE) {
      const n = applica(this.R, f.n); if (n[2] <= 0.02) continue;
      const pt = f.v.map((v) => { const q = applica(this.R, v); return [px + q[0] * R, py + q[1] * R]; });
      const traccia = () => { x.beginPath(); pt.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); };
      traccia(); x.fillStyle = f === this.uscita ? tinta : osso; x.fill();
      // più la faccia è girata via dalla luce, più è fitto il tratteggio
      const buio = Math.max(0, Math.min(1, 0.92 - (n[0] * -0.35 + n[1] * -0.55 + n[2] * 0.76)));
      if (buio > 0.1) {
        x.save(); traccia(); x.clip(); x.strokeStyle = ink; const passoT = 9 - buio * 6.2, a = 0.7 + n[0] * 0.5; x.lineWidth = 0.7 + buio * 1.9;
        const ca = Math.cos(a), sa = Math.sin(a); x.beginPath();
        for (let d = -R * 1.5; d < R * 1.5; d += passoT) { const j = (caso2() - 0.5) * 2; x.moveTo(px + ca * -R * 1.6 - sa * (d + j), py + sa * -R * 1.6 + ca * (d + j)); x.lineTo(px + ca * R * 1.6 - sa * d, py + sa * R * 1.6 + ca * d); }
        x.stroke(); x.restore();
      }
      traccia(); x.strokeStyle = ink; x.lineWidth = 2.4; x.stroke();
      if (n[2] > 0.25) {
        const u = applica(this.R, f.destra), w = applica(this.R, f.alto), q = applica(this.R, f.centro);
        x.save(); x.transform(u[0], u[1], -w[0], -w[1], px + q[0] * R, py + q[1] * R);
        x.font = `${R * 0.62}px "IM Fell English", serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.lineWidth = R * 0.14; x.strokeStyle = f === this.uscita ? tinta : osso; x.strokeText(f.cifra, 0, 0); x.fillStyle = ink; x.fillText(f.cifra, 0, R * 0.02);
        if (f.cifra === 6 || f.cifra === 9) x.fillRect(-R * 0.13, R * 0.27, R * 0.26, 2);
        x.restore();
      }
    }
    if (this.crepa !== null) { const q = caso(this.crepa); x.save(); x.translate(px, py); x.fillStyle = ink; x.fill(new Path2D(ramo(-R * 0.75, -R * 0.45, 0.55, R * 0.42, 2.6, q, 3).join(''))); x.restore(); }
  }
}
