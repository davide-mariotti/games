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

// Un rospetto qualsiasi, seduto, piedi in (x, y)
const rospetto = (x, y, k, r, gira) => `<g transform="translate(${x} ${y}) scale(${gira ? -k : k} ${k})">` + sagoma([[-20, 0, S], [-24, -9], [-14, -20], [0, -25], [8, -32], [17, -29], [27, -19], [23, -11], [15, -8], [22, 0, S], [7, 0, S], [4, -5], [-5, -4], [-2, 0, S]], r, 0.8) + segni(tondo(13, -26, 3.2, 2.6, 6) + taglio(14, -14, 25, -17, 1.1, 2) + taglio(-14, -12, -6, -17, 1.3) + taglio(-7, -19, 0, -21, 1.1)) + '</g>';

// Quello che sta seduto sull'argine, grande come un carro di fieno
const bitorzoli = (lista) => segni(lista.map(([x, y, q]) => tondo(x, y, q, q * 0.8, 7) + taglio(x - q * 1.5, y + q * 1.5, x + q * 1.5, y + q * 1.5, 1.1, -2)).join(''));
const ROSPO = {
  terra: 300, centro: 150, seme: 91,
  pezzi: [
    { id: 'zampaB', su: 'bacino', perno: [256, 220], disegno: (r) => sagoma([[240, 206], [276, 204], [284, 240], [278, 268], [304, 288], [326, 298, S], [246, 300, S], [248, 260]], r, 1.2) },
    { id: 'corpo', su: 'bacino', perno: [150, 280], disegno: (r) => sagoma([[34, 296, S], [10, 262], [8, 212], [34, 158], [78, 116], [128, 96], [180, 92], [226, 106], [262, 140], [280, 190], [272, 244], [244, 284], [210, 299, S]], r, 2.2)
      + segni(tratteggio(34, 190, 84, 132, 8, 12, 14, 1.8, r) + tratteggio(110, 116, 196, 108, 8, 5, 16, 1.6, r) + tratteggio(180, 250, 232, 262, 7, -8, 26, 1.8, r) + tratteggio(150, 180, 214, 190, 6, 8, 14, 1.3, r)) + bitorzoli([[64, 168, 6], [98, 142, 7.5], [140, 130, 5], [122, 170, 5], [176, 144, 6.5], [84, 206, 5], [156, 206, 4]])
      + `<path ${TINTA} d="${curva(irregolare([[30, 168], [54, 138], [86, 118], [112, 104], [100, 122], [74, 140], [56, 162], [42, 188]], r, 3))}"/>` + rospetto(120, 99, 0.82, r) + rospetto(70, 126, 0.66, r) },
    { id: 'zampaP', su: 'bacino', perno: [76, 246], disegno: (r) => sagoma([[26, 250], [38, 212], [76, 194], [118, 204], [140, 236], [130, 264], [106, 280], [140, 288], [172, 299, S], [38, 300, S], [22, 280]], r, 1.6) + segni(tratteggio(44, 226, 104, 214, 8, 8, 20, 1.6, r) + taglio(58, 284, 110, 276, 2, 6) + taglio(134, 293, 138, 300, 1.2) + taglio(150, 296, 153, 300, 1)) + bitorzoli([[72, 232, 5], [102, 240, 4]]) },
    { id: 'zampaA', su: 'bacino', perno: [226, 216], disegno: (r) => sagoma([[200, 204], [240, 196], [258, 222], [250, 258], [268, 278], [296, 290], [308, 299, S], [206, 300, S], [214, 264], [202, 236]], r, 1.2) + segni(tratteggio(212, 214, 222, 264, 7, 14, 5, 1.6, r) + taglio(262, 288, 268, 299, 1.3) + taglio(280, 291, 286, 299, 1.2)) + bitorzoli([[232, 226, 4]]) },
    { id: 'mandibola', su: 'bacino', perno: [216, 166], disegno: (r) => sagoma([[196, 150], [250, 164], [300, 164], [342, 150, S], [340, 176], [312, 200], [264, 214], [218, 206]], r, 1.2) + `<path ${CARTA} d="${curva(irregolare([[238, 182], [286, 186], [326, 172], [308, 194], [266, 206], [236, 198]], r, 1))}"/>` + segni(taglio(246, 190, 318, 182, 1.3, -5) + taglio(252, 199, 304, 193, 1.2, -4), INK) + `<path ${TINTA} d="${curva(irregolare([[252, 166], [296, 162], [326, 158], [300, 172], [262, 174]], r, 0.8))}"/>` },
    { id: 'testa', su: 'bacino', perno: [212, 160], disegno: (r) => sagoma([[188, 140], [196, 106], [216, 88], [224, 70], [244, 62], [262, 72], [268, 92], [298, 108], [328, 130], [346, 150, S], [338, 160], [296, 170], [244, 170], [204, 166]], r, 1) + segni(tratteggio(204, 112, 222, 146, 6, 14, 2, 1.5, r) + taglio(312, 126, 320, 130, 1.8) + taglio(236, 160, 336, 152, 1.5, 5) + tratteggio(276, 118, 300, 136, 4, 12, 4, 1.2, r)) + bitorzoli([[214, 124, 4], [270, 124, 3.4]])
      + `<path ${CARTA} d="${tondo(245, 83, 15, 12.5)}"/><path ${TINTA} d="${tondo(246, 83, 12, 10)}"/>` + segni(curva([[236, 83], [246, 79.5], [256, 83], [246, 86.5]]) + taglio(229, 76, 262, 76, 3.4, -5), INK) },
  ],
  pose: {
    fermo: { bacino: 0, corpo: 0, testa: 0, mandibola: 0, zampaA: 0, zampaB: 0, zampaP: 0, x: 0, y: 0 },
    carica: { bacino: -3, corpo: 2, testa: -8, mandibola: 8, zampaA: -46, zampaB: -8, zampaP: -4, x: -24, y: 0 },
    colpo: { bacino: 5, corpo: -2, testa: 4, mandibola: 20, zampaA: -66, zampaB: -24, zampaP: 8, x: 96, y: -6 },
    parata: { bacino: 2, corpo: 0, testa: 13, mandibola: 9, zampaA: -30, zampaB: 4, zampaP: 0, x: -14, y: 4 },
    ferito: { bacino: -6, corpo: 0, testa: -14, mandibola: 16, zampaA: 12, zampaB: 10, zampaP: -6, x: -36, y: 2 },
    stanco: { bacino: 1, corpo: 1, testa: 15, mandibola: 16, zampaA: 4, zampaB: 2, zampaP: 0, x: -4, y: 5 },
    terra: { bacino: -3, corpo: 3, testa: 30, mandibola: 26, zampaA: -24, zampaB: -30, zampaP: 6, x: -10, y: 16 },
  },
};

// Chi sta al timone: spalle di fasciame, barba d'alghe, il remo in mano
const EBBE = {
  terra: 300, centro: 130, seme: 103,
  pezzi: [
    { id: 'bracciaB', su: 'busto', perno: [86, 116], disegno: (r) => sagoma([[70, 102], [98, 100], [108, 138], [106, 170], [86, 172], [74, 142]], r, 1.2) },
    { id: 'manoB', su: 'bracciaB', perno: [96, 166], disegno: (r) => sagoma([[84, 158], [108, 156], [124, 186], [140, 204], [134, 222], [114, 224], [100, 206]], r, 1.2) },
    { id: 'gambaB', su: 'bacino', perno: [106, 212], disegno: (r) => sagoma([[90, 200], [128, 200], [126, 246], [120, 276], [132, 290], [146, 299, S], [84, 300, S], [86, 270]], r, 1.2) },
    { id: 'gambaA', su: 'bacino', perno: [152, 212], disegno: (r) => sagoma([[130, 200], [176, 200], [176, 248], [168, 274], [184, 288], [206, 296], [208, 300, S], [134, 300, S], [136, 276], [130, 246]], r, 1.2) + segni(tratteggio(140, 214, 140, 270, 7, 22, 3, 1.5, r) + taglio(140, 282, 172, 280, 1.4)) + `<path ${CARTA} d="${tondo(150, 262, 6, 4.4, 6)}${tondo(160, 272, 5, 3.8, 6)}"/>` },
    { id: 'busto', su: 'bacino', perno: [132, 214], disegno: (r) => sagoma([[88, 88], [64, 102], [52, 134], [58, 176], [74, 222, S], [94, 214, S], [110, 226, S], [132, 216, S], [152, 226, S], [184, 218, S], [200, 176], [206, 134], [194, 104], [170, 88]], r, 1.8)
      // il fasciame, con i chiodi, e una tavola che manca
      + segni([112, 132, 152, 172, 192].map((y, i) => taglio(60 + i * 2, y, 200 - i, y - 3, 1.7, 8)).join('') + tratteggio(66, 120, 74, 200, 7, 10, 2, 1.3, r) + [[84, 122], [128, 126], [176, 120], [90, 162], [134, 166], [180, 160], [98, 202], [160, 202]].map(([x, y]) => tondo(x, y, 2, 2, 5)).join(''))
      + `<path ${CARTA} d="${curva(irregolare([[146, 134, S], [196, 130, S], [192, 149, S], [150, 152, S]], r, 1.6))}"/>` + pieno(curva(irregolare([[152, 138, S], [188, 135, S], [185, 146, S], [155, 148, S]], r, 1)))
      + `<path ${TINTA} d="${[[70, 176, 34], [104, 214, 30], [178, 206, 36]].map(([x, y, l]) => curva(irregolare([[x - 5, y, S], [x + 6, y, S], [x + 3, y + l * 0.6], [x, y + l, S]], r, 1))).join('')}"/>` + segni(taglio(64, 198, 196, 196, 5, 5), INK) + segni(tratteggio(72, 200, 186, 200, 12, 5, 5, 1.3, r)) },
    { id: 'testa', su: 'busto', perno: [134, 94], disegno: (r) => `<g transform="translate(132 100) scale(.9)">${testaDi(r, { capelli: 'cappello', barba: 2, rughe: 1 })}</g>` + `<path ${TINTA} d="${[[138, 92, 60], [147, 96, 74], [156, 90, 56], [128, 96, 40]].map(([x, y, l], i) => curva(irregolare([[x - 4, y, S], [x + 4, y, S], [x + 5 - i, y + l * 0.5], [x + 1, y + l, S], [x - 3, y + l * 0.5]], r, 1.4))).join('')}"/>` },
    { id: 'bracciaA', su: 'busto', perno: [172, 116], disegno: (r) => sagoma([[154, 100], [188, 100], [200, 134], [198, 168], [174, 174], [160, 142]], r, 1.2) + segni(tratteggio(164, 114, 178, 162, 7, 14, 4, 1.5, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [186, 168], disegno: (r) => sagoma([[172, 160], [200, 158], [228, 170], [246, 176], [244, 194], [226, 198], [186, 188]], r, 1) + segni(taglio(230, 178, 231, 194, 1.3) + taglio(238, 179, 239, 193, 1.2)),
      ferro: (r) => `<path ${INK} ${BORDO} d="${curva(irregolare([[230, 4, S], [239, 4, S], [241, 214, S], [252, 232], [256, 276], [246, 300], [232, 302], [222, 278], [222, 234], [231, 214, S]], r, 1))}"/>` + segni(taglio(235, 12, 236, 160, 1.2) + taglio(236, 220, 238, 290, 1.4) + tratteggio(228, 236, 228, 286, 5, 7, 2, 1.2, r)) + `<path ${CARTA} stroke="var(--ink)" stroke-width="2" d="${tondo(230, 120, 6, 4.4, 6)}${tondo(241, 132, 5.4, 4, 6)}${tondo(231, 142, 5, 4, 6)}"/>` },
  ],
  pose: {
    fermo: { bacino: 0, busto: 2, testa: 2, bracciaA: -6, manoA: -2, bracciaB: 6, manoB: -8, gambaA: -2, gambaB: 3, x: 0, y: 0 },
    carica: { bacino: -5, busto: -12, testa: 6, bracciaA: -104, manoA: 34, bracciaB: -40, manoB: -50, gambaA: -10, gambaB: 10, x: -22, y: 0 },
    colpo: { bacino: 7, busto: 18, testa: -10, bracciaA: -42, manoA: 84, bracciaB: -30, manoB: -20, gambaA: -22, gambaB: 20, x: 80, y: 4 },
    parata: { bacino: -3, busto: -6, testa: 4, bracciaA: -40, manoA: 18, bracciaB: -50, manoB: -60, gambaA: -8, gambaB: 8, x: -12, y: 1 },
    ferito: { bacino: -8, busto: -20, testa: -18, bracciaA: 20, manoA: -14, bracciaB: 34, manoB: 10, gambaA: -12, gambaB: 4, x: -38, y: 3 },
    stanco: { bacino: 2, busto: 16, testa: 18, bracciaA: -10, manoA: -8, bracciaB: -6, manoB: 6, gambaA: -8, gambaB: 8, x: -4, y: 3 },
    seduto: { bacino: -2, busto: 12, testa: 24, bracciaA: -12, manoA: -30, bracciaB: -22, manoB: -30, gambaA: -72, gambaB: -66, x: 0, y: 70 },
    terra: { bacino: -82, busto: -6, testa: -12, bracciaA: -30, manoA: -20, bracciaB: 30, manoB: 10, gambaA: 8, gambaB: -8, x: -56, y: 54 },
  },
};

// L'uomo nelle radici: lui resta seduto, si muove tutto il resto
const radica = (lista, r, f = INK) => `<path ${f} ${BORDO} d="${lista.map((a) => taglio(...a)).join('')}"/>` + segni(lista.filter((a) => a[4] > 5).map(([a, b, c, d, w, q = 0]) => taglio(a + (c - a) * 0.2, b + (d - b) * 0.2 + w * 0.2, a + (c - a) * 0.7, b + (d - b) * 0.7, w * 0.14, q * 0.7)).join(''));
const HOLM = {
  terra: 300, centro: 130, seme: 131,
  pezzi: [
    { id: 'bracciaB', su: 'busto', perno: [84, 122], disegno: (r) => sagoma([[96, 104], [66, 108], [44, 134], [34, 170], [52, 180], [68, 152], [96, 140]], r, 1.6) },
    { id: 'manoB', su: 'bracciaB', perno: [42, 172], disegno: (r) => radica([[44, 168, -20, 196, 9, 10], [44, 170, -8, 224, 9, 8], [44, 172, 14, 246, 9, 6], [46, 172, 44, 250, 8, -8], [40, 166, -24, 164, 8, -10]], r) },
    { id: 'radici', su: 'bacino', perno: [130, 280], disegno: (r) => sagoma([[-30, 300, S], [10, 262], [50, 214], [90, 196], [170, 196], [214, 216], [250, 260], [300, 300, S]], r, 4) + radica([[60, 230, -60, 298, 16, 14], [80, 220, -20, 150, 13, -22], [200, 220, 300, 280, 16, -12], [190, 214, 268, 130, 13, 20], [110, 240, 40, 300, 14, 10], [160, 240, 236, 302, 14, -10]], r) + segni(tratteggio(30, 270, 230, 262, 12, 6, 24, 1.6, r)) },
    { id: 'busto', su: 'bacino', perno: [132, 222], disegno: (r) => sagoma([[92, 92], [66, 108], [58, 142], [64, 184], [80, 232, S], [190, 232, S], [206, 182], [208, 140], [196, 108], [170, 92]], r, 2)
      + segni(tratteggio(74, 128, 84, 216, 9, 16, 5, 1.6, r) + tratteggio(196, 130, 190, 216, 8, -14, 6, 1.5, r) + taglio(134, 132, 138, 226, 1.8, 4) + [150, 172, 194].map((y) => tondo(142, y, 2.6)).join(''))
      // le radici che entrano dal colletto, e le sciarpe
      + radica([[96, 104, 20, 60, 8, -14], [176, 104, 246, 56, 8, 14], [84, 190, 10, 130, 7, -12]], r)
      + `<path ${CARTA} stroke="var(--ink)" stroke-width="2.4" d="${curva(irregolare([[92, 84, S], [176, 82, S], [186, 98], [172, 106], [136, 112], [96, 106], [84, 96]], r, 1.4))}${curva(irregolare([[90, 106], [136, 116], [180, 104], [188, 120], [140, 134], [86, 122]], r, 1.4))}${curva(irregolare([[160, 124, S], [184, 118, S], [194, 206, S], [168, 208, S]], r, 1.4))}"/>` + segni(tratteggio(98, 90, 172, 90, 9, 3, 12, 1.4, r) + tratteggio(94, 112, 178, 112, 10, 2, 12, 1.4, r) + tratteggio(168, 136, 184, 132, 3, 3, 64, 1.5, r) + [0, 1, 2, 3].map((i) => taglio(169 + i * 7, 206, 168 + i * 8, 218, 2)).join(''), INK) },
    { id: 'testa', su: 'busto', perno: [134, 92], disegno: (r) => radica([[112, 34, 70, -34, 8, -14], [126, 26, 112, -46, 8, 8], [140, 26, 168, -36, 7, -10], [104, 46, 40, 14, 7, -10]], r) + `<g transform="translate(130 96) scale(.94)">${testaDi(r, { capelli: 'calvo', barba: 2, rughe: 1, occhi: 'bassi' })}</g>` + segni(taglio(118, 60, 108, 96, 1.6, 6) + taglio(146, 108, 150, 130, 1.4, 4)) },
    { id: 'coperta', su: 'bacino', perno: [130, 280], disegno: (r) => `<path ${CARTA} stroke="var(--ink)" stroke-width="3" d="${curva(irregolare([[76, 222, S], [140, 214], [206, 222, S], [240, 262], [232, 296, S], [140, 300], [52, 296, S], [58, 254]], r, 2))}"/>` + segni(tratteggio(80, 236, 220, 238, 9, -6, 50, 1.6, r) + taglio(62, 256, 234, 258, 2.4, 6) + taglio(58, 280, 236, 282, 2.4, 6), INK) },
    { id: 'bracciaA', su: 'busto', perno: [178, 124], disegno: (r) => sagoma([[158, 106], [192, 104], [212, 138], [222, 172], [204, 186], [182, 164], [166, 142]], r, 1.6) + segni(tratteggio(170, 118, 204, 170, 7, 15, 3, 1.6, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [212, 176], disegno: (r) => radica([[208, 174, 276, 150, 9, -8], [210, 176, 288, 172, 10, -8], [212, 178, 290, 196, 10, -6], [212, 180, 282, 222, 10, -4], [210, 180, 266, 244, 9, 4], [206, 180, 240, 250, 9, 8], [204, 170, 244, 128, 8, 8]], r) + sagoma([[200, 164], [222, 162], [236, 180], [226, 198], [204, 192]], r, 1.2) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 3, testa: 6, bracciaA: 14, manoA: 10, bracciaB: 4, manoB: -4, radici: 0, coperta: 0, x: 0, y: 0 },
    carica: { bacino: -2, busto: -12, testa: 4, bracciaA: -128, manoA: -24, bracciaB: 40, manoB: 20, radici: -3, coperta: 2, x: -12, y: 0 },
    colpo: { bacino: 3, busto: 22, testa: -8, bracciaA: -40, manoA: 26, bracciaB: -30, manoB: 10, radici: 4, coperta: -2, x: 70, y: 2 },
    parata: { bacino: -2, busto: -4, testa: 10, bracciaA: -76, manoA: -50, bracciaB: 10, manoB: 0, radici: -2, coperta: 1, x: -10, y: 0 },
    ferito: { bacino: -4, busto: -18, testa: -16, bracciaA: 40, manoA: 20, bracciaB: 30, manoB: 14, radici: -5, coperta: 2, x: -26, y: 2 },
    stanco: { bacino: 0, busto: 14, testa: 22, bracciaA: 8, manoA: 18, bracciaB: -8, manoB: 0, radici: 1, coperta: 0, x: 0, y: 2 },
    terra: { bacino: 2, busto: 30, testa: 34, bracciaA: 10, manoA: 34, bracciaB: -16, manoB: 10, radici: 4, coperta: -2, x: 6, y: 14 },
  },
};
