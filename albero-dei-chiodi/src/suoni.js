// Suoni sintetici, spenti finché non li si accende. Colpi di legno e ferro, più vento e fuoco di sottofondo.
const suoni = {
  accesi: false, ctx: null, fondo: null,
  attiva(si) {
    this.accesi = si;
    if (si && !this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (si) { this.ctx.resume(); this.vento(); } else if (this.fondo) { this.fondo.stop(); this.fondo = null; clearInterval(this.crepita); }
    try { localStorage.setItem('chiodi_suoni', si ? '1' : '0'); } catch { /* finestra privata: pazienza */ }
  },
  rumore(sec) { const b = this.ctx.createBuffer(1, this.ctx.sampleRate * sec, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = this.ctx.createBufferSource(); s.buffer = b; return s; },
  colpo(freq, dur, vol, tipo = 'lowpass', q = 1) { // rumore filtrato che si spegne
    if (!this.accesi) return;
    const t = this.ctx.currentTime, s = this.rumore(dur), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    f.type = tipo; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.4), t + dur); f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.ctx.destination); s.start(t);
  },
  nota(freq, dur, vol, tipo = 'triangle', fino = 0) {
    if (!this.accesi) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t); if (fino) o.frequency.exponentialRampToValueAtTime(fino, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + dur);
  },
  vento() {
    if (this.fondo) return;
    const s = this.rumore(4), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain(), l = this.ctx.createOscillator(), lg = this.ctx.createGain();
    s.loop = true; f.type = 'bandpass'; f.frequency.value = 320; f.Q.value = 0.8; g.gain.value = 0.025; l.frequency.value = 0.13; lg.gain.value = 160;
    l.connect(lg).connect(f.frequency); l.start(); s.connect(f).connect(g).connect(this.ctx.destination); s.start(); this.fondo = s;
    this.crepita = setInterval(() => { if (Math.random() > 0.55) this.colpo(2600 + Math.random() * 2000, 0.03, 0.05, 'bandpass', 4); }, 260);
  },
  osso(forza = 1) { this.colpo(1900, 0.05, 0.22 * forza, 'bandpass', 3); this.nota(420 + Math.random() * 120, 0.05, 0.05 * forza); },
  martello() { this.colpo(900, 0.09, 0.4); this.nota(1450, 0.22, 0.05, 'sine', 1380); },
  fendente() { this.colpo(3200, 0.16, 0.14, 'highpass'); },
  carne(f) { this.colpo(260 + f * 20, 0.16 + f * 0.02, 0.4 + f * 0.04); },
  ferro() { this.nota(2100, 0.35, 0.05, 'square', 1900); this.nota(3170, 0.28, 0.03, 'sine'); this.colpo(4000, 0.05, 0.2, 'highpass'); },
  tonfo() { this.nota(82, 0.6, 0.35, 'sine', 38); this.colpo(200, 0.4, 0.5); },
  pagina() { this.colpo(2400, 0.22, 0.07, 'bandpass', 0.7); },
  soffio() { this.colpo(700, 0.5, 0.16, 'bandpass', 0.6); },
  canto() { [294, 349, 330, 294, 262, 294, 220, 247].forEach((f, i) => setTimeout(() => { this.nota(f, 0.9, 0.05, 'sine'); this.nota(f * 2.01, 0.6, 0.012, 'triangle'); }, i * 430)); },
  passo() { this.colpo(420, 0.12, 0.3); this.colpo(1500, 0.06, 0.06, 'bandpass', 2); },
  battito() { this.nota(62, 0.22, 0.4, 'sine', 40); setTimeout(() => this.nota(56, 0.3, 0.3, 'sine', 34), 190); },
  acqua() { this.nota(340, 0.16, 0.09, 'sine', 760); this.colpo(900, 0.2, 0.08, 'bandpass', 2); },
};
