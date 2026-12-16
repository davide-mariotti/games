// Il giro del gioco: copertina, personaggio, rapporto, sezioni, tiri, scontri, scheda. Le regole stanno in regole.js.
const T = window.TESTI, UI = T.interfaccia, LIBRO = window.LIBRO, $ = (q, d = document) => d.querySelector(q);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const metti = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const conSegno = (n) => (n > 0 ? `+${n}` : `−${-n}`);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const palco = $('#palco'), pagina = $('#pagina'), macchie = $('#macchie'), testata = $('#testata'), scheda = $('#scheda');
let stato = null, inizio = null, scontro = null; // inizio: la scheda all'inizio del libro, quella da cui si riparte dopo una morte

// Una partita sola, salvata a ogni passo: una morte non si può annullare
const SALVA = 'chiodi_partita';
function salva() { try { localStorage.setItem(SALVA, JSON.stringify({ v: 1, stato, inizio })); } catch { /* finestra privata: si gioca senza salvare */ } }
function carica() {
  try {
    const p = JSON.parse(localStorage.getItem(SALVA));
    return p?.v === 1 && p.inizio && Array.isArray(p.stato.viste) && (/^rapporto/.test(p.stato.dove) || LIBRO.sezioni[p.stato.dove]) ? p : null;
  } catch { return null; }
}

// Un paragrafo con [condizione] davanti si vede solo se è vera
const paragrafi = (t) => t.split('\n\n').map((p) => p.match(/^(?:\[([^\]]+)\] )?([^]*)$/)).filter((m) => vale(stato, m[1])).map((m) => `<p>${esc(metti(m[2], stato))}</p>`).join('');
const CHIODO = '<svg class="chiodo" viewBox="0 0 64 24" aria-hidden="true"><path class="legno" d="M0 3L9 1L7 8L10 13L6 18L9 23L0 22Z"/><path class="ferro" d="M6 12Q26 8.6 50 9.4L50 3.5Q57 4 58 12Q57 20 50 20.5L50 14.6Q26 15.4 6 12Z"/></svg>';
const bottone = (testo, n = '', i = 0, altro = {}) => `<button type="button" class="scelta${altro.bestia ? ' bestia' : ''}" data-i="${i}"${altro.spento ? ' disabled' : ''}>${CHIODO}<span>${esc(testo)}${altro.nota ? `<small>${esc(altro.nota)}</small>` : ''}</span>${n ? `<b>${esc(n)}</b>` : ''}</button>`;

function mostraTestata() {
  testata.innerHTML = (stato ? `<button type="button" id="apri">${esc(UI.scheda)}</button><span>${UI.attacco} ${stato.attacco}</span><span>${UI.vita} ${stato.vita}</span><span>${UI.ruggine} ${stato.ruggine}</span>` : `<b>${esc(UI.titolo)}</b>`)
    + (stato ? `<span class="fuochi" role="img" aria-label="${esc(metti(UI.fuochi, { n: accesi(stato) }))}">${[0, 1, 2, 3, 4].map((i) => `<svg viewBox="0 0 20 28" class="${i < accesi(stato) ? '' : 'spento'}"><path d="M10 0Q11 8 16 13Q20 19 16 24Q10 30 4 24Q0 18 5 13Q6 16 8 15Q6 7 10 0Z"/></svg>`).join('')}</span>` : '')
    + `<button type="button" id="suoni" aria-pressed="${suoni.accesi}" aria-label="${esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}" title="${esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}">${stato ? (suoni.accesi ? '♫' : '<s>♫</s>') : esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}</button>`;
  $('#suoni').onclick = () => { suoni.attiva(!suoni.accesi); mostraTestata(); };
  if (stato) $('#apri').onclick = apriScheda;
}

// --- Scheda ---
function ritratto() { // la faccia è sempre quella; le macchie di ruggine crescono con il numero
  const r = caso(5); let m = ''; for (let i = 0; i < stato.ruggine; i++) m += macchia(84 + r() * 70, 42 + r() * 80, 2.5 + i * 0.9, r, 5);
  return `<svg class="ritratto" viewBox="62 34 104 118" aria-hidden="true">${corpoSvg({ ...HALDEN, pezzi: HALDEN.pezzi.filter((p) => ['busto', 'testa'].includes(p.id)) }, 'fermo')}<path fill="var(--ruggine)" d="${m}"/></svg>`;
}
function riempiScheda() {
  const lettere = [...stato.nome], mangiate = Math.round(lettere.length * Math.max(0, stato.ruggine - 2) / 8), r = caso(lettere.length), ordine = lettere.map((_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).slice(0, mangiate).map((x) => x[1]);
  const voce = (k, [nome, testo], azione = '') => `<div class="voce">${k}<div>${esc(nome)}<small>${esc(testo)}</small></div>${azione}</div>`;
  const unghia = CHIODO.replace('class="chiodo" viewBox="0 0 64 24"', 'viewBox="0 0 64 24"').replace(/<path class="legno"[^>]*>/, '');
  const pacco = [...new Set(stato.zaino)].map((o) => { const n = stato.zaino.filter((x) => x === o).length; return voce(icona(o), [T.oggetti[o][0] + (n > 1 ? ` ×${n}` : ''), T.oggetti[o][1]], `<span class="azioni">${LIBRO.usa[o] ? `<button type="button" data-usa="${o}"${scontro || (LIBRO.usa[o].vita > 0 ? stato.vita >= stato.max : !stato.ruggine) ? ' disabled' : ''}>${esc(UI.usa)}</button>` : ''}<button type="button" data-posa="${o}"${scontro ? ' disabled' : ''}>${esc(UI.posa)}</button></span>`); }).join('');
  const terra = (stato.terra || []).map((o, i) => voce(icona(o), T.oggetti[o], `<button type="button" data-raccogli="${i}"${stato.zaino.length >= ZAINO_MAX || scontro ? ' disabled' : ''}>${esc(UI.raccogli)}</button>`)).join('');
  const note = stato.segni.filter((g) => T.taccuino[g]).reverse().map((g) => `<li>${esc(T.taccuino[g])}</li>`).join('');
  const gente = Object.entries(stato.ricordano).map(([p, nuovo]) => voce(icona('parola'), T.persone[p], `<button type="button" data-pensa="${p}"${nuovo && !scontro ? '' : ' disabled'}>${esc(nuovo ? UI.pensaci : UI.pensatoGia)}</button>`)).join('') || `<p class="nota">${esc(UI.nessuno)}</p>`;
  scheda.innerHTML = `<div class="cima"><h2 aria-label="${esc(stato.nome)}">${lettere.map((l, i) => `<span${ordine.includes(i) ? ' class="mangiata"' : ''}>${esc(l)}</span>`).join('')}</h2><button type="button" class="chiudi">${esc(UI.chiudi)}</button></div>
    <div class="capo">${ritratto()}<p class="numeri"><span>${UI.attacco} <b>${stato.attacco}</b></span><span>${UI.vita} <b>${stato.vita}</b>/${stato.max}</span><span>${UI.rami} <b>${stato.rami}</b></span></p></div>
    <h3>${UI.ruggine}: ${stato.ruggine}</h3><div class="chiodini" aria-hidden="true">${[...Array(RUGGINE_MAX)].map((_, i) => unghia.replace('<svg', `<svg class="${i < stato.ruggine ? 'arrugginito' : ''}"`)).join('')}</div><p class="nota">${esc(UI.ruggineAiuto)}</p>
    <h3>${esc(UI.talenti)}</h3>${stato.talenti.map((t) => voce(icona(t), T.talenti[t])).join('')}
    <h3>${esc(UI.armi)}</h3>${stato.armi.map((o) => voce(icona(o), T.oggetti[o])).join('')}
    <h3>${esc(metti(UI.zaino, { n: stato.zaino.length }))}</h3>${pacco}${terra ? `<h3>${esc(UI.terra)}</h3>${terra}` : ''}
    <h3>${esc(UI.cimeli)}</h3>${stato.cimeli.map((o) => voce(icona(o), T.oggetti[o])).join('')}
    <h3>${esc(UI.ricordano)}</h3>${gente}
    <h3>${esc(UI.taccuino)}</h3>${note ? `<ul class="taccuino">${note}</ul>` : `<p class="nota">${esc(UI.vuoto)}</p>`}`;
  $('.chiudi', scheda).onclick = () => scheda.close();
  for (const b of scheda.querySelectorAll('[data-usa]')) b.onclick = () => { effetti(stato, { ...LIBRO.usa[b.dataset.usa], lascia: [b.dataset.usa] }); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-posa]')) b.onclick = () => { effetti(stato, { lascia: [b.dataset.posa] }); (stato.terra ??= []).push(b.dataset.posa); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-raccogli]')) b.onclick = () => { effetti(stato, { prendi: stato.terra.splice(+b.dataset.raccogli, 1) }); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-pensa]')) b.onclick = () => { stato.ricordano[b.dataset.pensa] = false; effetti(stato, { ruggine: -2 }); cambiata(); };
}
function cambiata() { const y = scheda.scrollTop; suoni.pagina(); salva(); mostraTestata(); riempiScheda(); scheda.scrollTop = y; }
function apriScheda() { riempiScheda(); scheda.showModal(); scheda.scrollTop = 0; suoni.pagina(); }
scheda.addEventListener('click', (e) => { if (e.target === scheda) { const q = scheda.getBoundingClientRect(); if (e.clientX < q.left || e.clientX > q.right) scheda.close(); } });

// --- Scena ---
// Il disegno compare a pennellate: strisce del colore della pagina che si ritirano.
function scena(nome, notte = true) {
  document.body.classList.toggle('giorno', !notte);
  if (palco.dataset.scena === nome && !SCENE[nome].viva) return; // una scena viva si ridisegna: mostra quello che è appena cambiato
  palco.dataset.scena = nome;
  const r = caso(nome.length * 7 + 3); let velo = '';
  for (let i = 0; i < 13; i++) { const y = -30 + i * 52, p = [[-60, y, S], [1060, y + (r() - 0.5) * 26, S], [1090, y + 34, S], [1060, y + 66 + r() * 18, S], [-60, y + 64, S]]; velo += `<path style="animation-delay:${(r() * 0.42).toFixed(2)}s" d="${curva(irregolare(p, r, 12, 46))}"/>`; }
  palco.classList.remove('buio'); palco.style.removeProperty('--g'); palco.style.removeProperty('--giro');
  // su uno schermo alto si usa anche il margine di 80 che ogni scena disegna sopra e sotto, così ai lati si taglia poco
  const q = palco.getBoundingClientRect(), a = q.width / q.height || 1.6, vw = a < 1.6 ? Math.min(1000, 785 * a) : 1000, vh = a < 1.6 ? vw / a : 625;
  palco.innerHTML = `<svg viewBox="${n1(500 - vw / 2)} ${n1(312.5 - vh / 2)} ${n1(vw)} ${n1(vh)}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${disegnaScena(nome)}<g class="velo">${calmo ? '' : velo}</g></svg>`;
  palco.classList.toggle('caldo', !!$('.fiamma', palco));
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
    const fuoco = palco.classList.contains('caldo'); k.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(fuoco ? '--tinta' : '--ink');
    for (const p of gr) { p.y -= p.v * dt * (fuoco ? 2.4 : 0.5); p.x += Math.sin(t / 900 + p.f) * 0.0006; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); } k.globalAlpha = 0.35 + Math.sin(t / 300 + p.f) * 0.3; k.beginPath(); k.ellipse(p.x * c.width, p.y * c.height, p.s, p.s * 1.5, p.f, 0, 7); k.fill(); }
    requestAnimationFrame(aria);
  };
  requestAnimationFrame(aria);
}


function foglio(html) { pagina.innerHTML = `<div class="foglio">${html}</div>`; pagina.scrollTop = 0; if (innerWidth < 900) scrollTo({ top: 0, behavior: calmo ? 'auto' : 'smooth' }); mostraTestata(); $('h1,h2', pagina)?.focus({ preventScroll: true }); }

// Scegliere è piantare un chiodo
function ascolta(fatto) {
  for (const b of pagina.querySelectorAll('.scelta:not(:disabled)')) b.onclick = () => {
    for (const x of pagina.querySelectorAll('.scelta')) x.disabled = true;
    b.classList.add('piantato'); if (!calmo) { setTimeout(() => suoni.martello(), 90); setTimeout(() => suoni.martello(), 290); }
    setTimeout(() => { suoni.pagina(); fatto(+b.dataset.i); }, calmo ? 0 : 560);
  };
}
const premi = () => new Promise((ok) => ascolta(ok));
const vassoio = () => `<button type="button" class="vassoio" aria-label="${esc(UI.dado)}"><canvas></canvas><small>${esc(UI.dado)}</small></button>`;

// --- Copertina e personaggio ---
function copertina() {
  stato = null; inizio = null; const p = carica(), nome = p?.stato.nome; scena('titolo');
  foglio(`<p class="occhiello">${esc(UI.sottotitolo)}</p><h1 tabindex="-1">${esc(UI.titolo)}</h1>${p ? bottone(metti(UI.riprendi, { nome }), p.stato.dove === 'rapporto' ? '' : p.stato.dove, 1) : ''}<label for="nome">${esc(UI.nome)}</label><input id="nome" maxlength="12" autocomplete="off" spellcheck="false" value="Halden"><p class="nota">${esc(UI.nomeAiuto)}</p>${bottone(UI.inizia)}${p ? `<p class="nota">${esc(metti(UI.sostituisce, { nome }))}</p>` : ''}`);
  $('#nome').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('.scelta[data-i="0"]').click(); });
  ascolta((i) => { if (i) { ({ stato, inizio } = p); mostra(); } else creazione($('#nome').value.trim().slice(0, 12) || 'Halden'); });
}

async function creazione(nome) {
  const tiri = [];
  for (const [base, titolo, testo] of [[10, UI.tiraAttacco, UI.tiraAttaccoTesto], [20, UI.tiraVita, UI.tiraVitaTesto]]) {
    foglio(`<h2 tabindex="-1">${esc(titolo)}</h2><p>${esc(testo)}</p>${vassoio()}<p class="esito" aria-live="polite"></p><div class="poi"></div>`);
    const n = await new Dado($('.vassoio'), calmo).tiro() || 10; tiri.push(base + n);
    $('.esito').innerHTML = `${base} + ${n} = <b>${base + n}</b>`; $('.poi').innerHTML = bottone(UI.avanti); await premi();
  }
  const scelti = await scegliTalenti();
  inizio = nuovaScheda(nome, ...tiri, scelti); daCapo();
}
async function scegliTalenti(lista = LIBRO.talenti, quanti = 5, [titolo, testo, fatto, mancano] = [UI.talenti, UI.talentiTesto, UI.talentiFatto, UI.talentiMancano]) {
  const scelti = new Set();
  foglio(`<h2 tabindex="-1">${esc(titolo)}</h2><p>${esc(testo)}</p><div class="talenti">${lista.map((t) => `<button type="button" class="talento" aria-pressed="false" data-t="${t}">${icona(t)}<span>${esc(T.talenti[t][0])}<small>${esc(T.talenti[t][1])}</small></span></button>`).join('')}</div><div class="poi" aria-live="polite"></div>`);
  return new Promise((ok) => {
    const conta = () => {
      for (const b of pagina.querySelectorAll('.talento')) { b.setAttribute('aria-pressed', scelti.has(b.dataset.t)); b.disabled = scelti.size === quanti && !scelti.has(b.dataset.t); }
      $('.poi').innerHTML = scelti.size === quanti ? bottone(fatto) : `<p class="nota">${esc(metti(mancano, { n: quanti - scelti.size }))}</p>`; ascolta(() => ok([...scelti]));
    };
    for (const b of pagina.querySelectorAll('.talento')) b.onclick = () => { scelti.delete(b.dataset.t) || scelti.add(b.dataset.t); suoni.osso(0.5); conta(); };
    conta();
  });
}
function daCapo() { stato = JSON.parse(JSON.stringify(inizio)); salva(); mostra(); }

// --- Sezioni ---
const capitoloDi = (dove) => +dove.slice(8) || 1; // 'rapporto' apre il primo capitolo, 'rapporto3' il terzo
const rapporto = (t) => `<div class="rapporto"><h2 tabindex="-1">${esc(t.intestazione)}</h2>${paragrafi(t.text)}</div>`;
function vaiA(id, scelta) { const avvisi = entra(stato, id, scelta); salva(); mostra(avvisi); }
const elenca = (tutti) => { const avvisi = tutti.filter(([k, v]) => k !== 'segno' || T.taccuino[v]); return avvisi.length ? `<ul class="avvisi">${avvisi.map(([k, v]) => `<li class="${(k === 'vita' && v < 0) || (k === 'ruggine' && v > 0) || k === 'lascia' || k === 'dimentica' ? 'male' : ''}">${esc(metti(UI.avvisi[k], { n: typeof v === 'number' ? conSegno(v) : '', x: k === 'segno' ? T.taccuino[v] : (T.oggetti[v] || T.persone[v] || [])[0] }))}</li>`).join('')}</ul>` : ''; };

function mostra(avvisi = []) { // disegna il punto in cui si è: si usa sia andando avanti sia riprendendo una partita
  const id = stato.dove;
  for (const x of palco.querySelectorAll('.qui')) x.remove(); palco.onclick = palco.onpointerdown = palco.onpointermove = null; palco.classList.remove('gira');
  if (/^rapporto/.test(id)) {
    const n = capitoloDi(id), c = LIBRO.capitoli[n], t = T.capitoli[n]; scena(c.scena, !c.giorno);
    foglio(`<p class="occhiello">${esc(t.titolo)}</p>${rapporto(t)}${bottone(n > 1 ? UI.continua : UI.aLeggere, c.inizio)}`); ascolta(() => vaiA(c.inizio)); return;
  }
  const s = LIBRO.sezioni[id], t = T.sezioni[id]; scena([s.scena].flat().length > 1 ? s.scena.map((x) => (Array.isArray(x) ? vale(stato, x[0]) && x[1] : x)).find(Boolean) : s.scena, !s.giorno);
  const testa = `<h2 class="numero-sezione" tabindex="-1">${id}</h2>${paragrafi(t.text)}`;
  const scelte = () => (s.scelte || []).map((c, i) => (visibile(stato, c) ? bottone(t.scelte[i], c.vai, i, { bestia: c.bestia, spento: !possibile(stato, c), qui: c.qui, nota: c.talento ? (stato.talenti.includes(c.talento) ? T.talenti[c.talento][0] : metti(UI.serve, { nome: T.talenti[c.talento][0] })) : c.bestia ? UI.bestia : costo(c) ? metti(UI.costa, { n: costo(c), ho: stato.rami }) : '' }) : '')).join('');
  const vai = (i) => vaiA(s.scelte[i].vai, s.scelte[i]);
  const dopo = () => elenca(avvisi) + scelte(), pronte = (via = vai) => { ascolta(via); segnaQui(s); };
  if (s.fine || s.capitolo) { fine(s, testa, avvisi); return; }
  if (s.gesto) { gesto(s, t, testa, dopo, pronte); return; }
  if (s.colpi) { colpi(s, t, testa, dopo, pronte); return; }
  if (s.cerca) { cerca(s, t, testa, dopo, pronte); return; }
  if (s.tieni) { tieni(s.tieni, t.tieni, testa + elenca(avvisi)); return; }
  if (s.parola) { parola(s.parola, t.risposte, testa + elenca(avvisi), scelte, vai); return; }
  if (s.prova) { prova(s.prova, testa + elenca(avvisi)); return; }
  if (s.scontro) {
    const f = s.scontro, e = LIBRO.nemici[f.nemico]; if (stato.scontro) { combatti(f); return; }
    const [tot, voci] = attaccoIn(stato, f), nome = T.nemici[f.nemico];
    const nota = `<p class="nota">${esc(metti(f.zuffa ? UI.controZuffa : UI.contro, { nome, a: e.attacco, v: f.vita || e.vita }))}<br>${esc(metti(UI.tuoAttacco, { tot }))}${voci.length ? ` (${esc([stato.attacco, ...voci.map(([n, q]) => `${(T.talenti[n] || [T.altro[n]])[0]} ${conSegno(q)}`)].join(', '))})` : ''}</p>`;
    foglio(testa + elenca(avvisi) + nota + bottone(UI.combatti, '', 'x') + scelte()); pronte((i) => (Number.isNaN(i) ? combatti(f) : vai(i))); return;
  }
  foglio((s.svelto && !calmo ? `<div class="svelto" style="--sec:${s.svelto.sec}s"><i></i></div>` : '') + testa + dopo()); pronte();
  if ($('.svelto')) $('.svelto i').onanimationend = () => { if ($('.scelta:not(:disabled)', pagina)) vaiA(s.svelto.vai); }; // chi non sceglie in tempo
}

// Un gesto da fare con le dita: ogni tocco fa avanzare --g, e il disegno risponde
function gesto(s, t, testa, dopo, pronte) {
  const { nome, volte } = s.gesto, voci = T.gesti[nome]; let fatti = 0;
  foglio(`${testa}<div class="poi"></div>`);
  const tocca = () => {
    if (fatti >= volte) return; fatti++; palco.style.setProperty('--g', fatti / volte); suoni[s.gesto.suono || 'tonfo']();
    if (fatti < volte) { chiedi(); return; }
    setTimeout(() => { if (s.gesto.scena) scena(s.gesto.scena, !s.giorno); $('.poi').innerHTML = paragrafi(t.dopo) + dopo(); pronte(); }, calmo ? 0 : 500);
  };
  const chiedi = () => { $('.poi').innerHTML = bottone(voci[fatti]) + (fatti ? '' : `<p class="nota">${esc(UI.toccaImmagine)}</p>`); $('.poi .scelta').onclick = tocca; };
  chiedi(); palco.onclick = tocca;
}

// --- Il disegno si tocca ---
const puntoIn = (e) => { const q = $('svg', palco), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(q.getScreenCTM().inverse()); return [p.x, p.y]; };
const cerchio = (x, y, R, classe, i = '') => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', classe); g.dataset.i = i; const r = caso(Math.round(x + y)); g.innerHTML = `<circle cx="${x}" cy="${y}" r="${R}" fill="transparent"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => { const a = k * 0.5236 + r() * 0.1, b = a + 0.4; return taglio(x + Math.cos(a) * R, y + Math.sin(a) * R, x + Math.cos(b) * R, y + Math.sin(b) * R, Math.max(2.4, R * 0.045), -R * 0.04); }).join('')}"/>`; $('svg', palco).append(g); return g; };

// Una scelta con "qui" si può fare anche toccando quel punto del disegno; una con "gira" facendo girare il dito
function segnaQui(s) {
  const b = (i) => $(`.scelta[data-i="${i}"]:not(:disabled)`, pagina), attive = (s.scelte || []).map((c, i) => [c, i]).filter(([, i]) => b(i));
  for (const [c, i] of attive) if (c.qui) { const g = cerchio(...c.qui, 'qui', i); g.onclick = (e) => { e.stopPropagation(); b(i)?.click(); }; b(i).onpointerenter = () => g.classList.add('scelto'); b(i).onpointerleave = () => g.classList.remove('scelto'); }
  if (!attive.some(([c]) => c.gira)) return;
  let prima = null, tot = 0; const gradi = (e) => { const q = palco.getBoundingClientRect(); return Math.atan2(e.clientY - q.top - q.height / 2, e.clientX - q.left - q.width / 2); };
  palco.classList.add('gira'); palco.onpointerdown = (e) => { prima = gradi(e); palco.setPointerCapture(e.pointerId); };
  palco.onpointerup = palco.onpointercancel = () => { prima = null; };
  palco.onpointermove = (e) => {
    if (prima === null) return; let d = gradi(e) - prima; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; prima = gradi(e); const giri = Math.floor(Math.abs(tot) / 2); tot += d; if (Math.floor(Math.abs(tot) / 2) !== giri) suoni.acqua();
    palco.style.setProperty('--giro', `${(tot * 57.3).toFixed(0)}deg`); palco.style.setProperty('--g', Math.min(1, Math.abs(tot) / 12));
    if (Math.abs(tot) > 12) { palco.onpointermove = null; palco.classList.remove('gira'); const [, i] = attive.find(([c]) => c.gira === Math.sign(tot)); b(i).click(); } // due giri scarsi: ci si può ripensare
  };
}

// Cercare: i punti sono nel disegno, e chi non li trova può farsi aiutare
function cerca(s, t, testa, dopo, pronte) {
  const { punti, basta = punti.length } = s.cerca, trovati = new Set();
  foglio(`${testa}<p class="nota">${esc(UI.cerca)}</p><div class="trovati" aria-live="polite"></div><div class="poi"></div><div class="aiuto"></div>`);
  const trova = (i) => {
    if (trovati.has(i)) return; trovati.add(i); const [x, y, R, fa] = punti[i], [nome, testo] = t.cerca[i]; cerchio(x, y, R * 0.8, 'qui trovato'); suoni.osso(0.7);
    const avvisi = effetti(stato, fa); salva(); mostraTestata(); $('.trovati').insertAdjacentHTML('beforeend', `<div class="trovato"><p><i>${esc(nome)}.</i> ${esc(testo)}</p>${elenca(avvisi)}</div>`);
    if (trovati.size === basta) { $('.poi').innerHTML = dopo(); pronte(); } aiuto();
  };
  const aiuto = () => { const n = punti.length - trovati.size; $('.aiuto').innerHTML = n ? `<button type="button" class="guarda">${esc(metti(UI.guarda, { n }))}</button>` : ''; if (n) $('.guarda').onclick = () => trova(punti.findIndex((_, i) => !trovati.has(i))); };
  palco.onclick = (e) => { const [x, y] = puntoIn(e), i = punti.findIndex((p, k) => !trovati.has(k) && Math.hypot(p[0] - x, p[1] - y) < p[2] + 14); if (i >= 0) trova(i); else { const g = cerchio(x, y, 26, 'qui vuoto'); setTimeout(() => g.remove(), 500); } };
  aiuto();
}

// Tenere: si tiene premuto mentre qualcuno ti chiede di mollare. Chi molla un momento può riprendere, finché la forza non arriva a zero
function tieni(p, voci, testa) {
  foglio(`${testa}<button type="button" class="tenere"><i></i><span>${esc(UI.tieni)}</span></button><div class="voci" aria-live="polite"></div><div class="poi">${bottone(UI.molla, p.fallisci)}</div>`);
  const b = $('.tenere'), barra = $('i', b), su = () => { giu = false; }, qui = stato.dove; let giu = false, k = 0, voce = 0, prima = performance.now();
  const chiudi = (riuscito) => { b.remove(); palco.style.setProperty('--g', 0); palco.classList.remove('strattoni'); if (riuscito) { suoni.tonfo(); $('.poi').innerHTML = bottone(UI.tenuto, p.riesci); ascolta(() => vaiA(p.riesci)); } else vaiA(p.fallisci); };
  ascolta(() => chiudi(false));
  b.onpointerdown = (e) => { e.preventDefault(); giu = true; b.setPointerCapture(e.pointerId); }; b.onpointerup = b.onpointercancel = su; b.oncontextmenu = (e) => e.preventDefault();
  b.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); giu = true; } }; b.onkeyup = b.onblur = su;
  const passo = (t) => {
    if (!b.isConnected || stato?.dove !== qui) return; const dt = Math.max(0, Math.min(0.05, (t - prima) / 1000)); prima = t; const gia = k > 0; // il primo fotogramma può essere datato prima di adesso: senza il max si molla da soli
    k = giu ? k + dt / p.sec : Math.max(0, k - dt / p.sec * 1.6); barra.style.transform = `scaleX(${k})`; palco.style.setProperty('--g', k); palco.classList.toggle('strattoni', giu);
    while (voce < voci.length && k > (voce + 0.4) / voci.length) { $('.voci').insertAdjacentHTML('beforeend', `<p>${esc(voci[voce++])}</p>`); suoni.acqua(); }
    if (k >= 1) chiudi(true); else if (gia && k === 0) chiudi(false); else requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

// Martellare a tempo: il colpo è buono quando il martello passa in mezzo. Se no, il pollice
function colpi(s, t, testa, dopo, pronte) {
  const { volte, vel = 2.1 } = s.colpi; let fatti = 0, x = 0, vivo = true;
  foglio(`${testa}<div class="poi"><button type="button" class="tempo"><i></i><em></em><span>${esc(UI.colpisci)}</span></button><p class="esito" aria-live="polite"></p></div>`);
  const b = $('.tempo'), ago = $('em', b), t0 = performance.now();
  const gira = (q) => { if (!vivo || !b.isConnected) return; x = Math.sin((q - t0) / 1000 * (vel + fatti * 0.5)); ago.style.left = `${50 + x * 46}%`; requestAnimationFrame(gira); }; requestAnimationFrame(gira);
  const picchia = () => {
    if (!vivo) return; const bene = calmo || Math.abs(x) < 0.36;
    if (bene) { fatti++; suoni.martello(); palco.style.setProperty('--g', fatti / volte); $('.esito').textContent = metti(UI.colpoBuono, { n: volte - fatti }); } else { suoni.tonfo(); effetti(stato, { vita: -1 }); salva(); mostraTestata(); $('.esito').textContent = UI.pollice; }
    if (fatti >= volte) { vivo = false; setTimeout(() => { $('.poi').innerHTML = paragrafi(t.dopo) + dopo(); palco.onclick = null; pronte(); }, calmo ? 0 : 600); }
  };
  b.onclick = picchia; palco.onclick = picchia;
}

// Rispondere con parole proprie
function parola(p, risposte, testa, scelte, vai) {
  const liscia = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim(), resta = () => p.tentativi - (stato.tiro || 0);
  foglio(`${testa}<label for="detto">${esc(UI.rispondi)}</label><input id="detto" maxlength="24" autocomplete="off" spellcheck="false"><p class="nota" aria-live="polite">${esc(metti(UI.tentativi, { n: resta() }))}</p>${bottone(UI.dillo, '', 'x')}${scelte()}`);
  const prova1 = () => {
    const d = liscia($('#detto').value); if (!d) { parola(p, risposte, testa, scelte, vai); return; }
    if (risposte.some((r) => d.split(' ').includes(liscia(r)) || d === liscia(r))) { vaiA(p.riesci); return; }
    stato.tiro = (stato.tiro || 0) + 1; salva(); if (resta() <= 0) { vaiA(p.fallisci); return; } parola(p, risposte, testa, scelte, vai); $('#detto').focus();
  };
  $('#detto').addEventListener('keydown', (e) => { if (e.key === 'Enter') prova1(); }); ascolta((i) => (Number.isNaN(i) ? prova1() : vai(i)));
}

async function prova(p, testa) {
  const voci = bonusProva(stato, p), somma = voci.reduce((n, v) => n + v[1], 0);
  foglio(`${testa}<p class="nota">${esc([metti(UI.prova, { n: p.soglia }), ...voci.map(([n, q]) => `${(T.talenti[n] || [T.altro[n]])[0]} ${conSegno(q)}`)].join('. '))}.</p>${vassoio()}<p class="esito" aria-live="polite"></p><div class="poi"></div>`);
  if (stato.tiro === undefined) { const dado = new Dado($('.vassoio'), calmo); window.dadoDiProva = dado; stato.tiro = await dado.tiro(); salva(); } else $('.vassoio').remove(); // già tirato: il dado non si ritira ricaricando la pagina
  const n = stato.tiro || 10, bene = n + somma >= p.soglia, dove = bene ? p.riesci : p.fallisci;
  $('.esito').textContent = metti(bene ? UI.provaRiuscita : UI.provaFallita, { tot: somma ? `${n} + ${somma} = ${n + somma}` : n }); $('.poi').innerHTML = bottone(UI.continua, dove); await premi(); vaiA(dove);
}

async function fine(s, testa, avvisi) {
  const n = s.capitolo; if (n) { foglio(testa + elenca(avvisi) + bottone(UI.capitoloDopo)); await premi(); stato.dove = `rapporto${n}`; salva(); mostra(); return; }
  if (s.fine === 'libro') testa = await epilogo(testa);
  foglio(testa + elenca(avvisi) + bottone(UI.ricomincia) + bottone(UI.daCapo, '', 1)); if (await premi()) copertina(); else daCapo();
}
// Finito il libro: un talento in più, un po' di forza, e la scheda messa da parte per il prossimo. Si sceglie una volta sola
async function epilogo(testa) {
  if (!stato.finito) {
    foglio(`<div class="rapporto">${testa}</div>${bottone(UI.porti)}`); await premi();
    const [t] = await scegliTalenti(LIBRO.talenti.filter((x) => !stato.talenti.includes(x)), 1, [UI.talentoNuovo, UI.talentoNuovoTesto, UI.talentoFatto, UI.talentoManca]);
    foglio(`<h2 tabindex="-1">${esc(UI.crescita)}</h2><p>${esc(UI.crescitaTesto)}</p>${bottone(UI.piuAttacco)}${bottone(UI.piuVita, '', 1)}`); if (await premi()) stato.max += 3; else stato.attacco++;
    stato.talenti.push(t); stato.vita = stato.max; stato.finito = true; salva(); try { localStorage.setItem('chiodi_libro1', JSON.stringify({ v: 1, stato })); } catch { /* come per la partita */ }
  }
  const conta = (o) => Object.keys(o).length, gente = Object.keys(stato.ricordano).map((p) => `<div class="voce">${icona('parola')}<div>${esc(T.persone[p][0])}<small>${esc(T.persone[p][1])}</small></div></div>`).join('');
  return `<p class="occhiello">${esc(UI.sottotitolo)}</p><h2 tabindex="-1">${esc(UI.finito)}</h2><p>${esc(T.finali[stato.segni.find((x) => T.finali[x])])}</p><p>${esc(metti(UI.letture, { n: stato.viste.length, m: conta(LIBRO.sezioni), a: stato.segni.filter((x) => T.taccuino[x]).length, b: conta(T.taccuino) }))}</p><h3>${esc(UI.ricordano)}</h3>${gente || `<p class="nota">${esc(UI.nessuno)}</p>`}<p class="nota">${esc(metti(UI.salvata, stato))}</p>`;
}

async function combatti(f) {
  const e = LIBRO.nemici[f.nemico], max = f.vita || e.vita, gia = stato.scontro || {}, scegli = (l) => l[Math.floor(Math.random() * l.length)];
  const eroe = { nome: stato.nome, attacco: attaccoIn(stato, f)[0], vita: f.zuffa ? gia.io ?? FIATO : stato.vita, max: f.zuffa ? FIATO : stato.max }, nemico = { nome: T.nemici[f.nemico], attacco: e.attacco, vita: gia.lui ?? max, max };
  const segna = () => { if (!f.zuffa) stato.vita = Math.max(0, eroe.vita); stato.scontro = { io: eroe.vita, lui: nemico.vita }; salva(); };
  palco.dataset.scena = 'arena'; document.body.classList.add('in-scontro'); segna();
  scontro = new Scontro(palco, macchie, eroe, nemico, calmo, { chi: f.nemico, zuffa: f.zuffa, buio: f.buio, spenta: f.spenta, dove: f.dove });
  foglio(`<div class="modi" role="radiogroup" aria-label="${esc(UI.come)}">${Object.keys(MODI).map((m) => `<label><input type="radio" name="modo" value="${m}"${m === 'picchia' ? ' checked' : ''}><span>${esc(UI.modi[m][0])}<small>${esc(UI.modi[m][1])}</small></span></label>`).join('')}</div>${vassoio()}<p class="esito" aria-live="polite"></p><p class="nota">${esc(UI.fretta)}</p><div class="poi"></div>`);
  let giri = stato.scontro && gia.lui !== undefined ? 2 : 0, scappa; const via = new Promise((ok) => { scappa = ok; });
  const dado = new Dado($('.vassoio'), calmo); window.dadoDiProva = dado;
  while (eroe.vita > 0 && nemico.vita > 0) {
    if (f.fuga && giri++ >= 1) { $('.poi').innerHTML = bottone(UI.scappa, f.fuga); $('.poi .scelta').onclick = () => scappa(true); }
    const n = await Promise.race([dado.tiro(), via]); if (n === true) { document.body.classList.remove('in-scontro'); scontro.chiudi(); scontro = null; vaiA(f.fuga); return; }
    $('.poi').innerHTML = ''; const [dN, dE] = await scontro.round(n, $('[name=modo]:checked').value); segna(); mostraTestata();
    const voce = dN === 0 && dE === 0 ? 'nulla' : dN >= 7 && dE <= 1 ? 'forte' : dN > dE ? 'bene' : dN === dE ? 'pari' : 'male';
    $('.esito').textContent = (scontro.spenta ? `${UI.lampadaSpenta} ` : '') + scegli(T.commenti[f.nemico][voce]); scontro.spenta = false;
  }
  const vinto = await scontro.finale(), dove = vinto ? f.vinci : f.perdi; document.body.classList.remove('in-scontro');
  $('.vassoio').remove(); $('.modi').remove(); $('.foglio .nota').remove(); $('.esito').textContent = vinto ? UI.vinto : f.zuffa ? UI.persoZuffa : UI.perso; $('.poi').innerHTML = bottone(UI.continua, dove);
  await premi(); scontro.chiudi(); scontro = null; if (f.zuffa) { const prima = stato.vita; stato.vita = dopoZuffa(stato, eroe.vita); const a = entra(stato, dove); if (stato.vita !== prima) a.unshift(['vita', stato.vita - prima]); salva(); mostra(a); } else vaiA(dove);
}

copertina();
