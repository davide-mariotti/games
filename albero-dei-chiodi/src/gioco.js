// Il giro del gioco: copertina, personaggio, rapporto, sezioni, tiri, scontri, scheda. Le regole stanno in regole.js.
const T = window.TESTI, UI = T.interfaccia, LIBRO = window.LIBRO, $ = (q, d = document) => d.querySelector(q);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const metti = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const conSegno = (n) => (n > 0 ? `+${n}` : `−${-n}`);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const palco = $('#palco'), pagina = $('#pagina'), macchie = $('#macchie'), testata = $('#testata'), scheda = $('#scheda');
let stato = null, inizio = null, scontro = null; // inizio: la scheda all'inizio del libro, quella da cui si riparte dopo una morte

// Una partita sola, salvata a ogni passo: una morte non si può annullare
const LIBRO_N = LIBRO.numero || 1, SALVA = LIBRO_N > 1 ? `chiodi_partita${LIBRO_N}` : 'chiodi_partita'; // ogni libro ha la sua
function salva() { try { localStorage.setItem(SALVA, JSON.stringify({ v: 1, stato, inizio })); } catch { /* finestra privata: si gioca senza salvare */ } }
function carica() {
  try {
    const p = JSON.parse(localStorage.getItem(SALVA));
    return p?.v === 1 && p.inizio && Array.isArray(p.stato.viste) && (/^rapporto/.test(p.stato.dove) || LIBRO.sezioni[p.stato.dove]) ? p : null;
  } catch { return null; }
}

// Un paragrafo con [condizione] davanti si vede solo se è vera
const righe = (t) => t.split('\n\n').map((p) => p.match(/^(?:\[([^\]]+)\] )?([^]*)$/)).filter((m) => vale(stato, m[1])).map((m) => metti(m[2], stato)), detto = (t) => righe(t)[0] || '', detti = (l) => l.map(detto); // detto: di più versioni vale la prima vera
const paragrafi = (t) => righe(t).map((x) => `<p>${esc(x).replace(/~~(.+?)~~/g, '<s class="cavato">$1</s>')}</p>`).join(''); // ~~nome~~ si cancella mentre lo leggi
const CHIODO = '<svg class="chiodo" viewBox="0 0 64 24" aria-hidden="true"><path class="legno" d="M0 3L9 1L7 8L10 13L6 18L9 23L0 22Z"/><path class="ferro" d="M6 12Q26 8.6 50 9.4L50 3.5Q57 4 58 12Q57 20 50 20.5L50 14.6Q26 15.4 6 12Z"/></svg>';
const bottone = (testo, n = '', i = 0, altro = {}) => `<button type="button" class="scelta${altro.bestia ? ' bestia' : ''}" data-i="${i}"${altro.spento ? ' disabled' : ''}>${CHIODO}<span>${esc(testo)}${altro.nota ? `<small>${esc(altro.nota)}</small>` : ''}</span>${n && !altro.spento ? `<b>${esc(n)}</b>` : ''}</button>`;

const inPrologo = () => LIBRO_N === 1 && stato?.dove[0] === 'p';
// In alto a destra: i cinque fuochi, oppure quello che si conta in questo libro
const fuochi = () => { const c = LIBRO.conta?.(stato) || { tutti: 5, n: accesi(stato), detto: accesi(stato), d: 'M10 0Q11 8 16 13Q20 19 16 24Q10 30 4 24Q0 18 5 13Q6 16 8 15Q6 7 10 0Z', box: '0 0 20 28' }, dice = esc(metti(UI.fuochi, { n: c.detto })); return `<span class="fuochi${LIBRO.conta ? ' tacche' : ''}" role="img" title="${dice}" aria-label="${dice}">${[...Array(c.tutti)].map((_, i) => `<svg viewBox="${c.box}" class="${i < c.n ? '' : 'spento'}"><path d="${c.d}"/></svg>`).join('')}</span>`; };
function mostraTestata() {
  const num = (k, v, max) => (v || !inPrologo() ? `<button type="button" class="num" data-apri="tu"><small>${esc(UI[k])}</small><b>${v}${max ? `<i>/${max}</i>` : ''}</b></button>` : '');
  testata.innerHTML = (stato ? num('vita', stato.vita, stato.max) + num('attacco', stato.attacco) + (inPrologo() ? '' : num('rami', stato.rami) + num('ruggine', stato.ruggine, RUGGINE_MAX)) : `<b>${esc(UI.titolo)}</b>`)
    + (stato ? fuochi() : '')
    + `<button type="button" id="suoni" aria-pressed="${suoni.accesi}" aria-label="${esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}" title="${esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}">${stato ? (suoni.accesi ? '♫' : '<s>♫</s>') : esc(suoni.accesi ? UI.suoniOn : UI.suoniOff)}</button>`;
  $('#suoni').onclick = () => { suoni.attiva(!suoni.accesi); mostraTestata(); };
  mostraCintura();
  for (const b of document.querySelectorAll('#testata [data-apri], #cintura [data-apri]')) b.onclick = () => apriScheda(b.dataset.apri);
}
// In fondo alla pagina, sempre in vista: chi sei, cosa porti, cosa hai capito. novita: cosa è cambiato dall'ultima volta che hai guardato
const cintura = $('#cintura'), novita = new Set();
function mostraCintura() {
  cintura.hidden = !stato || (inPrologo() && !LIBRO.sezioni[stato.dove].cintura); if (cintura.hidden) return;
  const tasto = (k, dentro, nome) => `<button type="button" data-apri="${k}" class="${novita.has(k) ? 'nuovo' : ''}">${dentro}<small>${esc(nome)}</small></button>`, posti = [...Array(ZAINO_MAX)].map((_, i) => { const o = stato.zaino[i]; return `<i class="${o ? '' : 'vuoto'}${novita.has(`posto${i}`) ? ' nuovo' : ''}">${o ? icona(o) : ''}</i>`; }).join('');
  cintura.innerHTML = tasto('tu', ritratto(), UI.scheda) + tasto('zaino', `<span class="posti">${posti}</span>`, metti(UI.zaino, { n: stato.zaino.length })) + tasto('taccuino', icona('taccuino'), UI.taccuinoBreve);
}
function segnala(avvisi) { // accende sulla cintura quello che è appena cambiato
  for (const k of [...novita]) if (k.startsWith('posto')) novita.delete(k);
  for (const [k, v] of avvisi) if (k === 'prendi' && LIBRO.oggetti[v] === 'zaino') novita.add(`posto${stato.zaino.lastIndexOf(v)}`).add('zaino'); else if (k === 'prendi') novita.add('zaino'); else if (k === 'ricorda') novita.add('tu'); else if (k === 'segno' && T.taccuino[v]) novita.add('taccuino');
}

// --- Scheda: quattro pagine. Dalla copertina si apre solo quella delle regole ---
function ritratto() { // la faccia è sempre quella; le macchie di ruggine crescono con il numero
  const r = caso(5); let m = ''; for (let i = 0; i < stato.ruggine; i++) m += macchia(84 + r() * 70, 42 + r() * 80, 2.5 + i * 0.9, r, 5);
  return `<svg class="ritratto" viewBox="62 34 104 118" aria-hidden="true">${corpoSvg({ ...HALDEN, pezzi: HALDEN.pezzi.filter((p) => ['busto', 'testa'].includes(p.id)) }, 'fermo')}<path fill="var(--ruggine)" d="${m}"/></svg>`;
}
const voce = (k, [nome, testo], azione = '') => `<div class="voce">${k}<div>${esc(nome)}<small>${esc(testo)}</small></div>${azione}</div>`, nota = (x) => `<p class="nota">${esc(x)}</p>`, titolino = (x) => `<h3>${esc(x)}</h3>`;
const PAGINE = {
  zaino() {
    const pacco = [...new Set(stato.zaino)].map((o) => { const n = stato.zaino.filter((x) => x === o).length; return voce(icona(o), [T.oggetti[o][0] + (n > 1 ? ` ×${n}` : ''), T.oggetti[o][1]], `<span class="azioni">${LIBRO.usa[o] ? `<button type="button" data-usa="${o}"${scontro || (LIBRO.usa[o].vita > 0 ? stato.vita >= stato.max : !stato.ruggine) ? ' disabled' : ''}>${esc(UI.usa)}</button>` : ''}<button type="button" data-posa="${o}"${scontro ? ' disabled' : ''}>${esc(UI.posa)}</button></span>`); }).join('');
    const terra = (stato.terra || []).map((o, i) => voce(icona(o), T.oggetti[o], `<button type="button" data-raccogli="${i}"${stato.zaino.length >= ZAINO_MAX || scontro ? ' disabled' : ''}>${esc(UI.raccogli)}</button>`)).join(''), liberi = ZAINO_MAX - stato.zaino.length;
    return titolino(metti(UI.zaino, { n: stato.zaino.length })) + nota(UI.zainoAiuto) + pacco + nota(liberi ? metti(UI.postiLiberi, { n: liberi }) : UI.zainoPieno) + (terra ? titolino(UI.terra) + nota(UI.terraAiuto) + terra : '')
      + titolino(UI.armi) + stato.armi.map((o) => voce(icona(o), T.oggetti[o])).join('') + (stato.cimeli.length ? titolino(UI.cimeli) + nota(UI.cimeliAiuto) + stato.cimeli.map((o) => voce(icona(o), T.oggetti[o])).join('') : '');
  },
  tu() {
    const unghia = CHIODO.replace('class="chiodo" viewBox="0 0 64 24"', 'viewBox="0 0 64 24"').replace(/<path class="legno"[^>]*>/, ''), riga = (k, v) => `<div class="riga"><b>${v}</b><div>${esc(UI[k])}<small>${esc(UI.spiegaNumeri[k])}</small></div></div>`;
    const gente = Object.entries(stato.ricordano).map(([p, nuovo]) => voce(icona('parola'), detti(T.persone[p]), `<button type="button" data-pensa="${p}"${nuovo && !scontro ? '' : ' disabled'}>${esc(nuovo ? UI.pensaci : UI.pensatoGia)}</button>`)).join('') || nota(UI.nessuno);
    return `<div class="capo">${ritratto()}<div>${riga('vita', `${stato.vita}<i>/${stato.max}</i>`)}${riga('attacco', stato.attacco)}${riga('rami', stato.rami)}</div></div>${riga('ruggine', `${stato.ruggine}<i>/${RUGGINE_MAX}</i>`)}<div class="chiodini" aria-hidden="true">${[...Array(RUGGINE_MAX)].map((_, i) => unghia.replace('<svg', `<svg class="${i < stato.ruggine ? 'arrugginito' : ''}"`)).join('')}</div>`
      + (stato.talenti.length ? titolino(UI.talenti) + stato.talenti.map((t) => voce(icona(t), T.talenti[t])).join('') : '') + titolino(UI.ricordano) + nota(UI.ricordanoAiuto) + gente;
  },
  taccuino() {
    const note = stato.segni.filter((g) => T.taccuino[g]).reverse().map((g) => `<li>${esc(detto(T.taccuino[g]))}</li>`).join('');
    return (stato.scopo ? titolino(UI.adesso) + `<p>${esc(T.capitoli[stato.scopo].scopo)}</p>` : '') + titolino(UI.taccuino) + (note ? `<ul class="taccuino">${note}</ul>` : nota(UI.vuoto));
  },
  regole() {
    const RISPOSTA = { guardia: 'picchia', slancio: 'coperto', scoperto: 'rischia' }, mosse = Object.keys(MODI), modi = Object.keys(MODI.guardia), media = (m, q) => { const [f, p] = medie(0, m, q); return metti(UI.faiPrendi, { f, p }); };
    const tavola = `<table><tr><td></td>${modi.map((m) => `<th>${esc(UI.modi[m][0])}</th>`).join('')}</tr>${mosse.map((q) => `<tr><th>${esc(UI.mosse[q])}</th>${modi.map((m) => `<td${RISPOSTA[q] === m ? ' class="meglio"' : ''}>${esc(media(m, q))}</td>`).join('')}</tr>`).join('')}</table>`;
    return Object.entries(T.regole).map(([t, x]) => titolino(t) + x.split('\n\n').map((p) => (p === 'TAVOLA' ? tavola : `<p>${esc(p)}</p>`)).join('')).join('');
  },
};
function riempiScheda() {
  const qui = scheda.dataset.pagina, lettere = [...(stato?.nome || UI.regole)], mangiate = stato ? Math.round(lettere.length * Math.max(0, stato.ruggine - 2) / 8) : 0, r = caso(lettere.length), ordine = lettere.map((_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).slice(0, mangiate).map((x) => x[1]);
  scheda.innerHTML = `<div class="cima"><h2 aria-label="${esc(lettere.join(''))}">${lettere.map((l, i) => `<span${ordine.includes(i) ? ' class="mangiata"' : ''}>${esc(l)}</span>`).join('')}</h2><button type="button" class="chiudi">${esc(UI.chiudi)}</button></div>`
    + (stato ? `<nav class="linguette">${Object.keys(PAGINE).map((k) => `<button type="button" data-pagina="${k}"${k === qui ? ' aria-current="page"' : ''}>${esc(UI.pagine[k])}</button>`).join('')}</nav>` : '') + PAGINE[qui]();
  $('.chiudi', scheda).onclick = () => scheda.close();
  for (const b of scheda.querySelectorAll('[data-pagina]')) b.onclick = () => apriScheda(b.dataset.pagina);
  for (const b of scheda.querySelectorAll('[data-usa]')) b.onclick = () => { effetti(stato, { ...LIBRO.usa[b.dataset.usa], lascia: [b.dataset.usa] }); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-posa]')) b.onclick = () => { effetti(stato, { lascia: [b.dataset.posa] }); (stato.terra ??= []).push(b.dataset.posa); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-raccogli]')) b.onclick = () => { effetti(stato, { prendi: stato.terra.splice(+b.dataset.raccogli, 1) }); cambiata(); };
  for (const b of scheda.querySelectorAll('[data-pensa]')) b.onclick = () => { stato.ricordano[b.dataset.pensa] = false; effetti(stato, { ruggine: -2 }); cambiata(); };
}
function cambiata() { const y = scheda.scrollTop; suoni.pagina(); salva(); mostraTestata(); riempiScheda(); scheda.scrollTop = y; }
function apriScheda(pagina) { scheda.dataset.pagina = pagina; novita.delete(pagina); if (pagina === 'zaino') segnala([]); if (stato) mostraTestata(); riempiScheda(); if (!scheda.open) scheda.showModal(); scheda.scrollTop = 0; suoni.pagina(); }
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
  const c = $('#aria'), k = c.getContext('2d'), neve = LIBRO.neve, gr = [...Array(neve ? 70 : 26)].map(() => ({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, s: 0.8 + Math.random() * 2.2, f: Math.random() * 6 })); let prima = 0;
  const aria = (t) => {
    const dt = Math.min(0.05, (t - prima) / 1000); prima = t; const q = palco.getBoundingClientRect(); if (c.width !== Math.round(q.width)) { c.width = q.width; c.height = q.height; } else k.clearRect(0, 0, c.width, c.height);
    const fuoco = palco.classList.contains('caldo'); k.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(fuoco ? '--tinta' : !neve ? '--ink' : document.body.classList.contains('giorno') ? '--tinta' : '--carta');
    for (const p of gr) { if (neve && !fuoco) { p.y += p.v * dt * 2.2; p.x -= p.v * dt * 0.9; if (p.y > 1.02) { p.y = -0.02; p.x = Math.random() * 1.3; } } else p.y -= p.v * dt * (fuoco ? 2.4 : 0.5); p.x += Math.sin(t / 900 + p.f) * 0.0006; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); } k.globalAlpha = 0.35 + Math.sin(t / 300 + p.f) * 0.3; k.beginPath(); k.ellipse(p.x * c.width, p.y * c.height, p.s, p.s * 1.5, p.f, 0, 7); k.fill(); }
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
    setTimeout(() => { if (!b.isConnected) return; suoni.pagina(); fatto(+b.dataset.i); }, calmo ? 0 : 560);
  };
}
const premi = () => new Promise((ok) => ascolta(ok));
const vassoio = () => `<button type="button" class="vassoio" aria-label="${esc(UI.dado)}"><canvas></canvas><small>${esc(UI.dado)}</small></button>`;

// --- Copertina e personaggio ---
function copertina() {
  stato = null; inizio = null; novita.clear(); document.body.classList.remove('fissa'); const p = carica(), nome = p?.stato.nome; scena('titolo'); if (LIBRO_N > 1) { seguito(p, nome); return; }
  foglio(`<p class="occhiello">${esc(UI.sottotitolo)}</p><h1 tabindex="-1">${esc(UI.titolo)}</h1>${alSeguito()}${p ? bottone(metti(UI.riprendi, { nome }), /^\d/.test(p.stato.dove) ? p.stato.dove : '', 1) : ''}<label for="nome">${esc(UI.nome)}</label><input id="nome" maxlength="12" autocomplete="off" spellcheck="false" value="Halden"><p class="nota">${esc(UI.nomeAiuto)}</p>${bottone(UI.inizia)}${bottone(UI.senzaPrologo, '', 2, { nota: UI.senzaPrologoNota })}${p ? `<p class="nota">${esc(metti(UI.sostituisce, { nome }))}</p>` : ''}<button type="button" class="guarda regole">${esc(UI.regole)}</button>`);
  $('#nome').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('.scelta[data-i="0"]').click(); }); $('.guarda').onclick = () => apriScheda('regole');
  ascolta((i) => { if (i === 3) location.href = LIBRO.dopo; else if (i === 1) { ({ stato, inizio } = p); mostra(); } else creazione($('#nome').value.trim().slice(0, 12) || 'Halden', i === 2); });
}

// La scheda messa da parte alla fine di un libro, se c'è
const schedaDi = (n) => { try { return JSON.parse(localStorage.getItem(`chiodi_libro${n}`))?.stato; } catch { return null; /* finestra privata */ } };
const alSeguito = () => (LIBRO.dopo && schedaDi(LIBRO_N) ? bottone(UI.alSeguito, '', 3) : '');

// Dal secondo libro in poi si parte dalla scheda messa da parte alla fine di quello prima. Con ?prova nell'indirizzo, per chi collauda, da una scheda qualunque
function seguito(p, nome) {
  let prima = schedaDi(LIBRO_N - 1);
  if (!prima && location.search === '?prova') prima = LIBRO.prova;
  foglio(`<p class="occhiello">${esc(UI.sottotitolo)}</p><h1 tabindex="-1">${esc(UI.titolo)}</h1>${p ? bottone(metti(UI.riprendi, { nome }), /^\d/.test(p.stato.dove) ? p.stato.dove : '', 1) : ''}${prima ? bottone(metti(UI.parti, prima), '', 0, { nota: UI.partiNota }) : `<p>${esc(UI.mancaPrima)}</p>${bottone(UI.vaiPrima, '', 2)}`}<button type="button" class="guarda regole">${esc(UI.regole)}</button>`);
  $('.guarda').onclick = () => apriScheda('regole');
  ascolta((i) => {
    if (i === 2) { location.href = LIBRO.prima; return; } if (i === 1) { ({ stato, inizio } = p); mostra(); return; }
    const { nome: n, attacco, max, rami, ruggine, talenti, armi, zaino, cimeli, segni, ricordano, spiegate } = JSON.parse(JSON.stringify(prima));
    inizio = { nome: n, attacco, vita: max, max, rami, ruggine, talenti, armi, zaino, cimeli, segni, ricordano, spiegate, viste: [], dove: 'rapporto' }; stato = JSON.parse(JSON.stringify(inizio)); vaiA('p1');
  });
}

// Il personaggio nasce durante il prologo (prologo.js): una scheda vuota che si riempie pagina dopo pagina
function creazione(nome, salta) { stato = { ...nuovaScheda(nome, 0, 0, []), armi: [], zaino: [], cimeli: [], ruggine: 0, dove: 'p1', salta }; inizio = { ...stato }; vaiA(salta ? 'p4' : 'p1'); }
async function tira(s, testa) {
  const [cosa, base] = s.tiro; foglio(`${testa}${vassoio()}<p class="esito" aria-live="polite"></p><div class="poi"></div>`);
  if (stato.tiro === undefined) stato.tiro = await new Dado($('.vassoio'), calmo).tiro(); else $('.vassoio').remove(); // ricaricando la pagina il dado resta quello
  const n = stato.tiro || 10; stato[cosa] = base + n; if (cosa === 'vita') stato.max = stato.vita; salva(); mostraTestata();
  $('.esito').innerHTML = `${base} + ${n} = <b>${base + n}</b>`; $('.poi').innerHTML = bottone(UI.avanti) + (stato.ritirato || n > 7 ? '' : bottone(UI.ritira, '', 1, { nota: UI.ritiraNota }));
  if (await premi()) { stato.ritirato = true; delete stato.tiro; tira(s, testa); } else vaiA(s.scelte[0].vai);
}
function finePrologo() { if (LIBRO_N > 1) { daCapo(); return; } const { nome, attacco, vita, talenti, spiegate } = stato; inizio = { ...nuovaScheda(nome, attacco, vita, talenti), spiegate }; daCapo(); }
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
function daCapo() { const spiegate = stato?.spiegate; stato = JSON.parse(JSON.stringify(inizio)); if (spiegate) stato.spiegate = spiegate; novita.clear(); salva(); mostra(); } // le spiegazioni già lette non tornano

// --- Sezioni ---
// Le regole si spiegano la prima volta che servono, due alla volta al massimo. Si ricorda dove, così ricaricando la pagina la spiegazione c'è ancora
function spiega(...quali) {
  const gia = (stato.spiegate ??= {}), ora = quali.flat().filter((k) => k && (gia[k] ?? stato.dove) === stato.dove).slice(0, 2); for (const k of ora) gia[k] = stato.dove;
  return ora.map((k) => `<aside class="spiega"><b>${esc(UI.comeFunziona)}</b> ${esc(T.spiega[k])}</aside>`).join('');
}
const capitoloDi = (dove) => +dove.slice(8) || 1; // 'rapporto' apre il primo capitolo, 'rapporto3' il terzo
const rapporto = (t) => `<div class="rapporto"><h2 tabindex="-1">${esc(t.intestazione)}</h2>${paragrafi(t.text)}</div>`;
function vaiA(id, scelta) { const avvisi = entra(stato, id, scelta); salva(); mostra(avvisi); }
const elenca = (tutti) => { const avvisi = tutti.filter(([k, v]) => k !== 'segno' || T.taccuino[v]); return avvisi.length ? `<ul class="avvisi">${avvisi.map(([k, v]) => `<li class="${(k === 'vita' && v < 0) || (k === 'ruggine' && v > 0) || k === 'lascia' || k === 'dimentica' ? 'male' : ''}">${esc(metti(UI.avvisi[k], { n: typeof v === 'number' ? conSegno(v) : '', x: k === 'segno' ? detto(T.taccuino[v]) : detto((T.oggetti[v] || T.persone[v] || [''])[0]) }))}</li>`).join('')}</ul>` : ''; };

function mostra(avvisi = []) { // disegna il punto in cui si è: si usa sia andando avanti sia riprendendo una partita
  const id = stato.dove, z = LIBRO.sezioni[id] || {}; segnala(avvisi); document.body.classList.toggle('fissa', !!(z.cerca || z.gesto || z.colpi || z.tieni || z.spala || z.ciotole || z.equilibrio || (z.scelte || []).some((c) => c.gira || c.qui))); // se il disegno si tocca, sul telefono resta in vista
  for (const x of palco.querySelectorAll('.qui')) x.remove(); palco.onclick = palco.onpointerdown = palco.onpointermove = null; palco.classList.remove('gira');
  if (/^rapporto/.test(id)) {
    const n = capitoloDi(id), c = LIBRO.capitoli[n], t = T.capitoli[n]; scena(c.scena, !c.giorno);
    stato.scopo = n; salva();
    foglio(`<p class="occhiello">${esc(t.titolo)}</p>${rapporto(t)}<p class="scopo"><b>${esc(UI.adesso)}</b> ${esc(t.scopo)}</p>${bottone(n > 1 ? UI.continua : UI.aLeggere, c.inizio)}`); ascolta(() => vaiA(c.inizio)); return;
  }
  const s = LIBRO.sezioni[id], t = T.sezioni[id]; scena([s.scena].flat().length > 1 ? s.scena.map((x) => (Array.isArray(x) ? vale(stato, x[0]) && x[1] : x)).find(Boolean) : s.scena, !s.giorno);
  const inVista = (s.scelte || []).filter((c) => visibile(stato, c)), testa = `<h2${t.titolo ? '' : ' class="numero-sezione"'} tabindex="-1">${esc(t.titolo || id)}</h2>${paragrafi(t.text)}${spiega(['cerca', 'tieni', 'svelto', 'prova', 'spala', 'ciotole', 'equilibrio'].filter((k) => s[k]), s.scontro && (s.scontro.zuffa ? 'zuffa' : 'scontro'), inVista.some((c) => c.gira) && 'gira')}`;
  const scelte = () => (s.scelte || []).map((c, i) => (visibile(stato, c) ? bottone(t.scelte[i], id[0] === 'p' ? '' : c.vai, i, { bestia: c.bestia, spento: !possibile(stato, c), qui: c.qui, nota: c.talento ? (stato.talenti.includes(c.talento) ? T.talenti[c.talento][0] : metti(UI.serve, { nome: T.talenti[c.talento][0] })) : c.bestia ? UI.bestia : costo(c) ? metti(UI.costa, { n: costo(c), ho: stato.rami }) : '' }) : '')).join('');
  const vai = (i) => (s.finisce ? finePrologo() : vaiA(s.scelte[i].vai, s.scelte[i])), ha = (k, v) => avvisi.some((a) => a[0] === k && (!v || a[1] > 0));
  const regole = spiega(inVista.length && !inPrologo() && 'scelte', ha('pieno') && 'pieno', ha('prendi') && !inPrologo() && 'zaino', inVista.some((c) => c.bestia) && 'bestia', ha('ruggine', 1) && 'ruggine', inVista.some((c) => c.talento && !stato.talenti.includes(c.talento)) && 'talento', inVista.some(costo) && 'rami', ha('ricorda') && 'ricorda', avvisi.some(([k, v]) => k === 'segno' && T.taccuino[v]) && 'segno'); salva();
  const dopo = () => elenca(avvisi) + regole + scelte(), pronte = (via = vai) => { ascolta(via); segnaQui(s); };
  if (s.fine || s.capitolo) { fine(s, testa, avvisi); return; }
  if (s.tiro) { tira(s, testa); return; }
  if (s.talenti) { scegliTalenti().then((l) => { stato.talenti = l; if (stato.salta) finePrologo(); else vaiA(s.scelte[0].vai); }); return; }
  if (s.gesto) { gesto(s, t, testa, dopo, pronte); return; }
  if (s.colpi) { colpi(s, t, testa, dopo, pronte); return; }
  if (s.cerca) { cerca(s, t, testa, dopo, pronte); return; }
  if (s.spala) { spala(s, t, testa, dopo, pronte); return; }
  if (s.ciotole) { ciotole(s.ciotole, testa + elenca(avvisi)); return; }
  if (s.equilibrio) { equilibrio(s.equilibrio, testa + elenca(avvisi)); return; }
  if (s.tieni) { tieni(s.tieni, t.tieni, testa + elenca(avvisi)); return; }
  if (s.parola) { parola(s.parola, t.risposte, testa + elenca(avvisi), scelte, vai); return; }
  if (s.prova) { prova(s.prova, testa + elenca(avvisi)); return; }
  if (s.scontro) {
    const f = s.scontro, e = LIBRO.nemici[f.nemico]; if (stato.scontro) { combatti(f); return; }
    const [tot, voci] = attaccoIn(stato, f), nome = T.nemici[f.nemico];
    const nota = `<p class="nota">${esc(metti(f.zuffa ? UI.controZuffa : UI.contro, { nome, a: e.attacco, v: f.vita || e.vita }))}<br>${esc(metti(UI.tuoAttacco, { tot }))}${voci.length ? ` (${esc([stato.attacco, ...voci.map(([n, q]) => `${(T.talenti[n] || [T.altro[n]])[0]} ${conSegno(q)}`)].join(', '))})` : ''}</p>`;
    foglio(testa + elenca(avvisi) + (f.finta ? '' : nota) + regole + bottone(f.finta ? UI.prova1 : UI.combatti, '', 'x') + scelte()); pronte((i) => (Number.isNaN(i) ? combatti(f) : vai(i))); return;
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
  foglio(`${testa}<p class="nota">${esc(t.nota || UI.cerca)}</p><div class="trovati" aria-live="polite"></div><div class="poi"></div><div class="aiuto"></div>`);
  const trova = (i) => {
    if (trovati.has(i)) return; trovati.add(i); const [x, y, R, fa] = punti[i], [nome, testo] = t.cerca[i]; cerchio(x, y, R * 0.8, 'qui trovato'); suoni.osso(0.7); $(`[data-trova="${i}"]`, palco)?.classList.add('si');
    const avvisi = effetti(stato, fa); segnala(avvisi); salva(); mostraTestata(); $('.trovati').insertAdjacentHTML('beforeend', `<div class="trovato"><p><i>${esc(nome)}.</i> ${esc(testo)}</p>${elenca(avvisi)}</div>`);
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

// Grattare via neve, brina o ghiaccio: sotto c'è il disegno
function spala(s, t, testa, dopo, pronte) {
  const { basta = 0.72, sopra = 'neve' } = s.spala, svg = $('svg', palco), NS = 'http://www.w3.org/2000/svg', celle = []; for (let x = 170; x <= 830; x += 66) for (let y = 60; y <= 560; y += 62) celle.push([x, y]);
  const g = document.createElementNS(NS, 'g'); g.innerHTML = `<mask id="tolta" maskUnits="userSpaceOnUse" x="-80" y="-80" width="1160" height="790"><rect x="-80" y="-80" width="1160" height="790" fill="#fff"/><g id="passate"></g></mask><g mask="url(#tolta)">${coperta(sopra, caso(9))}</g>`; svg.append(g);
  const via = $('#passate'), tot = celle.length; let ultimo = null, finito = false;
  const gratta = (x, y, R = 74) => { // ogni passata toglie un cerchio storto
    if (finito || (ultimo && Math.hypot(ultimo[0] - x, ultimo[1] - y) < 20)) return; if (!ultimo || Math.hypot(ultimo[0] - x, ultimo[1] - y) > 90) suoni[s.spala.suono || 'soffio'](); ultimo = [x, y]; const c = document.createElementNS(NS, 'path'); c.setAttribute('d', curva(irregolare([[x - R, y], [x, y - R * 0.8], [x + R, y], [x, y + R * 0.8]], caso(Math.round(x + y * 3)), R * 0.14, 30))); via.append(c);
    for (let i = celle.length; i--;) if (Math.hypot(celle[i][0] - x, celle[i][1] - y) < R) celle.splice(i, 1);
    if (1 - celle.length / tot >= basta) { finito = true; palco.onpointerdown = palco.onpointermove = null; palco.classList.remove('gira'); g.style.transition = 'opacity .7s'; g.style.opacity = 0; setTimeout(() => g.remove(), calmo ? 0 : 700); $('.poi').innerHTML = paragrafi(t.dopo) + dopo(); pronte(); }
  };
  foglio(`${testa}<p class="nota">${esc(UI.spala[sopra])}</p><div class="poi">${bottone(UI.spalaBottone[sopra])}</div>`);
  palco.onpointerdown = palco.onpointermove = (e) => { if (e.type === 'pointerdown' || e.pointerType !== 'mouse' || e.buttons) gratta(...puntoIn(e)); }; palco.classList.add('gira');
  $('.poi .scelta').onclick = () => { for (let i = 0; i < 4 && celle.length && !finito; i++) { ultimo = null; const [x, y] = celle[Math.floor(i * celle.length / 4)]; gratta(x, y, 100); } };
}

// Le ciotole: le porzioni sono meno delle bocche, e si tocca chi mangia
function ciotole(c, testa) {
  const chi = aTavola(stato), solo = chi.filter((k) => k === LIBRO.prepotente && stato.segni.includes(`fame-${k}`)), mangia = new Set(solo); let n = porzioni(stato, c), detta = ''; // il prepotente, la seconda volta, si serve da solo
  const gr = chi.map((k) => { const [x, y] = LIBRO.gente[k], e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', 'ciotola'); e.innerHTML = ciotola(x, y, T.gente[k].split(' ').pop()); $('svg', palco).append(e); e.onclick = () => tocca(k); return e; });
  foglio(`${testa}<p class="conto" aria-live="polite"></p><div class="bocche">${chi.map((k) => `<button type="button" data-k="${k}">${esc(T.gente[k])}${stato.segni.includes(`fame-${k}`) ? `<small>${esc(stato.segni.includes(`fame2-${k}`) ? UI.digiuno2 : UI.digiuno)}</small>` : ''}</button>`).join('')}</div><p class="esito detta" aria-live="polite"></p><div class="poi"></div>`);
  const tocca = (k) => { if ($('.piantato')) return; if (solo.includes(k)) { detta = T.ciotole[k].solo[0]; } else if (mangia.delete(k)) detta = scegli(T.ciotole[k].no); else if (mangia.size < n) { mangia.add(k); detta = scegli(T.ciotole[k].si); suoni.acqua(); } else detta = UI.pentolaVuota; mostraTutto(); };
  const scegli = (l) => l[(stato.viste.length + mangia.size) % l.length];
  const mostraTutto = () => {
    const restano = Math.min(n, chi.length) - mangia.size; chi.forEach((k, i) => { gr[i].classList.toggle('piena', mangia.has(k)); const b = $(`[data-k="${k}"]`, pagina); b.setAttribute('aria-pressed', mangia.has(k)); b.onclick = () => tocca(k); });
    $('.conto').textContent = metti(UI.porzioni, { n, r: restano, c: chi.length }); $('.detta').textContent = detta; const raz = stato.zaino.includes('razione') && n < chi.length;
    $('.poi').innerHTML = (raz ? bottone(UI.mettiRazione, '', 1) : '') + bottone(restano ? metti(UI.ancoraPorzioni, { n: restano }) : UI.servito, restano ? '' : c.vai, 0, { spento: restano > 0 });
    ascolta((i) => { if (i) { effetti(stato, { lascia: ['razione'] }); n++; salva(); mostraTestata(); detta = ''; mostraTutto(); return; } servi(stato, [...mangia]); vaiA(c.vai); });
  };
  mostraTutto();
}

// Stare in piedi: il corpo pende, e si tira dall'altra parte finché non si è passati
function equilibrio(p, testa) {
  foglio(`${testa}<p class="nota">${esc(UI.equilibrio)}</p><div class="tempo pende"><i></i><em></em></div><div class="lati"><button type="button">${esc(UI.sinistra)}</button><button type="button">${esc(UI.destra)}</button></div><div class="svelto fermo"><i></i></div><div class="poi"></div>`);
  if (calmo) { pagina.querySelectorAll('.nota, .pende, .lati, .fermo').forEach((e) => e.remove()); $('.poi').innerHTML = bottone(UI.passa, p.riesci); ascolta(() => vaiA(p.riesci)); return; }
  const ago = $('.pende em'), barra = $('.fermo i'), [sx, dx] = pagina.querySelectorAll('.lati button'), qui = stato.dove; let x = 0, v = 0.12 * (Math.random() < 0.5 ? -1 : 1), spinta = 0, t = 0, prima = performance.now(); const f = Math.random() * 6;
  const tira = (q) => (e) => { e.preventDefault(); spinta = q; suoni.passo(); }, molla = () => { spinta = 0; };
  for (const [b, q] of [[sx, -1], [dx, 1]]) { b.onpointerdown = tira(q); b.onpointerup = b.onpointerleave = b.onpointercancel = molla; b.oncontextmenu = (e) => e.preventDefault(); }
  palco.onpointerdown = (e) => { const q = palco.getBoundingClientRect(); tira(e.clientX < q.left + q.width / 2 ? -1 : 1)(e); }; palco.onpointerup = palco.onpointercancel = molla;
  const tasto = (e) => { const q = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!q || !ago.isConnected) return; e.preventDefault(); if (e.type === 'keydown') spinta = q; else molla(); }; addEventListener('keydown', tasto); addEventListener('keyup', tasto);
  const fine1 = (dove) => { removeEventListener('keydown', tasto); removeEventListener('keyup', tasto); palco.onpointerdown = palco.onpointerup = null; palco.style.setProperty('--piega', '0deg'); if (stato?.dove === qui) vaiA(dove); };
  const passo = (q) => {
    if (!ago.isConnected || stato?.dove !== qui) { removeEventListener('keydown', tasto); removeEventListener('keyup', tasto); return; } const dt = Math.max(0, Math.min(0.04, (q - prima) / 1000)); prima = q; t += dt;
    v += (x * 2 + Math.sin(t * 1.7 + f) * 1.2 + Math.sin(t * 3.9 + f * 2) * 0.8 + spinta * 3.4 - v * 3.4) * dt; x += v * dt; // pende sempre di più dalla parte dove già pende; misure provate con riflessi da tre a sei decimi
    ago.style.left = `${50 + Math.max(-1, Math.min(1, x)) * 47}%`; barra.style.transform = `scaleX(${Math.min(1, t / p.sec)})`; palco.style.setProperty('--piega', `${(x * 13).toFixed(1)}deg`); palco.style.setProperty('--g', Math.min(1, t / p.sec));
    if (Math.abs(x) >= 1) { suoni.tonfo(); fine1(p.fallisci); } else if (t >= p.sec) { suoni.passo(); fine1(p.riesci); } else requestAnimationFrame(passo);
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
  foglio(testa + elenca(avvisi) + (s.fine === 'libro' ? alSeguito() : '') + bottone(UI.ricomincia) + bottone(UI.daCapo, '', 1)); const i = await premi(); if (i === 3) location.href = LIBRO.dopo; else if (i) copertina(); else daCapo();
}
// Finito il libro: un talento in più, un po' di forza, e la scheda messa da parte per il prossimo. Si sceglie una volta sola
async function epilogo(testa) {
  if (!stato.finito) {
    foglio(`<div class="rapporto">${testa}</div>${bottone(UI.porti)}`); await premi();
    const [t] = await scegliTalenti(LIBRO.talenti.filter((x) => !stato.talenti.includes(x)), 1, [UI.talentoNuovo, UI.talentoNuovoTesto, UI.talentoFatto, UI.talentoManca]);
    foglio(`<h2 tabindex="-1">${esc(UI.crescita)}</h2><p>${esc(UI.crescitaTesto)}</p>${bottone(UI.piuAttacco)}${bottone(UI.piuVita, '', 1)}`); if (await premi()) stato.max += 3; else stato.attacco++;
    stato.talenti.push(t); stato.vita = stato.max; stato.finito = true; salva(); try { localStorage.setItem(`chiodi_libro${LIBRO_N}`, JSON.stringify({ v: 1, stato })); } catch { /* come per la partita */ }
  }
  const conta = (o) => Object.keys(o).length, gente = Object.keys(stato.ricordano).map((p) => `<div class="voce">${icona('parola')}<div>${esc(detto(T.persone[p][0]))}<small>${esc(detto(T.persone[p][1]))}</small></div></div>`).join('');
  return `<p class="occhiello">${esc(UI.sottotitolo)}</p><h2 tabindex="-1">${esc(UI.finito)}</h2><p>${esc(T.finali[stato.segni.find((x) => T.finali[x])])}</p><p>${esc(metti(UI.letture, { n: stato.viste.length, m: Object.keys(LIBRO.sezioni).filter(Number).length, a: stato.segni.filter((x) => T.taccuino[x]).length, b: conta(T.taccuino) }))}</p><h3>${esc(UI.ricordano)}</h3>${gente || `<p class="nota">${esc(UI.nessuno)}</p>`}<p class="nota">${esc(metti(UI.salvata, stato))}</p>`;
}

async function combatti(f) {
  const e = LIBRO.nemici[f.nemico], max = f.vita || e.vita, gia = stato.scontro || {}, scegli = (l) => l[Math.floor(Math.random() * l.length)];
  const eroe = { nome: stato.nome, scudo: scudoDi(stato), attacco: attaccoIn(stato, f)[0], vita: f.zuffa ? gia.io ?? FIATO : f.finta ? gia.io ?? stato.max : stato.vita, max: f.zuffa ? FIATO : stato.max }, nemico = { nome: T.nemici[f.nemico], attacco: e.attacco, vita: gia.lui ?? max, max };
  let giro = gia.giro || 0, mossa = gia.mossa; const segna = () => { if (!f.zuffa && !f.finta) stato.vita = Math.max(0, eroe.vita); stato.scontro = { io: eroe.vita, lui: nemico.vita, giro, mossa }; salva(); };
  palco.dataset.scena = 'arena'; document.body.classList.add('in-scontro'); segna();
  scontro = new Scontro(palco, macchie, eroe, nemico, calmo, { chi: f.nemico, zuffa: f.zuffa, finta: f.finta, buio: f.buio, spenta: f.spenta, dove: f.dove });
  const gap = eroe.attacco - e.attacco; // al buio la mossa non si vede, a meno di avere fiuto o di combattere già a orecchio
  const annuncia = () => { const vede = !palco.classList.contains('buio') || f.spenta || stato.talenti.includes('fiuto'), m = vede ? mossa : 'guardia', [a, b] = vede ? [UI.mosse[mossa], T.mosse[f.nemico][mossa]] : [UI.mosse.buio, T.mosse.buio]; scontro.annuncia(m); $('.mossa').dataset.m = vede ? mossa : 'buio'; $('.mossa').innerHTML = `<b>${esc(a)}</b> ${esc(b[(giro + stato.viste.length) % b.length])}${f.finta ? `<br><i>${esc(UI.consigli[mossa])}</i>` : ''}`; for (const [k, i] of Object.entries(UI.modi)) { const [fai, prendi] = medie(gap, k, m, eroe.scudo); $(`[data-modo="${k}"]`).innerHTML = `${esc(i[1])}<em>${metti(esc(UI.faiPrendi), { f: `<b>${fai}</b>`, p: `<b>${prendi}</b>` }).replace(', ', '<br>')}</em>`; } };
  foglio(`<p class="mossa" aria-live="polite"></p><div class="modi" role="radiogroup" aria-label="${esc(UI.come)}">${Object.keys(UI.modi).map((m) => `<label><input type="radio" name="modo" value="${m}"${m === 'picchia' ? ' checked' : ''}><span>${esc(UI.modi[m][0])}<small data-modo="${m}"></small></span></label>`).join('')}</div>${vassoio()}<p class="esito" aria-live="polite"></p><p class="nota">${esc(UI.fretta)}</p><div class="poi"></div>`);
  let scappa; const via = new Promise((ok) => { scappa = ok; });
  const dado = new Dado($('.vassoio'), calmo); window.dadoDiProva = dado;
  while (eroe.vita > 0 && nemico.vita > 0) {
    mossa ??= f.mosse?.[giro] ?? mossaNuova(); segna(); annuncia();
    if (f.fuga && giro >= (f.dopo || 1)) { $('.poi').innerHTML = f.finta ? bottone(UI.basta) : bottone(UI.scappa, f.fuga); $('.poi .scelta').onclick = () => scappa(true); }
    const n = await Promise.race([dado.tiro(), via]); if (n === true) { document.body.classList.remove('in-scontro'); scontro.chiudi(); scontro = null; vaiA(f.fuga); return; }
    $('.poi').innerHTML = ''; const [dN, dE] = await scontro.round(n, $('[name=modo]:checked').value, mossa); giro++; mossa = undefined; segna(); mostraTestata();
    const voce = dN === 0 && dE === 0 ? 'nulla' : dN >= 7 && dE <= 1 ? 'forte' : dN > dE ? 'bene' : dN === dE ? 'pari' : 'male';
    const mezzo = Math.max(-12, Math.min(12, gap)) / 2; $('.esito').innerHTML = `<small>${esc(metti(UI.conto, { d: n || 10, g: mezzo ? metti(mezzo > 0 ? UI.contoPiu : UI.contoMeno, { g: String(Math.abs(mezzo)).replace('.', ',') }) : '', f: dN, p: dE }))}</small>${esc((scontro.spenta ? `${UI.lampadaSpenta} ` : '') + scegli(T.commenti[f.nemico][voce]))}`; scontro.spenta = false;
  }
  const vinto = await scontro.finale(), dove = vinto ? f.vinci : f.perdi; document.body.classList.remove('in-scontro');
  $('.vassoio').remove(); $('.modi').remove(); $('.mossa').remove(); $('.foglio .nota').remove(); $('.esito').textContent = vinto || f.finta ? UI.vinto : f.zuffa ? UI.persoZuffa : UI.perso; $('.poi').innerHTML = bottone(UI.continua, f.finta ? '' : dove);
  await premi(); scontro.chiudi(); scontro = null; if (f.zuffa) { const prima = stato.vita; stato.vita = dopoZuffa(stato, eroe.vita); const a = entra(stato, dove); if (stato.vita !== prima) a.unshift(['vita', stato.vita - prima]); salva(); mostra(a); } else vaiA(dove);
}

copertina();
