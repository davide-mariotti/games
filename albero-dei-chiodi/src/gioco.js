// Il giro del gioco: copertina, nome, due tiri, rapporto, sezioni, scontro.
const T = window.TESTI, UI = T.interfaccia, $ = (q, d = document) => d.querySelector(q);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const palco = $('#palco'), pagina = $('#pagina'), macchie = $('#macchie'), testata = $('#testata');
const stato = { nome: 'Halden', attacco: 0, vita: 0, max: 0, rami: 0, inizio: null };
let scontro = null;

const paragrafi = (t) => t.split('\n\n').map((p) => `<p>${esc(p).replaceAll('{nome}', esc(stato.nome))}</p>`).join('');
const CHIODO = '<svg class="chiodo" viewBox="0 0 64 24" aria-hidden="true"><path class="legno" d="M0 3L9 1L7 8L10 13L6 18L9 23L0 22Z"/><path class="ferro" d="M6 12Q26 8.6 50 9.4L50 3.5Q57 4 58 12Q57 20 50 20.5L50 14.6Q26 15.4 6 12Z"/></svg>';
const bottone = (testo, n = '', i = 0) => `<button type="button" class="scelta" data-i="${i}">${CHIODO}<span>${esc(testo)}</span>${n ? `<b>${esc(n)}</b>` : ''}</button>`;

function mostraTestata() {
  testata.innerHTML = stato.vita ? `<b>${esc(stato.nome)}</b><span>${UI.attacco} ${stato.attacco}</span><span>${UI.vita} ${stato.vita}</span><span>${UI.rami} ${stato.rami}</span>` : `<b>${esc(UI.titolo)}</b>`;
  testata.insertAdjacentHTML('beforeend', `<button type="button" id="suoni" aria-pressed="${suoni.accesi}">${suoni.accesi ? UI.suoniOn : UI.suoniOff}</button>`);
  $('#suoni').onclick = () => { suoni.attiva(!suoni.accesi); mostraTestata(); };
}

// Il disegno compare a pennellate: strisce del colore della pagina che si ritirano.
function scena(nome, notte = true) {
  document.body.classList.toggle('giorno', !notte);
  if (palco.dataset.scena === nome) return;
  palco.dataset.scena = nome;
  const r = caso(nome.length * 7 + 3); let velo = '';
  for (let i = 0; i < 13; i++) { const y = -30 + i * 52, p = [[-60, y, S], [1060, y + (r() - 0.5) * 26, S], [1090, y + 34, S], [1060, y + 66 + r() * 18, S], [-60, y + 64, S]]; velo += `<path style="animation-delay:${(r() * 0.42).toFixed(2)}s" d="${curva(irregolare(p, r, 12, 46))}"/>`; }
  palco.innerHTML = `<svg viewBox="0 0 1000 625" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${disegnaScena(nome)}<g class="velo">${calmo ? '' : velo}</g></svg>`;
  setTimeout(() => $('.velo', palco)?.remove(), 1700);
}

// Gli strati seguono il puntatore, o il telefono che si inclina.
if (!calmo) {
  let mx = 0, my = 0, x = 0, y = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  addEventListener('deviceorientation', (e) => { if (e.gamma !== null) { mx = Math.max(-0.5, Math.min(0.5, e.gamma / 50)); my = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60)); } });
  const giro = () => { if (Math.abs(mx - x) + Math.abs(my - y) > 0.002) { x += (mx - x) * 0.07; y += (my - y) * 0.07; for (const g of palco.querySelectorAll('[data-strato]')) g.style.transform = `translate(${(-x * 46 * g.dataset.strato).toFixed(1)}px,${(-y * 24 * g.dataset.strato).toFixed(1)}px)`; } requestAnimationFrame(giro); };
  giro();
  // Scintille e polvere nell'aria, sopra al disegno
  const c = $('#aria'), k = c.getContext('2d'), gr = [...Array(26)].map(() => ({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, s: 0.8 + Math.random() * 2.2, f: Math.random() * 6 })); let prima = 0;
  const aria = (t) => {
    const dt = Math.min(0.05, (t - prima) / 1000); prima = t; const q = palco.getBoundingClientRect(); if (c.width !== Math.round(q.width)) { c.width = q.width; c.height = q.height; } else k.clearRect(0, 0, c.width, c.height);
    const fuoco = ['fuoco', 'brack', 'titolo', 'banco', 'arena', 'stretta'].includes(palco.dataset.scena); k.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(fuoco ? '--tinta' : '--ink');
    for (const p of gr) { p.y -= p.v * dt * (fuoco ? 2.4 : 0.5); p.x += Math.sin(t / 900 + p.f) * 0.0006; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); } k.globalAlpha = 0.35 + Math.sin(t / 300 + p.f) * 0.3; k.beginPath(); k.ellipse(p.x * c.width, p.y * c.height, p.s, p.s * 1.5, p.f, 0, 7); k.fill(); }
    requestAnimationFrame(aria);
  };
  requestAnimationFrame(aria);
}

function foglio(html) { pagina.innerHTML = `<div class="foglio">${html}</div>`; pagina.scrollTop = 0; if (innerWidth < 900) scrollTo({ top: 0, behavior: calmo ? 'auto' : 'smooth' }); mostraTestata(); $('h1,h2', pagina)?.focus({ preventScroll: true }); }

// Scegliere è piantare un chiodo
function ascolta(fatto) {
  for (const b of pagina.querySelectorAll('.scelta')) b.onclick = () => {
    for (const x of pagina.querySelectorAll('.scelta')) x.disabled = true;
    b.classList.add('piantato'); if (!calmo) { setTimeout(() => suoni.martello(), 90); setTimeout(() => suoni.martello(), 290); }
    setTimeout(() => { suoni.pagina(); fatto(+b.dataset.i); }, calmo ? 0 : 560);
  };
}
const vassoio = () => `<button type="button" class="vassoio" aria-label="${esc(UI.dado)}"><canvas></canvas><small>${esc(UI.dado)}</small></button>`;

function copertina() {
  scena('titolo'); stato.vita = 0;
  foglio(`<p class="occhiello">${esc(UI.sottotitolo)}</p><h1 tabindex="-1">${esc(UI.titolo)}</h1><label for="nome">${esc(UI.nome)}</label><input id="nome" maxlength="12" autocomplete="off" spellcheck="false" value="${esc(stato.nome)}"><p class="nota">${esc(UI.nomeAiuto)}</p>${bottone(UI.inizia)}<p class="nota">${esc(UI.assaggio)}</p>`);
  const via = () => { stato.nome = $('#nome').value.trim().slice(0, 12) || 'Halden'; };
  $('#nome').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('.scelta').click(); });
  ascolta(() => creazione()); $('.scelta').addEventListener('click', via, true);
}

async function creazione() {
  for (const [chiave, base, titolo, testo] of [['attacco', 10, UI.tiraAttacco, UI.tiraAttaccoTesto], ['vita', 20, UI.tiraVita, UI.tiraVitaTesto]]) {
    foglio(`<h2 tabindex="-1">${esc(titolo)}</h2><p>${esc(testo)}</p>${vassoio()}<p class="esito" aria-live="polite"></p><div class="poi"></div>`);
    const n = await new Dado($('.vassoio'), calmo).tiro(), v = base + (n === 0 ? 10 : n); stato[`_${chiave}`] = v;
    $('.esito').innerHTML = `${base} + ${n === 0 ? 10 : n} = <b>${v}</b>`; $('.poi').innerHTML = bottone(UI.avanti); await new Promise((ok) => ascolta(ok));
  }
  stato.inizio = { attacco: stato._attacco, vita: stato._vita, max: stato._vita, rami: 8 }; daCapo();
}
function daCapo() { Object.assign(stato, stato.inizio); scena('strada'); foglio(`<div class="rapporto"><h2 tabindex="-1">${esc(T.rapporto.intestazione)}</h2>${paragrafi(T.rapporto.text)}</div>${bottone(UI.aLeggere, '1')}`); ascolta(() => sezione('1')); }

function sezione(id) {
  const s = T.sezioni[id]; scena(s.scena, s.notte);
  if (id === '1') stato.rami = 0; // gli otto rami vanno ai Brack
  const scelte = () => (s.scelte || []).map((c, i) => bottone(c.testo, c.vai, i)).join('');
  const vai = () => ascolta((i) => { stato.rami += s.scelte[i].rami || 0; sezione(s.scelte[i].vai); });
  const testa = `<h2 class="numero-sezione" tabindex="-1">${id}</h2>${paragrafi(s.text)}`;
  if (s.scontro) { foglio(`${testa}${bottone(`${UI.nemico}: ${UI.attacco} ${s.scontro.attacco}, ${UI.vita} ${s.scontro.vita}`)}`); ascolta(() => combatti(s.scontro)); return; }
  if (s.lava) {
    foglio(`${testa}<div class="poi">${bottone(UI.lava)}<p class="nota">${esc(UI.lavaImmagine)}</p></div>`); let colpi = 0;
    const lava = () => { colpi++; suoni.acqua(); const f = $('.fango', palco); if (f) { f.style.transform = `scale(${1 - colpi * 0.33})`; f.style.opacity = 1 - colpi * 0.28; } if (colpi === 3) { scena('anelli', false); $('.poi').innerHTML = `${paragrafi(s.dopo)}${scelte()}`; vai(); } };
    $('.poi .scelta').onclick = lava; const a = $('#anello-sporco', palco); if (a) a.onclick = lava; return;
  }
  if (s.fine) { foglio(`${testa}${bottone(UI.ricomincia)}${bottone(UI.daCapo, '', 1)}`); ascolta((i) => (i ? copertina() : daCapo())); return; }
  foglio(testa + scelte()); vai();
}

async function combatti(dati) {
  const eroe = stato, nemico = { nome: UI.nemico, attacco: dati.attacco, vita: dati.vita, max: dati.vita }, r = Math.random, scegli = (l) => l[Math.floor(r() * l.length)];
  palco.dataset.scena = 'arena'; document.body.classList.add('in-scontro');
  scontro = new Scontro(palco, macchie, eroe, nemico, calmo);
  foglio(`${vassoio()}<p class="esito" aria-live="polite"></p><p class="nota">${esc(UI.fretta)}</p><div class="poi"></div>`);
  const dado = new Dado($('.vassoio'), calmo); window.dadoDiProva = dado;
  while (eroe.vita > 0 && nemico.vita > 0) {
    const n = await dado.tiro(), [dN, dE] = await scontro.round(n); mostraTestata();
    const voce = dN === 0 && dE === 0 ? 'nulla' : dN >= 7 && dE <= 1 ? 'forte' : dN > dE ? 'bene' : dN === dE ? 'pari' : 'male';
    $('.esito').textContent = scegli(T.commenti[voce]);
  }
  const vinto = await scontro.finale(); document.body.classList.remove('in-scontro');
  $('.vassoio').remove(); $('.foglio .nota').remove(); $('.esito').textContent = vinto ? UI.vinto : UI.perso; $('.poi').innerHTML = bottone(UI.continua, vinto ? dati.vinci : dati.perdi);
  ascolta(() => { scontro.chiudi(); scontro = null; sezione(vinto ? dati.vinci : dati.perdi); });
}

copertina();
