// Il prologo: dove sei, chi sei, cosa devi fare, e le regole imparate facendo. Sono sezioni come le altre, con le stesse meccaniche, ma fuori dal conto del libro.
// tiro: [cosa, base] tira un dado per la scheda. talenti: se ne scelgono cinque. finisce: da qui comincia il libro.
Object.assign(LIBRO.sezioni, {
  p1: { scena: 'sera', cerca: { punti: [[195, 470, 66], [345, 510, 66], [500, 526, 66], [655, 510, 66], [805, 470, 66]] }, scelte: [{ vai: 'p2' }] },
  p2: { scena: 'tu', cerca: { punti: [[530, 188, 52], [612, 262, 50], [640, 400, 70]] }, scelte: [{ vai: 'p3' }] },
  p3: { scena: 'notti', gesto: { nome: 'notti', volte: 4, suono: 'soffio' }, scelte: [{ vai: 'p4' }] },
  p4: { scena: 'bottega', tiro: ['attacco', 10], scelte: [{ vai: 'p5' }] },
  p5: { scena: 'bottega', tiro: ['vita', 20], scelte: [{ vai: 'p6' }] },
  p6: { scena: 'bottega', talenti: true, scelte: [{ vai: 'p7' }] },
  p7: { scena: 'appeso', scontro: { nemico: 'quarto', finta: true, dove: 'bottega', mosse: ['guardia', 'slancio', 'scoperto'], fuga: 'p8', dopo: 3, vinci: 'p8', perdi: 'p8' }, scelte: [{ vai: 'p8' }] },
  p8: { scena: 'sacco', cintura: true, finisce: true, cerca: { punti: [[225, 300, 85], [420, 330, 80], [610, 320, 85], [795, 320, 80]].map((p, i) => [...p, { prendi: [['gancio'], ['coltello'], ['razione', 'razione'], ['unguento']][i] }]) }, scelte: [{ vai: 'rapporto' }] },
});
Object.assign(TESTI.sezioni, TESTI.prologo);
LIBRO.nemici.quarto = { attacco: 15, vita: 34 };

// Un quarto di bue appeso a una corda: dondola, e quando torna indietro picchia
const QUARTO = {
  terra: 300, centro: 100, seme: 61,
  pezzi: [
    { id: 'corda', su: 'bacino', perno: [100, -150], disegno: (r) => sagoma([[97, -190, S], [103, -190, S], [103, 14, S], [97, 14, S]], r, 1) + `<path ${INK} ${BORDO} d="M96 8C112 8 116 26 104 32C96 36 92 46 100 54L94 58C82 46 86 32 98 26C104 22 102 14 95 15Z"/>` + segni(tratteggio(98, -180, 98, 0, 16, 5, 4, 1, r)) },
    { id: 'quarto', su: 'corda', perno: [100, 44], disegno: (r) => sagoma([[92, 40], [108, 38], [114, 62], [122, 92], [146, 122], [160, 164], [158, 206], [146, 238], [150, 268, S], [128, 262], [106, 274, S], [86, 262], [62, 268, S], [60, 232], [48, 196], [50, 152], [66, 116], [82, 88], [88, 60]], r, 2)
      + `<path ${CARTA} d="${curva(irregolare([[96, 70], [110, 92], [134, 126], [146, 166], [142, 206], [130, 236], [110, 250], [94, 226], [86, 180], [88, 130]], r, 1.6))}"/>`
      + `<path ${TINTA} d="${curva(irregolare([[100, 96], [118, 120], [128, 150], [118, 168], [102, 150], [96, 122]], r, 1.6))}"/>`
      + segni([0, 1, 2, 3, 4].map((i) => taglio(94 + i * 2, 176 + i * 14, 140 - i * 3, 170 + i * 15, 2.4, 6)).join('') + tratteggio(100, 100, 122, 156, 5, 10, 5, 1, r), INK)
      + segni(tratteggio(60, 130, 58, 240, 10, 18, 5, 1.6, r) + tratteggio(88, 62, 80, 100, 3, 10, 4, 1.2, r)) },
  ],
  pose: {
    fermo: { bacino: 0, corda: 0, quarto: 0, x: 0, y: 0 }, carica: { bacino: 0, corda: 17, quarto: 12, x: 0, y: 0 }, colpo: { bacino: 0, corda: -26, quarto: -16, x: 0, y: 0 }, parata: { bacino: 0, corda: 4, quarto: -4, x: 0, y: 0 },
    ferito: { bacino: 0, corda: 12, quarto: -24, x: 0, y: 0 }, stanco: { bacino: 0, corda: 2, quarto: 3, x: 0, y: 0 }, terra: { bacino: 0, corda: 0, quarto: 76, x: -20, y: 205 },
  },
};
AVVERSARI.quarto = [QUARTO, 812, 100, 1.2];

// Halden che si guarda la mano sinistra: al posto del coltello c'è l'anello
const CON_ANELLO = { ...HALDEN, pose: { guarda: { ...HALDEN.pose.fermo, bracciaB: -66, manoB: 20, bracciaA: 14, manoA: 4, testa: 4 } }, pezzi: HALDEN.pezzi.map((p) => (p.id === 'manoB' ? { ...p, ferro: (r) => `<path ${CARTA} d="${curva(irregolare([[114, 163, S], [134, 169], [143, 175], [140, 182], [114, 180, S]], r, 0.5))}"/>` + segni(taglio(137, 172, 136, 182, 1) + taglio(118, 166, 119, 178, 0.8), INK) + `<path ${TINTA} stroke="var(--ink)" stroke-width="1.4" d="${curva([[125, 164, S], [131, 166, S], [131, 183, S], [125, 182, S]])}"/>` } : p)) };
const fuochiSera = (r, cosa) => LIBRO.sezioni.p1.cerca.punti.map(([x, su], i) => { const y = su + 28; return segni(taglio(x - 40, y + 2, x + 34, y - 26, 5) + taglio(x - 34, y - 26, x + 40, y + 2, 5) + taglio(x - 4, y + 6, x + 4, y - 40, 5) + taglio(x - 44, y + 8, x + 44, y + 9, 2.4)) + `<g ${cosa(i)}>${luce(x, y - 26, 46, r, 2, 0.8)}${falo(x, y, 0.95, r)}</g>`; }).join('');
const paeseSera = (r, cosa) => strato(0, fondo() + luce(500, 400, 190, r, 7, 0.5)) + strato(0.2, pieno(ramo(500, 430, -Math.PI / 2, 88, 22, r, 6, [], 0.6).join('')) + segni([...Array(22)].map(() => { const y = 348 + r() * 74, d = r() > 0.5 ? 1 : -1; return chiodo(500 + d * r() * 14, y, d > 0 ? -0.3 : Math.PI + 0.3, 7, r); }).join('')))
  + strato(0.35, casa(330, 452, 0.9, r) + casa(420, 440, 0.7, r) + casa(600, 444, 0.8, r) + casa(700, 456, 0.95, r) + suolo(446, r) + segni(tratteggio(120, 480, 820, 478, 10, 90, 2, 1.6, r))) + strato(0.5, fuochiSera(r, cosa)) + strato(0.95, pieno(canne(-60, 1060, 660, 60, r, 90)));
const inGrande = (k, x, y, g, i) => `<g class="sparisce" data-trova="${i}"><g transform="translate(${x} ${y}) scale(${g})"><path ${INK} fill-rule="evenodd" d="${ICONE[k]()[0]}"/><path ${TINTA} d="${ICONE[k]()[1]}"/></g></g>`;

Object.assign(SCENE, {
  sera: (r) => paeseSera(r, (i) => `class="compare" data-trova="${i}"`),
  notti: (r) => paeseSera(r, (i) => `class="spegne" style="--i:${i}"`),
  tu: (r) => strato(0, fondo() + luce(520, 320, 300, r, 6)) + strato(0.2, bottegaTravi(r)) + strato(0.5, figura(CON_ANELLO, 'guarda', 290, 20, 2)) + strato(1, pieno(curva([[-80, 660, S], [-80, 560], [60, 548], [180, 580], [200, 660, S]]))),
  bottega: (r) => strato(0, bottegaMuri(r)) + strato(0.2, bottegaTravi(r)) + strato(0.35, lanterna(500, 120, r)) + strato(0.5, pavimento(r)),
  appeso: (r) => SCENE.bottega(r) + strato(0.6, figura(HALDEN, 'fermo', 95, 148, 1.2) + figura(QUARTO, 'fermo', 812, 100, 1.2, true)),
  sacco: (r) => strato(0, fondo(CARTA) + segni([0, 1, 2, 3, 4].map((i) => taglio(-60, 90 + i * 120, 1060, 84 + i * 122, 2.6)).join('') + tratteggio(0, 30, 0, 610, 30, 980, 6, 1.5, r), INK)) + strato(0.2, pieno(macchia(300, 470, 60, r, 8) + macchia(740, 130, 36, r, 6), TINTA)) + strato(0.45, inGrande('gancio', 140, 215, 3.5, 0) + inGrande('coltello', 345, 250, 3.2, 1) + inGrande('razione', 520, 235, 3.7, 2) + inGrande('unguento', 720, 240, 3.2, 3)),
});
