// Le regole senza schermo: cosa puoi fare e cosa ti succede. Le usa il gioco e le usa il controllo automatico.
const ZAINO_MAX = 8, RUGGINE_MAX = 10, FIATO = 12;

const nuovaScheda = (nome, attacco, vita, talenti) => ({
  nome, attacco, vita, max: vita, rami: 15, ruggine: 2, talenti,
  armi: ['gancio', 'coltello'], zaino: ['razione', 'razione', 'unguento'], cimeli: ['anello'],
  segni: [], ricordano: {}, viste: [], dove: 'rapporto',
});

// "fiuto", "!venduto", "#300" (sezione già letta), "ruggine>=4", "visita*>=3" (quanti segni cominciano così); più condizioni si uniscono con &
function vale(s, cond) {
  return !cond || cond.split('&').every((c) => {
    if (c[0] === '!') return !vale(s, c.slice(1));
    if (c[0] === '#') return s.viste.includes(c.slice(1));
    const m = c.match(/^([\w-]+)(\*?)>=(\d+)$/);
    return m ? (m[2] ? s.segni.filter((g) => g.startsWith(m[1])).length : s[m[1]]) >= +m[3] : [s.talenti, s.segni, s.armi, s.zaino, s.cimeli, Object.keys(s.ricordano)].some((l) => l.includes(c));
  });
}

// Applica gli effetti e restituisce cosa è cambiato, da mostrare sotto al testo: [[cosa, valore], ...]
function effetti(s, fa) {
  const avvisi = [], conta = (k, n) => {
    const prima = s[k], [min, max] = { vita: [1, s.max], rami: [0, Infinity], ruggine: [0, RUGGINE_MAX] }[k]; // fuori dagli scontri non si muore mai
    s[k] = Math.max(min, Math.min(max, prima + n)); if (s[k] !== prima) avvisi.push([k, s[k] - prima]);
  };
  for (const f of [fa || []].flat()) {
    if (!vale(s, f.se)) continue;
    for (const k of ['vita', 'rami', 'ruggine']) if (f[k]) conta(k, f[k]);
    for (const o of f.lascia || []) for (const l of [s.armi, s.zaino, s.cimeli]) if (l.includes(o)) { l.splice(l.indexOf(o), 1); avvisi.push(['lascia', o]); }
    for (const o of f.prendi || []) {
      const dove = window.LIBRO.oggetti[o];
      if (dove === 'zaino' && s.zaino.length >= ZAINO_MAX) { (s.terra ??= []).push(o); avvisi.push(['pieno', o]); } else { s[dove].push(o); avvisi.push(['prendi', o]); }
    }
    for (const g of f.segni || []) if (!s.segni.includes(g)) { s.segni.push(g); avvisi.push(['segno', g]); }
    for (const p of f.ricorda || []) if (!(p in s.ricordano)) { s.ricordano[p] = true; avvisi.push(['ricorda', p]); }
    for (const p of f.dimentica || []) if (p in s.ricordano) { delete s.ricordano[p]; avvisi.push(['dimentica', p]); }
    if (f.mangia) {
      if (s.talenti.includes('lacci')) avvisi.push(['coniglio']);
      else if (s.zaino.includes('razione')) { s.zaino.splice(s.zaino.indexOf('razione'), 1); avvisi.push(['mangia']); } else conta('vita', -3);
    }
  }
  return avvisi;
}

const costo = (c) => [c.fa || []].flat().reduce((n, f) => n - Math.min(0, f.rami || 0), 0);
const accesi = (s) => 5 - s.segni.filter((g) => g.startsWith('spento')).length; // quanti dei cinque fuochi
const visibile = (s, c) => vale(s, c.se);
const possibile = (s, c) => visibile(s, c) && (!c.talento || s.talenti.includes(c.talento)) && s.rami >= costo(c);

// Si entra in una sezione: prima gli effetti della scelta, poi quelli della sezione. A Ruggine dieci non si torna più
function entra(s, id, scelta) {
  const sez = window.LIBRO.sezioni[id], avvisi = effetti(s, scelta?.fa);
  delete s.scontro; delete s.tiro; delete s.terra; s.dove = id; if (!s.viste.includes(id)) s.viste.push(id);
  avvisi.push(...effetti(s, sez.fa));
  return s.ruggine >= RUGGINE_MAX && !sez.fine ? [...avvisi, ...entra(s, window.LIBRO.perso)] : avvisi;
}

// Attacco in uno scontro, con l'elenco di chi ha contribuito
function attaccoIn(s, dati) {
  const voci = [];
  if (!dati.zuffa && s.talenti.includes('mano')) voci.push(['mano', 2]);
  if (!dati.zuffa && s.segni.includes('affilato')) voci.push(['affilato', 1]);
  for (const b of dati.bonus || []) if (vale(s, b.se)) voci.push([b.nome, b.n]);
  return [voci.reduce((n, v) => n + v[1], s.attacco), voci];
}
// Le ciotole: quante porzioni, chi c'è a tavola, e cosa succede a chi salta. Chi è generoso passa la sua, e non mangia mai
const porzioni = (s, c) => c.base + (c.piu || []).reduce((n, p) => n + (vale(s, p.se) ? p.n : 0), 0);
const aTavola = (s) => Object.keys(window.LIBRO.gente).filter((k) => !s.segni.some((g) => g === `morto-${k}` || g === `via-${k}`));
function servi(s, mangia) {
  const chi = aTavola(s), dono = window.LIBRO.generoso; if (mangia.includes(dono)) { const a = chi.find((k) => k !== dono && !mangia.includes(k)); mangia = mangia.filter((k) => k !== dono).concat(a || []); }
  return effetti(s, chi.filter((k) => !mangia.includes(k)).map((k) => (k === 'tu' ? { vita: -4 } : { segni: [s.segni.includes(`fame-${k}`) ? `fame2-${k}` : `fame-${k}`] })));
}
const scudoDi = (s) => (s.talenti.includes('conciata') ? 1 : 0); // quanto toglie la pelle conciata a ogni colpo preso
const bonusProva = (s, p) => p.bonus.filter((b) => vale(s, b.se)).map((b) => [b.nome, b.n]);
// In una zuffa si perde il fiato; alla fine un terzo di quello perso diventa Vita
const dopoZuffa = (s, fiato) => Math.max(1, s.vita - Math.round((FIATO - Math.max(0, fiato)) / 3));
