// Le bestie del secondo libro. Stesso schema di figure.js: pezzi con un perno, pose fatte di angoli, piedi a y = 300.
const ROSSO = 'fill="var(--sangue)"';

// Un lupo è un cane a cui non ha mai detto niente nessuno: più magro davanti, più pelo, le orecchie dritte
const LUPO = (() => {
  const c = cane(false, 83), diverso = {
    coda: (r) => sagoma([[92, 174], [66, 176], [40, 190], [14, 216], [-4, 250, S], [14, 246], [10, 262, S], [34, 246], [60, 222], [82, 204], [96, 196]], r, 2) + segni(tratteggio(74, 184, 22, 230, 7, 4, 16, 1.5, r)),
    corpo: (r) => sagoma([[66, 196], [76, 168], [96, 158, S], [102, 165, S], [128, 154, S], [134, 162, S], [164, 150, S], [170, 158, S], [196, 140, S], [204, 148, S], [224, 150], [238, 184], [224, 226], [204, 232, S], [198, 224, S], [186, 232, S], [178, 220], [146, 204], [108, 212], [82, 222]], r, 2)
      + segni([0, 1, 2, 3, 4].map((k) => taglio(140 + k * 14, 172 - k, 134 + k * 15, 204 + k * 3, 1.8, 7)).join('') + tratteggio(84, 176, 216, 154, 16, 6, 14, 1.5, r) + tratteggio(206, 178, 226, 210, 5, 3, 18, 1.4, r)),
    mandibola: (r) => sagoma([[254, 140], [270, 148], [296, 153], [316, 150, S], [309, 161], [276, 163], [256, 155]], r, 0.7) + segni([276, 286, 296, 305].map((x, k) => `M${x} 154L${x + 3} ${142 + (k % 2) * 3}L${x + 7} 154Z`).join('')) + `<path ${ROSSO} d="${curva([[274, 156], [298, 155], [292, 160], [276, 160]])}"/>`,
    muso: (r) => sagoma([[242, 132], [232, 116], [224, 84, S], [244, 96], [250, 78, S], [262, 98], [276, 106], [296, 117], [320, 124], [330, 132, S], [320, 141], [290, 142], [264, 147], [246, 144]], r, 0.8) + segni([282, 293, 304, 314].map((x, k) => `M${x} 140L${x + 3} ${152 - (k % 2) * 4}L${x + 7} 139Z`).join('') + taglio(290, 124, 318, 131, 1, 1) + tratteggio(240, 112, 254, 140, 5, 8, 4, 1.2, r) + taglio(250, 88, 254, 98, 1.4))
      + `<path ${CARTA} d="${curva([[261, 117], [271, 110], [283, 119], [271, 123]])}"/><circle ${TINTA} cx="273" cy="117" r="3.6"/>`,
  };
  return { ...c, pezzi: c.pezzi.map((p) => (diverso[p.id] ? { ...p, disegno: diverso[p.id] } : p)) };
})();

const pallida = (pts, r, f = 1.2, w = 3) => `<path ${CARTA} stroke="var(--ink)" stroke-width="${w}" d="${curva(irregolare(pts, r, f))}"/>`;

// Quella della gola: braccia lunghe da arrampicarsi, e sotto il mento un sacco pieno di voci degli altri
const ECO = {
  terra: 300, centro: 130, seme: 97,
  pezzi: [
    { id: 'gambaB', su: 'bacino', perno: [112, 226], disegno: (r) => pallida([[100, 214], [124, 214], [134, 246], [116, 272], [122, 292], [136, 299, S], [98, 300, S], [102, 270], [112, 246]], r, 1) },
    { id: 'bracciaB', su: 'busto', perno: [150, 128], disegno: (r) => pallida([[140, 118], [162, 120], [192, 168], [206, 222], [218, 256], [204, 262], [188, 228], [166, 180]], r, 1) },
    { id: 'manoB', su: 'bracciaB', perno: [211, 256], disegno: (r) => pallida([[202, 252], [220, 250], [234, 264], [252, 274, S], [236, 274], [248, 290, S], [228, 280], [230, 298, S], [216, 280], [208, 294, S], [204, 270]], r, 0.8, 2.6) },
    { id: 'gambaA', su: 'bacino', perno: [136, 226], disegno: (r) => pallida([[120, 214], [152, 214], [164, 248], [144, 274], [150, 292], [166, 299, S], [122, 300, S], [126, 272], [136, 248]], r, 1) + segni(tratteggio(132, 222, 144, 246, 5, 10, 4, 1.4, r), INK) },
    { id: 'busto', su: 'bacino', perno: [130, 220], disegno: (r) => pallida([[110, 226], [100, 186], [106, 142], [126, 110], [152, 102], [172, 120], [168, 152], [154, 190], [154, 226]], r, 1.5) + segni([0, 1, 2, 3, 4].map((k) => taglio(126 + k * 2, 138 + k * 14, 162 - k * 3, 146 + k * 13, 2, -6)).join('') + tratteggio(108, 140, 106, 208, 8, 8, 4, 1.5, r), INK) },
    { id: 'gola', su: 'busto', perno: [172, 112], disegno: (r) => `<g class="respiro">${pallida([[160, 104], [182, 92], [208, 104], [216, 128], [200, 152], [174, 150], [160, 130]], r, 1.2)}${segni([[178, 116], [196, 112], [188, 130], [204, 126], [180, 138]].map(([x, y], k) => tondo(x, y, 5 - k * 0.5, 3.4)).join(''), INK)}</g>` },
    { id: 'mandibola', su: 'testa', perno: [174, 98], disegno: (r) => pallida([[166, 92], [204, 92], [210, 100], [192, 114], [170, 108]], r, 0.8, 2.4) + pieno(curva([[178, 92], [203, 93], [196, 101], [180, 101]])) },
    { id: 'testa', su: 'busto', perno: [162, 104], disegno: (r) => pallida([[150, 78], [122, 56, S], [126, 84], [146, 96]], r, 0.8, 2.4) + pallida([[146, 106], [140, 84], [150, 64], [172, 56], [194, 64], [204, 82], [204, 94], [174, 98]], r, 0.8, 2.6) + segni(taglio(128, 64, 144, 86, 1.4, -2) + taglio(178, 74, 194, 73, 1.6, -2) + tondo(188, 79, 3, 3) + tratteggio(150, 72, 148, 94, 4, 8, 2, 1.1, r) + taglio(198, 84, 203, 88, 1), INK) },
    { id: 'bracciaA', su: 'busto', perno: [138, 126], disegno: (r) => pallida([[124, 114], [150, 112], [180, 166], [196, 220], [208, 254], [192, 260], [174, 228], [148, 182]], r, 1) + segni(tratteggio(142, 132, 186, 226, 9, 10, 4, 1.3, r), INK) },
    { id: 'manoA', su: 'bracciaA', perno: [200, 255], disegno: (r) => pallida([[190, 250], [210, 248], [226, 264], [246, 278, S], [228, 276], [238, 296, S], [218, 282], [216, 302, S], [204, 282], [194, 296, S], [192, 270]], r, 0.8, 2.6) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 10, gola: 0, testa: 4, mandibola: 6, bracciaA: 6, manoA: 0, bracciaB: -10, manoB: 0, gambaA: 0, gambaB: 0, x: 0, y: 0 },
    carica: { bacino: 6, busto: -16, gola: 4, testa: -12, mandibola: 30, bracciaA: 64, manoA: 20, bracciaB: 50, manoB: 20, gambaA: -12, gambaB: 12, x: -26, y: 4 },
    colpo: { bacino: -8, busto: 30, gola: -6, testa: -18, mandibola: 34, bracciaA: -62, manoA: -30, bracciaB: -50, manoB: -24, gambaA: 24, gambaB: -24, x: 86, y: 0 },
    parata: { bacino: 4, busto: -8, gola: 0, testa: 10, mandibola: 0, bracciaA: -96, manoA: -50, bracciaB: -84, manoB: -60, gambaA: -8, gambaB: 8, x: -20, y: 4 },
    ferito: { bacino: -10, busto: -30, gola: 8, testa: -26, mandibola: 36, bracciaA: 40, manoA: 20, bracciaB: 60, manoB: 10, gambaA: -10, gambaB: 10, x: -44, y: 4 },
    stanco: { bacino: 4, busto: 30, gola: 0, testa: 20, mandibola: 14, bracciaA: -14, manoA: 10, bracciaB: -20, manoB: 10, gambaA: -6, gambaB: 10, x: -6, y: 6 },
    terra: { bacino: -82, busto: -10, gola: 0, testa: -20, mandibola: 30, bracciaA: 50, manoA: 20, bracciaB: 20, manoB: 0, gambaA: 10, gambaB: -14, x: -40, y: 56 },
  },
};

// Quello che tira le slitte vuote: le cinghie sulle spalle e la barba che arriva alle cinghie
const TIRATORE = {
  terra: 300, centro: 114, seme: 101,
  pezzi: [
    { id: 'gambaB', su: 'bacino', perno: [96, 224], disegno: (r) => sagoma([[74, 210], [114, 210], [112, 252], [106, 282], [122, 299, S], [72, 300, S], [78, 268]], r, 1.6) + segni(tratteggio(80, 226, 80, 284, 6, 12, 8, 1.4, r)) },
    { id: 'bracciaB', su: 'busto', perno: [146, 108], disegno: (r) => sagoma([[132, 96], [156, 96], [176, 138], [184, 178], [170, 188], [154, 176], [138, 138]], r, 1.6) },
    { id: 'manoB', su: 'bracciaB', perno: [177, 180], disegno: (r) => pallida([[166, 174], [188, 172], [200, 186], [212, 206], [204, 212], [194, 198], [198, 220, S], [188, 220], [184, 204], [182, 224, S], [172, 222], [168, 198]], r, 0.8, 2.6) },
    { id: 'gambaA', su: 'bacino', perno: [130, 224], disegno: (r) => sagoma([[104, 210], [152, 210], [154, 254], [148, 282], [168, 299, S], [108, 300, S], [112, 262]], r, 1.6) + segni(tratteggio(114, 226, 114, 284, 7, 14, 8, 1.5, r)) },
    { id: 'busto', su: 'bacino', perno: [112, 220], disegno: (r) => sagoma([[58, 236, S], [50, 204], [44, 162], [54, 116], [80, 82], [116, 68], [150, 76], [170, 102], [174, 150], [166, 196], [172, 240, S], [156, 228, S], [148, 244, S], [134, 230, S], [122, 246, S], [108, 230, S], [94, 244, S], [82, 230, S], [70, 244, S]], r, 2.2)
      + segni(tratteggio(54, 130, 60, 222, 10, 14, 12, 2, r) + tratteggio(76, 92, 150, 84, 8, 6, 16, 1.8, r) + tratteggio(80, 130, 92, 222, 8, 14, 12, 1.7, r)) + `<path ${CARTA} stroke="var(--ink)" stroke-width="2" d="${curva([[76, 84, S], [90, 78, S], [166, 196, S], [156, 206, S]])}${curva([[150, 76, S], [162, 84, S], [78, 214, S], [66, 204, S]])}"/>` },
    { id: 'testa', su: 'busto', perno: [146, 92], disegno: (r) => sagoma([[124, 98], [114, 72], [122, 44], [146, 30], [172, 32], [192, 46], [200, 60, S], [190, 64], [184, 92], [156, 106]], r, 1.6) + segni(tratteggio(120, 56, 180, 38, 9, 6, 14, 1.8, r)) + pallida([[160, 58, S], [194, 62, S], [200, 76], [192, 92], [168, 96], [156, 78]], r, 0.8, 2.2) + pieno(tondo(172, 72, 5.4, 6.6) + tondo(189, 73, 4.4, 6.2)) },
    { id: 'barba', su: 'testa', perno: [180, 88], disegno: (r) => pallida([[156, 84], [178, 80], [200, 84], [210, 108], [206, 146], [196, 196, S], [188, 168], [178, 208, S], [172, 162], [158, 190, S], [154, 130]], r, 1.6, 2.8) + segni(tratteggio(166, 96, 204, 98, 7, 2, 74, 1.5, r), INK) },
    { id: 'bracciaA', su: 'busto', perno: [118, 108], disegno: (r) => sagoma([[96, 94], [134, 94], [156, 144], [168, 186], [150, 198], [130, 186], [106, 144]], r, 1.8) + segni(tratteggio(108, 112, 138, 180, 8, 16, 6, 1.7, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [160, 190], disegno: (r) => pallida([[146, 184], [172, 180], [186, 194], [202, 216], [192, 222], [182, 208], [188, 232, S], [176, 234], [170, 216], [170, 238, S], [158, 236], [156, 214], [150, 228, S], [142, 222], [144, 200]], r, 0.8, 2.8) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 12, testa: 4, barba: -12, bracciaA: -12, manoA: 0, bracciaB: -16, manoB: 0, gambaA: -8, gambaB: 10, x: 0, y: 0 },
    tira: { bacino: 6, busto: 26, testa: -6, barba: -22, bracciaA: 36, manoA: 10, bracciaB: 26, manoB: 10, gambaA: -22, gambaB: 22, x: 0, y: 4 },
    conta: { bacino: 0, busto: 8, testa: 12, barba: -12, bracciaA: -88, manoA: -60, bracciaB: -78, manoB: -70, gambaA: -4, gambaB: 6, x: 0, y: 0 },
    carica: { bacino: -4, busto: -10, testa: 6, barba: 4, bracciaA: -140, manoA: -20, bracciaB: -120, manoB: -10, gambaA: -10, gambaB: 12, x: -24, y: 0 },
    colpo: { bacino: 8, busto: 30, testa: -10, barba: -24, bracciaA: -46, manoA: 20, bracciaB: -36, manoB: 10, gambaA: -24, gambaB: 22, x: 80, y: 4 },
    parata: { bacino: -4, busto: -2, testa: 14, barba: -6, bracciaA: -80, manoA: -50, bracciaB: -70, manoB: -40, gambaA: -8, gambaB: 10, x: -14, y: 2 },
    ferito: { bacino: -8, busto: -20, testa: -18, barba: 14, bracciaA: 24, manoA: 0, bracciaB: 34, manoB: 0, gambaA: -14, gambaB: 4, x: -34, y: 2 },
    stanco: { bacino: 2, busto: 30, testa: 16, barba: -24, bracciaA: -20, manoA: 6, bracciaB: -24, manoB: 6, gambaA: -8, gambaB: 10, x: -4, y: 4 },
    terra: { bacino: -84, busto: -6, testa: -10, barba: 10, bracciaA: -30, manoA: 0, bracciaB: 20, manoB: 0, gambaA: 8, gambaB: -8, x: -46, y: 58 },
  },
};
