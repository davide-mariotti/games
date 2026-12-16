// Lo scontro: due figure con le molle, un dado per round, la pagina che si macchia.

// Cosa sta per fare l'altro, e come rispondi: quanto fai e quanto prendi. Contro chi è in guardia si picchia, contro chi prende slancio ci si copre, con chi si scopre si rischia
const MODI = {
  guardia: { picchia: [1, 1], rischia: [1.4, 1.8], coperto: [0.35, 0.7] },
  slancio: { picchia: [0.9, 1.8], rischia: [1.3, 2.8], coperto: [0.5, 0.4] },
  scoperto: { picchia: [1.1, 0.8], rischia: [1.8, 0.9], coperto: [0.35, 0.6] },
};
const mossaNuova = () => { const r = Math.random(); return r < 0.4 ? 'guardia' : r < 0.7 ? 'slancio' : 'scoperto'; };
const medie = (gap, modo, mossa, scudo) => [0, 1].map((k) => Math.round([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].reduce((a, n) => a + esitoRound(gap, n, modo, mossa, scudo)[k], 0) / 10)); // quello che succede di solito
// gap = tuo Attacco - Attacco del nemico; n = cifra del dado (lo 0 vale 10); scudo = danni in meno a colpo, ma uno passa sempre. Restituisce [Vita persa dal nemico, Vita persa da te].
function esitoRound(gap, n, modo = 'picchia', mossa = 'guardia', scudo = 0) {
  const [fai, prendi] = MODI[mossa][modo];
  const dado = n === 0 ? 10 : n, tot = dado + Math.max(-12, Math.min(12, gap)) / 2;
  const preso = dado === 10 ? 0 : Math.round(Math.max(0, Math.min(8, Math.round((11 - tot) * 0.45))) * prendi);
  return [Math.max(0, Math.round(tot * 1.1 * fai)), preso > 1 ? Math.max(1, preso - scudo) : preso];
}

// Chi c'è di fronte: figura, posizione e grandezza sul palco
const AVVERSARI = { fosso: [FOSSO, 915, 133, 1.25], sverre: [SVERRE, 905, 148, 1.2], cane: [CANE, 900, 163, 1.15], capo: [CAPO, 955, 73, 1.45], rospo: [ROSPO, 980, 103, 1.35], ebbe: [EBBE, 950, 43, 1.55], holm: [HOLM, 930, 124, 1.3], lavandaia: [LAVANDAIA, 935, 115, 1.32] };

class Scontro { // opz: chi (chiave di AVVERSARI), zuffa (pugni, nessuno muore), finta (allenamento), buio (la lampada si spegne a metà), spenta (buio da subito), dove (la scena di sfondo)
  constructor(palco, macchie, eroe, nemico, calmo, opz = {}) {
    Object.assign(this, { palco, macchie, eroe, nemico, calmo, opz, fretta: 1, gelo: 0, seme: 1 });
    const [figN, nx, ny, nk] = AVVERSARI[opz.chi]; this.posto = [nx, ny, nk]; palco.classList.toggle('buio', !!opz.spenta);
    this.r = caso(77);
    palco.innerHTML = `<svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid meet" class="intera" aria-hidden="true"><g id="camera">${disegnaScena(opz.dove || (opz.zuffa ? 'strada' : 'arena'))}<g id="pozze"></g><g id="ombraF"></g>
      <g id="gN" transform="translate(${nx} ${ny}) scale(${-nk} ${nk})"><g></g></g><g id="gE" transform="translate(95 148) scale(1.2)"><g></g></g><g id="effetti"></g>${opz.zuffa || opz.dove ? '' : disegnaScena('arenaDavanti')}</g></svg>
      <div class="barre"><div class="barra"><b></b><span><i></i></span><em></em></div><div class="barra nemico"><b></b><span><i></i></span><em></em></div></div>`;
    this.svg = palco.querySelector('svg'); this.camera = palco.querySelector('#camera'); this.fx = palco.querySelector('#effetti'); this.pozze = palco.querySelector('#pozze');
    this.fE = new Figura(opz.zuffa ? HALDEN_DISARMATO : HALDEN, palco.querySelector('#gE g')); this.fN = new Figura(figN, palco.querySelector('#gN g'));
    this.barre = [...palco.querySelectorAll('.barra')]; this.barre[0].querySelector('b').textContent = eroe.nome; this.barre[1].querySelector('b').textContent = nemico.nome;
    this.aggiorna(); this.onTocco = () => { this.fretta = 3.2; }; palco.addEventListener('pointerdown', this.onTocco);
    let prima = performance.now(); this.vivo = true; this.t = 0;
    if (calmo) { this.fE.subito('fermo'); this.fN.subito('fermo'); return; }
    const giro = (t) => {
      if (!this.vivo) return; let dt = Math.min(0.033, (t - prima) / 1000) * this.fretta; prima = t;
      if (this.gelo > 0) { this.gelo -= dt; dt *= 0.04; }
      this.t += dt; const k = Math.max(1, Math.ceil(dt / 0.008)); for (let i = 0; i < k; i++) { this.fE.passo(dt / k, this.t); this.fN.passo(dt / k, this.t); } // passi piccoli: le molle dure restano stabili
      requestAnimationFrame(giro);
    };
    requestAnimationFrame(giro);
  }
  aspetta(ms) { return this.calmo ? Promise.resolve() : new Promise((ok) => { let resta = ms, t0 = performance.now(); const f = (t) => { resta -= (t - t0) * this.fretta; t0 = t; if (resta <= 0) ok(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }); }
  aggiorna() { [this.eroe, this.nemico].forEach((c, i) => { const b = this.barre[i]; b.querySelector('i').style.transform = `scaleX(${Math.max(0, c.vita) / c.max})`; b.querySelector('em').textContent = Math.max(0, c.vita); b.classList.toggle('poca', c.vita <= c.max / 3); }); }
  riposo(fig, c) { if (c.vita > 0) { const p = c.vita <= c.max / 3 ? 'stanco' : 'fermo'; if (this.calmo) fig.subito(p); else fig.posa(p, 110, 14); } }
  anima(el, fotogrammi, ms, altro = {}) { return this.calmo ? null : el.animate(fotogrammi, { duration: ms / Math.min(this.fretta, 2), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards', ...altro }); }

  annuncia(mossa) { const p = { guardia: 'fermo', slancio: 'carica', scoperto: 'ferito' }[mossa]; if (this.calmo) this.fN.subito(p); else this.fN.posa(p, 70, 11); } // si vede prima che cosa sta per fare
  async round(n, modo, mossa) {
    this.fretta = 1; const [dN, dE] = esitoRound(this.eroe.attacco - this.nemico.attacco, n, modo, mossa, this.eroe.scudo);
    const mio = () => this.attacco(this.fE, this.fN, this.nemico, dN, 1), suo = () => this.attacco(this.fN, this.fE, this.eroe, dE, -1);
    const primo = dN >= dE ? mio : suo, secondo = dN >= dE ? suo : mio;
    await primo(); if (this.nemico.vita > 0 && this.eroe.vita > 0 && (dN >= dE ? dE : dN) > 0) await secondo();
    if (this.opz.buio && !this.palco.classList.contains('buio') && this.nemico.vita > 0 && this.nemico.vita <= this.nemico.max / 2) { this.palco.classList.add('buio'); suoni.ferro(); this.scossa(8); this.spenta = true; await this.aspetta(500); }
    await this.aspetta(160); return [dN, dE];
  }
  async attacco(a, b, c, danno, verso) {
    if (!this.calmo) { a.posa('carica', 150, 15); b.posa('parata', 60, 12); } await this.aspetta(300);
    suoni.fendente(); if (!this.calmo) a.posa('colpo', 900, 40); await this.aspetta(105);
    const x = verso > 0 ? 590 : 330, y = verso > 0 ? 300 : 290;
    if (danno === 0) { suoni.ferro(); this.scintille(x, y); this.scossa(5); if (!this.calmo) { a.posa('parata', 300, 18); b.posa('parata', 300, 14); } await this.aspetta(380); } else {
      c.vita = Math.max(0, c.vita - danno); if (!this.calmo) b.posa('ferito', 420, 15); suoni.carne(danno);
      this.pennellata(x, y, verso, danno); this.schizza(x, y, verso, danno); this.numero(x, y - 110, danno); this.scossa(4 + danno * 2.2); this.aggiorna();
      if (danno >= 8 && !this.calmo) { this.gelo = 0.15; this.palco.classList.add('negativo'); await this.aspetta(150); this.palco.classList.remove('negativo'); suoni.tonfo(); this.anima(this.camera, [{ transform: 'scale(1.07)' }, { transform: 'scale(1)' }], 420); }
      await this.aspetta(330);
    }
    this.riposo(a, verso > 0 ? this.eroe : this.nemico); this.riposo(b, c); await this.aspetta(230);
  }
  nodo(d, f, dove = this.fx) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('style', `fill:${f};transform-box:fill-box;transform-origin:center`); dove.append(p); return p; }
  scossa(q) { const r = () => `${(Math.random() - 0.5) * q * 2}px,${(Math.random() - 0.5) * q}px`; this.anima(this.svg, [{ translate: r() }, { translate: r() }, { translate: r() }, { translate: r() }, { translate: '0 0' }].map((k) => ({ transform: `translate(${k.translate === '0 0' ? '0,0' : k.translate})` })), 260, { easing: 'linear' }); }
  pennellata(x, y, verso, danno) { // il gancio lascia una pennellata larga, i denti tre unghiate, i pugni una botta
    if (this.opz.zuffa) { const p = this.nodo(macchia(x, y, 34 + danno * 6, this.r, 11), 'var(--carta)'), an = this.anima(p, [{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: 0.4 }, { transform: 'scale(1)', opacity: 0 }], 340); p.style.stroke = 'var(--ink)'; p.style.strokeWidth = 6; if (an) an.onfinish = () => p.remove(); else p.remove(); return; }
    const l = 125 + danno * 15, w = 10 + danno * 2.4, pezzi = [];
    if (verso > 0) { pezzi.push([taglio(x - l, y - l * 0.75, x + l, y + l * 0.6, w, -60), 'var(--ink)']); let setole = ''; for (let q = 0; q < 4; q++) setole += taglio(x - l * (0.7 - q * 0.1), y - l * 0.6 + q * 13, x + l * (0.8 - q * 0.12), y + l * 0.45 + q * 9, 1.8, -58 + q * 5); pezzi.push([setole, 'var(--carta)']); }
    else pezzi.push([[-1, 0, 1].map((q) => taglio(x + l * 0.75 + q * 34, y - l * 0.7 + q * 14, x - l * 0.75 + q * 34, y + l * 0.65 + q * 14, w * 0.55, 34)).join(''), 'var(--ink)']);
    for (const [d, f] of pezzi) {
      const p = this.nodo(d, f); if (f === 'var(--ink)') { p.style.stroke = 'var(--carta)'; p.style.strokeWidth = 5; p.style.paintOrder = 'stroke'; }
      const an = this.anima(p, [{ opacity: 1, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, clipPath: 'inset(0 0 0% 0)', offset: 0.22 }, { opacity: 1, clipPath: 'inset(0 0 0% 0)', offset: 0.62 }, { opacity: 1, clipPath: 'inset(100% 0 0% 0)' }], 420, { easing: 'linear' });
      if (an) an.onfinish = () => p.remove(); else p.remove();
    }
  }
  schizza(x, y, verso, danno) {
    const col = this.opz.zuffa ? 'var(--carta)' : verso > 0 ? 'var(--tinta)' : 'var(--ink)', r = this.r;
    for (let i = 0; i < 4 + danno; i++) { // gocce in volo
      const s = 2.5 + r() * (3 + danno * 0.8), p = this.nodo(curva([[x - s, y], [x, y - s], [x + s * 1.6, y], [x, y + s]]), col), dx = verso * (40 + r() * 190), su = -40 - r() * 130;
      const an = this.anima(p, [{ transform: 'translate(0,0)' }, { transform: `translate(${dx * 0.6}px,${su}px)`, offset: 0.4, easing: 'ease-in' }, { transform: `translate(${dx}px,${240 - y + 290 + r() * 60}px)` }], 520 + r() * 260, { easing: 'ease-out' }); if (an) an.onfinish = () => p.remove(); else p.remove();
    }
    if (this.opz.zuffa) return; // fango, niente sangue
    const pozza = this.nodo(macchia(x + verso * (30 + r() * 130), 528 + r() * 46, 7 + danno * 1.7, r, 5), verso > 0 ? 'var(--tinta)' : 'var(--carta)', this.pozze); pozza.style.transform = 'scaleY(.45)'; this.anima(pozza, [{ transform: 'scale(0)' }, { transform: 'scale(0)', offset: 0.5 }, { transform: 'scale(1,.45)' }], 820);
    if (danno >= 4) { // la macchia esce dal disegno e resta sulla pagina
      const q = 40 + danno * 11, d = document.createElement('div'); const largo = innerWidth >= 900; d.style.cssText = `left:${largo ? 60 + r() * 38 : 4 + r() * 92}%;top:${largo ? 40 + r() * 55 : 62 + r() * 34}%;width:${q * 3}px;height:${q * 3}px`;
      d.innerHTML = `<svg viewBox="-150 -150 300 300"><path d="${macchia(0, 0, 50, r, 12)}" fill="${verso > 0 ? 'var(--tinta)' : 'var(--sangue)'}"/></svg>`; this.macchie.append(d); this.anima(d, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.06)', opacity: 1, offset: 0.6 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 320);
    }
  }
  scintille(x, y) { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + Math.random() * 0.3, l = 40 + Math.random() * 70, p = this.nodo(taglio(x + Math.cos(a) * 18, y + Math.sin(a) * 18, x + Math.cos(a) * l, y + Math.sin(a) * l, 4), 'var(--ink)'), an = this.anima(p, [{ opacity: 1, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)', offset: 0.4 }, { opacity: 0, transform: `translate(${Math.cos(a) * 50}px,${Math.sin(a) * 50}px) scale(.6)` }], 380); if (an) an.onfinish = () => p.remove(); else p.remove(); } }
  numero(x, y, n) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.textContent = `−${n}`; t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', 'numero'); t.style.fontSize = `${62 + n * 6}px`; this.fx.append(t); const an = this.anima(t, [{ transform: 'translateY(30px) scale(.4)', opacity: 0 }, { transform: 'translateY(-8px) scale(1.12)', opacity: 1, offset: 0.25 }, { transform: 'translateY(0) scale(1)', opacity: 1, offset: 0.7 }, { transform: 'translateY(-50px)', opacity: 0 }], 900); if (an) an.onfinish = () => t.remove(); else setTimeout(() => t.remove(), 900); }

  async finale() {
    const vinto = this.nemico.vita <= 0, cade = vinto ? this.fN : this.fE; this.fretta = 1; if (this.calmo) cade.subito('terra'); else cade.posa('terra', 46, 9);
    await this.aspetta(420); suoni.tonfo(); this.scossa(12); await this.aspetta(620);
    if (this.opz.zuffa || this.opz.finta) { if (vinto) this.fE.posa('stanco', 90, 13); return vinto; }
    if (vinto) { // la bestia si scioglie in inchiostro
      const g = this.palco.querySelector('#gN'), [x, y] = [720, 512], p = this.nodo(macchia(x, y, 120, this.r, 14), 'var(--ink)', this.pozze); this.anima(p, [{ transform: 'scale(0,.1)' }, { transform: 'scale(1.5,.34)' }], 1500); if (this.calmo) p.style.transform = 'scale(1.5,.34)';
      const t0 = performance.now(); await new Promise((ok) => { const f = (t) => { const k = this.calmo ? 1 : Math.min(1, (t - t0) / 1300), e = k * k; const [nx, ny, nk] = this.posto; g.setAttribute('transform', `translate(${nx} ${ny + (508 - ny) * e}) scale(${-nk - e * 0.25} ${nk * (1 - e) + 0.001})`); if (k < 1) requestAnimationFrame(f); else ok(); }; requestAnimationFrame(f); });
      g.remove(); this.fE.posa('stanco', 90, 13);
    } else { const i = document.createElement('div'); i.className = 'inondazione'; document.body.append(i); this.anima(i, [{ clipPath: 'circle(0% at 25% 30%)' }, { clipPath: 'circle(150% at 25% 30%)' }], 1300, { easing: 'ease-in' }); await this.aspetta(1350); setTimeout(() => i.animate([{ opacity: 1 }, { opacity: 0 }], 900).onfinish = () => i.remove(), 300); }
    return vinto;
  }
  chiudi() { this.vivo = false; this.palco.classList.remove('buio'); this.palco.removeEventListener('pointerdown', this.onTocco); [...this.macchie.children].forEach((d) => { d.animate([{ opacity: 1 }, { opacity: 0 }], 1600).onfinish = () => d.remove(); }); }
}
