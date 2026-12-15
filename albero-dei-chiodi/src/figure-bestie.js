// Le altre bestie snodate. Stesso schema di figure.js: pezzi con un perno, pose fatte di angoli, piedi a y = 300.

// Cani che in acqua ci stanno da un pezzo
const cane = (collare, seme) => ({
  terra: 300, centro: 150, seme,
  pezzi: [
    { id: 'coda', su: 'bacino', perno: [80, 186], disegno: (r) => sagoma([[90, 176], [64, 182], [40, 204], [22, 236, S], [36, 230], [30, 252, S], [50, 226], [70, 206], [92, 198]], r, 1.4) },
    { id: 'zampaPB', su: 'bacino', perno: [104, 214], disegno: (r) => sagoma([[90, 204], [116, 206], [112, 236], [100, 254], [108, 282], [122, 298, S], [94, 300, S], [92, 274], [84, 250]], r, 1) },
    { id: 'zampaAB', su: 'bacino', perno: [196, 214], disegno: (r) => sagoma([[184, 204], [208, 206], [210, 240], [204, 270], [212, 290], [226, 299, S], [196, 300, S], [192, 268]], r, 1) },
    { id: 'corpo', su: 'bacino', perno: [150, 225], disegno: (r) => sagoma([[70, 194], [82, 170], [112, 160, S], [116, 168, S], [150, 160, S], [154, 169, S], [190, 152, S], [196, 161, S], [220, 160], [232, 188], [218, 222], [182, 230], [142, 214], [106, 222], [80, 220]], r, 1.8)
      + segni([0, 1, 2, 3, 4].map((k) => taglio(146 + k * 14, 180 - k, 140 + k * 15, 216 + k * 2, 2.2, 7)).join('') + tratteggio(86, 182, 120, 176, 5, 5, 20, 1.2, r)) + `<path ${TINTA} d="${[96, 128, 164].map((x, i) => curva(irregolare([[x, 214, S], [x + 10, 214, S], [x + 7, 244 + i * 8], [x + 3, 262 + i * 7, S]], r, 1))).join('')}"/>` },
    { id: 'zampaP', su: 'bacino', perno: [90, 206], disegno: (r) => sagoma([[70, 190], [104, 188], [114, 220], [98, 244], [92, 260], [104, 284], [120, 297, S], [114, 300, S], [82, 300, S], [84, 278], [74, 254], [80, 230]], r, 1.2) + segni(tratteggio(84, 204, 88, 246, 5, 12, 4, 1.2, r) + taglio(96, 294, 100, 300, 1) + taglio(106, 294, 110, 300, 1)) },
    { id: 'zampaA', su: 'bacino', perno: [212, 204], disegno: (r) => sagoma([[196, 184], [228, 186], [228, 222], [218, 250], [220, 278], [240, 296, S], [234, 300, S], [204, 300, S], [206, 262], [200, 226]], r, 1.2) + segni(tratteggio(206, 200, 208, 250, 5, 12, 4, 1.2, r) + taglio(218, 294, 222, 300, 1) + taglio(228, 294, 231, 300, 1)) },
    { id: 'collo', su: 'bacino', perno: [212, 182], disegno: (r) => sagoma([[194, 162], [214, 144, S], [218, 150, S], [238, 124], [264, 128], [264, 152], [246, 178], [228, 206], [204, 202]], r, 1.2) + segni(tratteggio(214, 172, 244, 142, 5, 10, 8, 1.2, r)) + (collare ? `<path ${CARTA} d="${curva(irregolare([[220, 146, S], [228, 140, S], [252, 168, S], [245, 176, S]], r, 0.8))}"/><path ${TINTA} d="${tondo(248, 182, 6)}"/>` : '') },
    { id: 'mandibola', su: 'collo', perno: [264, 146], disegno: (r) => sagoma([[254, 140], [270, 148], [296, 153], [316, 150, S], [309, 161], [276, 163], [256, 155]], r, 0.7) + segni([276, 286, 296, 305].map((x, k) => `M${x} 154L${x + 3} ${142 + (k % 2) * 3}L${x + 7} 154Z`).join('')) + `<path ${TINTA} d="${curva(irregolare([[292, 158, S], [300, 158, S], [301, 184], [297, 204, S]], r, 0.8))}"/>` },
    { id: 'muso', su: 'collo', perno: [258, 136], disegno: (r) => sagoma([[242, 130], [236, 112], [216, 104, S], [232, 94], [254, 96], [274, 104], [294, 116], [320, 124], [330, 132, S], [320, 141], [290, 142], [264, 147], [246, 144]], r, 0.8) + segni([282, 293, 304, 314].map((x, k) => `M${x} 140L${x + 3} ${152 - (k % 2) * 4}L${x + 7} 139Z`).join('') + taglio(290, 124, 318, 131, 1, 1) + tratteggio(244, 112, 258, 136, 4, 8, 3, 0.9, r))
      + `<path ${CARTA} d="${curva([[262, 118], [271, 112], [282, 119], [271, 124]])}"/><circle ${TINTA} cx="272" cy="118" r="3.4"/>` },
  ],
  pose: {
    fermo: { bacino: 0, coda: 4, corpo: 0, collo: 18, muso: 4, mandibola: 6, zampaP: 0, zampaPB: 4, zampaA: 0, zampaAB: -4, x: 0, y: 0 },
    carica: { bacino: 6, coda: -22, corpo: 0, collo: 24, muso: -14, mandibola: 14, zampaP: 14, zampaPB: 10, zampaA: 20, zampaAB: 14, x: -30, y: 10 },
    colpo: { bacino: -14, coda: 26, corpo: 0, collo: -6, muso: -18, mandibola: 30, zampaP: 30, zampaPB: 38, zampaA: -54, zampaAB: -40, x: 96, y: -22 },
    parata: { bacino: 4, coda: -30, corpo: 0, collo: 34, muso: 10, mandibola: 2, zampaP: 6, zampaPB: 8, zampaA: 16, zampaAB: 8, x: -22, y: 6 },
    ferito: { bacino: -8, coda: -36, corpo: 0, collo: -30, muso: -22, mandibola: 30, zampaP: -16, zampaPB: -10, zampaA: 26, zampaAB: 30, x: -40, y: 2 },
    stanco: { bacino: 4, coda: -18, corpo: 0, collo: 46, muso: 12, mandibola: 16, zampaP: 4, zampaPB: 6, zampaA: 10, zampaAB: 6, x: -6, y: 6 },
    seduto: { bacino: -24, coda: 40, corpo: 0, collo: 22, muso: 20, mandibola: 10, zampaP: 2, zampaPB: 6, zampaA: 22, zampaAB: 24, x: -6, y: 22 },
    terra: { bacino: 0, coda: 20, corpo: 0, collo: 70, muso: 10, mandibola: 22, zampaP: 66, zampaPB: 74, zampaA: -70, zampaAB: -78, x: 0, y: 62 },
  },
});
const CANE = cane(true, 61), CAPO = cane(false, 67);

// Chi lava di notte. Le braccia sono troppo lunghe per qualunque manica
const LAVANDAIA = {
  terra: 300, centro: 146, seme: 83,
  pezzi: [
    { id: 'bracciaB', su: 'busto', perno: [160, 104], disegno: (r) => sagoma([[150, 96], [170, 96], [182, 130], [186, 168], [172, 172], [160, 140]], r, 1) },
    { id: 'manoB', su: 'bracciaB', perno: [178, 164], disegno: (r) => `<path ${CARTA} stroke="var(--ink)" stroke-width="2.6" d="${curva(irregolare([[170, 160], [186, 158], [192, 196], [196, 222], [208, 236], [206, 254], [196, 262, S], [194, 248], [188, 266, S], [184, 248], [176, 258, S], [176, 236], [182, 220], [176, 192]], r, 1))}"/>` + segni(tratteggio(178, 172, 184, 214, 5, 6, 3, 1.1, r), INK) },
    { id: 'gonna', su: 'bacino', perno: [146, 210], disegno: (r) => `<path ${CARTA} stroke="var(--ink)" stroke-width="2.4" d="${curva(irregolare([[96, 284], [110, 282], [130, 293], [134, 300, S], [88, 300, S]], r, 0.8))}${curva(irregolare([[170, 284], [190, 282], [212, 293], [218, 300, S], [164, 300, S]], r, 0.8))}"/>`
      + sagoma([[118, 176], [172, 174], [188, 214], [206, 262], [216, 286, S], [200, 280, S], [192, 292, S], [176, 282, S], [160, 294, S], [142, 283, S], [124, 294, S], [110, 282, S], [94, 290, S], [84, 282, S], [98, 240]], r, 2) + segni(tratteggio(104, 226, 98, 276, 7, 8, 22, 1.5, r) + tratteggio(120, 196, 116, 270, 6, 4, 26, 1.2, r))
      // il grembiule, con il segno ricamato sull'orlo
      + `<path ${CARTA} stroke="var(--ink)" stroke-width="1.8" d="${curva(irregolare([[148, 180, S], [178, 178, S], [198, 252, S], [146, 258, S]], r, 1.2))}"/>` + segni(tratteggio(156, 196, 158, 244, 6, 22, 2, 1.1, r), INK) + `<path ${TINTA} fill-rule="evenodd" transform="translate(172 234) scale(.62)" d="M0 -15C5 -6 9 -1 9 5A9 9 0 0 1 -9 5C-9 -1 -5 -6 0 -15ZM0 -8C-3 -2 -5 1 -5 5A5 5 0 0 0 5 5C5 1 3 -2 0 -8ZM-9 17H-2V20H-9ZM2 17H9V20H2Z"/>` },
    { id: 'busto', su: 'bacino', perno: [146, 188], disegno: (r) => sagoma([[114, 184], [110, 140], [118, 104], [140, 90], [166, 92], [182, 112], [184, 146], [176, 186]], r, 1.5) + segni(tratteggio(116, 120, 118, 174, 7, 10, 4, 1.3, r))
      + `<path ${CARTA} stroke="var(--ink)" stroke-width="1.8" d="${curva(irregolare([[152, 122, S], [178, 120, S], [182, 184, S], [148, 186, S]], r, 1.2))}"/>` + segni(taglio(112, 182, 184, 178, 2.8), INK) },
    { id: 'testa', su: 'busto', perno: [150, 96], disegno: (r) => sagoma([[130, 92], [126, 60], [138, 36], [158, 28], [176, 36], [184, 54], [190, 74, S], [184, 92], [170, 102], [150, 104]], r, 0.8)
      + `<path ${CARTA} d="${curva(irregolare([[168, 52, S], [180, 54], [181, 64], [190, 75, S], [182, 79], [183, 88], [176, 96], [164, 92], [160, 74]], r, 0.5))}"/>` + segni(taglio(172, 64, 181, 64, 1.8, 2) + taglio(174, 87, 183, 86, 1.4, -1) + taglio(183, 75, 187, 76, 0.9), INK)
      // i capelli, che arrivano quasi alla cintura e gocciolano
      + sagoma([[158, 26], [132, 30], [114, 56], [104, 100], [96, 150], [102, 178, S], [108, 162], [114, 186, S], [122, 160], [130, 176, S], [136, 130], [146, 100], [158, 74], [166, 96], [164, 128], [170, 142, S], [176, 120], [174, 84], [172, 58], [182, 48], [174, 32]], r, 1.2) + segni(tratteggio(120, 64, 108, 150, 9, 6, 18, 1.5, r) + tratteggio(140, 44, 126, 120, 6, 3, 22, 1.2, r) + taglio(168, 62, 169, 122, 1.2, 4)) },
    { id: 'bracciaA', su: 'busto', perno: [134, 108], disegno: (r) => sagoma([[122, 100], [146, 98], [156, 130], [160, 166], [144, 172], [132, 144]], r, 1) + segni(tratteggio(132, 112, 142, 158, 6, 10, 4, 1.2, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [152, 164], disegno: (r) => `<path ${CARTA} stroke="var(--ink)" stroke-width="2.6" d="${curva(irregolare([[143, 160], [161, 158], [168, 194], [172, 224], [186, 238], [186, 258], [176, 270, S], [173, 254], [167, 274, S], [162, 254], [155, 270, S], [152, 248], [145, 254, S], [150, 232], [158, 220], [150, 190]], r, 1))}"/>` + segni(tratteggio(152, 172, 160, 216, 6, 7, 3, 1.2, r) + taglio(164, 240, 163, 256, 1) + taglio(173, 240, 174, 254, 1), INK) },
  ],
  pose: {
    fermo: { bacino: 0, gonna: 0, busto: 4, testa: 6, bracciaA: -6, manoA: -8, bracciaB: -10, manoB: -6, x: 0, y: 0 },
    porge: { bacino: 0, gonna: 0, busto: 12, testa: 4, bracciaA: -58, manoA: -24, bracciaB: -20, manoB: -20, x: 0, y: 0 },
    lava: { bacino: 4, gonna: 0, busto: 44, testa: 14, bracciaA: -62, manoA: 4, bracciaB: -74, manoB: 2, x: 0, y: 0 },
    porta: { bacino: 0, gonna: 0, busto: 0, testa: 12, bracciaA: 4, manoA: -96, bracciaB: -2, manoB: -92, x: 0, y: 0 },
    carica: { bacino: -5, gonna: 0, busto: -16, testa: 10, bracciaA: -128, manoA: -40, bracciaB: -110, manoB: -50, x: -24, y: 0 },
    colpo: { bacino: 8, gonna: -6, busto: 26, testa: -18, bracciaA: -84, manoA: -2, bracciaB: -70, manoB: -8, x: 78, y: 4 },
    parata: { bacino: -4, gonna: 0, busto: -8, testa: 14, bracciaA: -70, manoA: -90, bracciaB: -56, manoB: -96, x: -14, y: 0 },
    ferito: { bacino: -8, gonna: 4, busto: -22, testa: -20, bracciaA: 24, manoA: -10, bracciaB: 30, manoB: -8, x: -40, y: 3 },
    stanco: { bacino: 2, gonna: 0, busto: 22, testa: 20, bracciaA: -16, manoA: 2, bracciaB: -20, manoB: 4, x: -4, y: 4 },
    terra: { bacino: -80, gonna: 0, busto: -10, testa: -12, bracciaA: -30, manoA: -20, bracciaB: 24, manoB: -10, x: -50, y: 62 },
  },
};
