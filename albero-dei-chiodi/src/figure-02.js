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
    siede: { bacino: 0, busto: 10, testa: 22, barba: -16, bracciaA: -26, manoA: -30, bracciaB: -30, manoB: -34, gambaA: -80, gambaB: -76, x: 0, y: 92 },
    stanco: { bacino: 2, busto: 30, testa: 16, barba: -24, bracciaA: -20, manoA: 6, bracciaB: -24, manoB: 6, gambaA: -8, gambaB: 10, x: -4, y: 4 },
    terra: { bacino: -84, busto: -6, testa: -10, barba: 10, bracciaA: -30, manoA: 0, bracciaB: 20, manoB: 0, gambaA: 8, gambaB: -8, x: -46, y: 58 },
  },
};

// Un'orsa svegliata a metà inverno: il cane con il triplo della spalla e le zampe da muratore
const ORSA = (() => {
  const c = cane(false, 107), unghie = (x, r) => segni([0, 1, 2, 3].map((k) => taglio(x + k * 9, 292, x + 4 + k * 10, 301, 2.2, 1)).join('')), diverso = {
    coda: (r) => sagoma([[70, 168], [56, 160], [46, 172], [56, 184], [72, 186]], r, 1),
    corpo: (r) => sagoma([[54, 222], [46, 178], [66, 140], [98, 118], [108, 124, S], [140, 110], [150, 117, S], [180, 92], [192, 99, S], [214, 94], [242, 124], [250, 178], [238, 222], [232, 244, S], [222, 232, S], [206, 254, S], [194, 238, S], [174, 258, S], [160, 240, S], [138, 258, S], [124, 240, S], [104, 254, S], [92, 238, S], [72, 246, S]], r, 2)
      + segni(tratteggio(66, 148, 232, 112, 17, 8, 20, 2, r) + tratteggio(60, 184, 236, 160, 17, 8, 22, 2, r) + tratteggio(78, 216, 226, 206, 12, 8, 18, 1.8, r)),
    zampaP: (r) => sagoma([[52, 178], [108, 176], [122, 220], [112, 258], [126, 284], [138, 299, S], [66, 300, S], [72, 262], [56, 222]], r, 1.6) + segni(tratteggio(70, 200, 84, 272, 8, 16, 8, 1.8, r)) + unghie(94, r),
    zampaPB: (r) => sagoma([[84, 194], [126, 196], [130, 234], [120, 264], [134, 288], [146, 299, S], [92, 300, S], [94, 262]], r, 1.4) + unghie(112, r),
    zampaA: (r) => sagoma([[186, 160], [242, 164], [248, 220], [236, 260], [248, 284], [264, 299, S], [192, 300, S], [196, 254], [184, 212]], r, 1.6) + segni(tratteggio(200, 184, 204, 270, 8, 18, 8, 1.8, r)) + unghie(220, r),
    zampaAB: (r) => sagoma([[184, 188], [222, 190], [226, 240], [218, 268], [230, 288], [242, 299, S], [190, 300, S], [192, 258]], r, 1.4) + unghie(206, r),
    collo: (r) => sagoma([[180, 150], [190, 104], [218, 92], [226, 99, S], [256, 100], [276, 128], [274, 160], [252, 196], [214, 216], [186, 200]], r, 1.6) + segni(tratteggio(200, 124, 258, 118, 8, 8, 24, 2, r) + tratteggio(206, 166, 246, 158, 5, 8, 20, 1.8, r)),
    mandibola: (r) => sagoma([[252, 146], [276, 152], [302, 154], [314, 150, S], [308, 165], [280, 172], [254, 164]], r, 0.8) + segni([278, 290, 301].map((x, k) => `M${x} 156L${x + 4} ${143 + (k % 2) * 4}L${x + 8} 156Z`).join('')) + `<path ${ROSSO} d="${curva([[272, 157], [300, 157], [292, 163], [274, 163]])}"/>`,
    muso: (r) => sagoma([[240, 142], [224, 118], [222, 98], [228, 84], [242, 82], [252, 94], [270, 96], [286, 110], [308, 114], [320, 124, S], [316, 140], [290, 147], [262, 150]], r, 0.9) + segni([280, 292, 304].map((x, k) => `M${x} 144L${x + 4} ${156 - (k % 2) * 4}L${x + 8} 143Z`).join('') + tratteggio(236, 108, 254, 138, 5, 8, 5, 1.5, r) + taglio(234, 92, 244, 94, 2.4, 3) + taglio(294, 124, 316, 122, 1.2, 1))
      + `<path ${CARTA} d="${curva([[260, 116], [268, 111], [277, 118], [268, 122]])}"/><circle ${ROSSO} cx="269" cy="117" r="3"/>` + pieno(''),
  };
  return { ...c, centro: 150, pezzi: c.pezzi.map((p) => (diverso[p.id] ? { ...p, disegno: diverso[p.id] } : p)), pose: { ...c.pose, carica: { ...c.pose.carica, bacino: -34, collo: 26, zampaA: 44, zampaAB: 56, zampaP: 34, zampaPB: 34, y: 6 }, colpo: { ...c.pose.colpo, bacino: -20, zampaA: -74, zampaAB: -30, x: 84, y: -10 }, terra: { ...c.pose.terra, collo: 56, y: 70 } } };
})();

const grigia = (pts, r, f = 1.4, w = 3.4) => `<path ${TINTA} stroke="var(--ink)" stroke-width="${w}" d="${curva(irregolare(pts, r, f))}"/>`;

// Un sergente: largo, corto, abbottonato. Lo scheletro è quello dell'inquilino del relitto
const ELMO = (r) => sagoma([[-30, -42, S], [-27, -62], [-8, -80], [14, -78], [27, -62], [35, -50, S], [10, -48], [-12, -44]], r, 0.8) + segni(taglio(-24, -52, 28, -56, 1.8, -3) + taglio(-2, -76, 2, -54, 1.2)), BAFFI = (r) => `<path ${CARTA} stroke="var(--ink)" stroke-width="2" d="${curva(irregolare([[12, -20], [22, -25], [34, -20], [40, -8, S], [28, -13], [22, -14], [12, -6, S]], r, 1))}"/>`;
const GUARDIA = (() => {
  const diverso = {
    busto: (r) => sagoma([[88, 88], [64, 102], [54, 134], [58, 176], [60, 236, S], [104, 230, S], [140, 238, S], [200, 232, S], [202, 176], [206, 134], [194, 104], [170, 88]], r, 1.4) + segni(tratteggio(66, 120, 72, 214, 9, 12, 2, 1.4, r) + taglio(60, 194, 202, 190, 4.4, 4)) + segni([112, 134, 156, 178].map((y) => tondo(142, y, 3.6) + tondo(176, y - 2, 3.6)).join('') + taglio(158, 96, 160, 228, 1.6)) + `<path ${TINTA} d="${curva(irregolare([[92, 88, S], [172, 86, S], [178, 100], [134, 108], [90, 102]], r, 1.2))}"/>`,
    testa: (r) => `<g transform="translate(132 100) scale(.94)">${testaDi(r, { capelli: 'calvo', occhi: 'bassi' })}${BAFFI(r)}${ELMO(r)}</g>`,
    gambaA: (r) => sagoma([[130, 200], [176, 200], [172, 244], [168, 274], [184, 288], [206, 296], [208, 300, S], [134, 300, S], [136, 276], [130, 246]], r, 1.2) + segni(tratteggio(142, 214, 142, 262, 6, 18, 2, 1.5, r) + taglio(136, 270, 170, 268, 2.2)),
  }, spada = (r) => `<path ${INK} ${BORDO} d="${curva(irregolare([[230, 176, S], [242, 176, S], [242, 198, S], [230, 198, S]], r, 0.6))}${curva(irregolare([[216, 166, S], [256, 166, S], [256, 175, S], [216, 175, S]], r, 0.6))}${curva(irregolare([[227, 168, S], [229, 52, S], [237, 34, S], [245, 52, S], [245, 168, S]], r, 0.6))}"/>` + segni(taglio(235, 60, 236, 160, 1.8));
  return { ...EBBE, seme: 151, pezzi: EBBE.pezzi.map((p) => ({ ...p, ...(diverso[p.id] ? { disegno: diverso[p.id] } : {}), ...(p.ferro ? { ferro: spada } : {}) })) };
})();

// Quella del cortile: sull'attenti da tre inverni, con quel che resta di una giubba e i bottoni lucidi
const SENTINELLA = {
  terra: 300, centro: 124, seme: 157,
  pezzi: [
    { id: 'gambaB', su: 'bacino', perno: [104, 196], disegno: (r) => grigia([[90, 184], [118, 184], [120, 230], [112, 262], [120, 288], [138, 299, S], [86, 300, S], [94, 262]], r) },
    { id: 'bracciaB', su: 'busto', perno: [140, 62], disegno: (r) => grigia([[126, 48], [150, 50], [166, 100], [168, 152], [150, 156], [134, 104]], r) },
    { id: 'manoB', su: 'bracciaB', perno: [159, 150], disegno: (r) => grigia([[149, 146], [169, 146], [176, 190], [180, 224], [194, 250, S], [180, 244], [182, 264, S], [168, 248], [162, 264, S], [154, 226], [150, 186]], r, 1) },
    { id: 'gambaA', su: 'bacino', perno: [130, 196], disegno: (r) => grigia([[112, 184], [148, 184], [150, 232], [142, 264], [152, 290], [172, 299, S], [112, 300, S], [118, 262]], r) + segni(tratteggio(120, 202, 124, 280, 8, 14, 5, 1.8, r), INK) },
    { id: 'busto', su: 'bacino', perno: [120, 192], disegno: (r) => grigia([[90, 208], [84, 160], [84, 100], [94, 52], [116, 36], [142, 38], [156, 58], [156, 110], [150, 160], [148, 208]], r, 1.6) + segni(tratteggio(92, 150, 94, 202, 6, 14, 6, 1.8, r), INK)
      + sagoma([[86, 62], [100, 42], [124, 34], [148, 42], [160, 64], [154, 110], [162, 146, S], [148, 134, S], [142, 160, S], [128, 140, S], [114, 166, S], [102, 144, S], [86, 158, S], [88, 100]], r, 1.6) + segni(tratteggio(92, 66, 94, 130, 7, 12, 4, 1.5, r) + taglio(128, 50, 130, 134, 1.4)) + `<path ${CARTA} stroke="var(--ink)" stroke-width="1.6" d="${[58, 78, 98, 118].map((y) => tondo(142, y, 5.4, 5.4, 9)).join('')}"/>` },
    { id: 'testa', su: 'busto', perno: [126, 30], disegno: (r) => grigia([[108, 34], [103, 2], [108, -28], [128, -46], [148, -42], [156, -22], [168, -4, S], [160, 6], [160, 16], [146, 26], [134, 36]], r, 1) + sagoma([[100, 12], [100, -22], [116, -50], [144, -52], [154, -38, S], [128, -34], [116, -12], [112, 8]], r, 1.2) + segni(tratteggio(106, -20, 136, -46, 5, 8, 4, 1.2, r)) + segni(taglio(140, 12, 160, 11, 2.2) + taglio(136, -18, 154, -19, 2.4, -2) + taglio(128, 2, 134, 20, 1.4, 3), INK) + `<path ${CARTA} stroke="var(--ink)" stroke-width="1.8" d="${tondo(146, -11, 6, 5, 9)}"/><circle ${INK} cx="148" cy="-11" r="2.2"/>` },
    { id: 'collare', su: 'busto', perno: [126, 34], disegno: (r) => sagoma([[98, 26, S], [150, 22, S], [153, 42, S], [98, 47, S]], r, 1) + segni(taglio(102, 33, 148, 29, 1.6) + [108, 126, 144].map((x) => tondo(x, 39, 2)).join('')) + `<path ${CARTA} stroke="var(--ink)" stroke-width="2.4" fill-rule="evenodd" d="${[...Array(8)].map((_, i) => tondo(96 - i * 5 - i * i * 0.5, 50 + i * 15, 5.6, 8.6, 8) + tondo(96 - i * 5 - i * i * 0.5, 50 + i * 15, 2, 4.6, 8)).join('')}"/>` },
    { id: 'bracciaA', su: 'busto', perno: [112, 64], disegno: (r) => grigia([[96, 50], [126, 48], [140, 104], [142, 156], [122, 160], [104, 106]], r) + sagoma([[94, 50], [112, 40], [128, 50], [138, 88], [130, 100, S], [124, 88, S], [114, 104, S], [104, 88]], r, 1.2) + segni(tratteggio(102, 56, 112, 84, 4, 12, 4, 1.4, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [132, 154], disegno: (r) => grigia([[120, 148], [144, 146], [152, 190], [156, 226], [174, 250, S], [158, 246], [162, 268, S], [148, 252], [142, 270, S], [134, 250], [126, 266, S], [126, 228], [121, 190]], r, 1) + segni(tratteggio(128, 158, 134, 222, 7, 12, 4, 1.6, r), INK) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 0, testa: -4, collare: 0, bracciaA: 0, manoA: 0, bracciaB: 0, manoB: 0, gambaA: 0, gambaB: 0, x: 0, y: 0 },
    conta: { bacino: 0, busto: 0, testa: -4, collare: 0, bracciaA: 0, manoA: 0, bracciaB: 0, manoB: 0, gambaA: -26, gambaB: 0, x: 0, y: 0 },
    alza: { bacino: 0, busto: 0, testa: -6, collare: 0, bracciaA: -150, manoA: -20, bracciaB: -6, manoB: 0, gambaA: -4, gambaB: 4, x: 0, y: 0 },
    collo: { bacino: 0, busto: 16, testa: -14, collare: 6, bracciaA: -10, manoA: 0, bracciaB: -14, manoB: 0, gambaA: 0, gambaB: 0, x: 0, y: 0 },
    seduta: { bacino: 0, busto: 8, testa: 16, collare: 2, bracciaA: -14, manoA: -22, bracciaB: -18, manoB: -20, gambaA: -82, gambaB: -78, x: 0, y: 94 },
    carica: { bacino: -4, busto: -12, testa: 6, collare: -2, bracciaA: -138, manoA: -20, bracciaB: -30, manoB: -30, gambaA: -10, gambaB: 12, x: -22, y: 0 },
    colpo: { bacino: 6, busto: 24, testa: -12, collare: 6, bracciaA: -56, manoA: -10, bracciaB: -20, manoB: -14, gambaA: -24, gambaB: 22, x: 74, y: 4 },
    parata: { bacino: -2, busto: -4, testa: 6, collare: 0, bracciaA: -70, manoA: -80, bracciaB: -60, manoB: -70, gambaA: -6, gambaB: 8, x: -10, y: 0 },
    ferito: { bacino: -8, busto: -20, testa: -16, collare: -4, bracciaA: 24, manoA: -10, bracciaB: 30, manoB: 0, gambaA: -14, gambaB: 4, x: -36, y: 2 },
    stanco: { bacino: 0, busto: 6, testa: 10, collare: 2, bracciaA: -4, manoA: 0, bracciaB: -6, manoB: 0, gambaA: -4, gambaB: 4, x: 0, y: 0 },
    terra: { bacino: -4, busto: 12, testa: 18, collare: 4, bracciaA: -20, manoA: -6, bracciaB: -24, manoB: -8, gambaA: -92, gambaB: 78, x: -20, y: 96 },
  },
};

// Bianco e lungo, con la testa piccola: sta in piedi sui pugni chiusi, e il pollice lo tiene dentro. Addosso ha ancora la giacca
const dita4 = (x, y, r) => pieno([0, 11, 22].map((d) => taglio(x + d, y, x + d + 2, y + 20, 2.4, 3)).join('') + taglio(x - 8, y + 1, x + 32, y - 2, 2.4, -4) + tondo(x + 7, y + 24, 8, 3.6, 8));
const PUGNO = {
  terra: 300, centro: 140, seme: 163,
  pezzi: [
    { id: 'gambaB', su: 'bacino', perno: [84, 188], disegno: (r) => pallida([[66, 178], [102, 178], [106, 222], [96, 252], [106, 284], [126, 299, S], [72, 300, S], [80, 254]], r) },
    { id: 'bracciaB', su: 'busto', perno: [170, 96], disegno: (r) => pallida([[154, 84], [184, 86], [206, 132], [216, 188], [192, 196], [172, 142]], r) },
    { id: 'manoB', su: 'bracciaB', perno: [204, 190], disegno: (r) => pallida([[192, 184], [216, 182], [228, 230], [234, 258], [248, 272], [246, 298, S], [210, 301, S], [204, 276], [212, 256], [200, 222]], r, 1) + dita4(216, 274, r) },
    { id: 'gambaA', su: 'bacino', perno: [102, 190], disegno: (r) => pallida([[78, 176], [124, 176], [126, 224], [114, 256], [126, 286], [148, 299, S], [90, 300, S], [94, 254]], r) + pieno(tratteggio(88, 196, 98, 284, 7, 16, 5, 1.8, r)) },
    { id: 'testa', su: 'busto', perno: [172, 80], disegno: (r) => pallida([[160, 86], [156, 58], [164, 40], [182, 33], [200, 41], [206, 54], [217, 63, S], [206, 69], [202, 80], [188, 92], [172, 96]], r, 0.8) + sagoma([[156, 66], [150, 44], [166, 24], [190, 22], [204, 36, S], [184, 40], [172, 50], [168, 70]], r, 1.6) + pieno(tondo(194, 55, 3.4, 3.4, 7) + taglio(186, 46, 202, 47, 2.2, -2) + taglio(192, 77, 204, 76, 2) + taglio(176, 62, 180, 72, 1.6, 4)) },
    { id: 'busto', su: 'bacino', perno: [98, 192], disegno: (r) => pallida([[66, 208], [58, 166], [66, 124], [92, 88], [132, 66], [168, 70], [188, 90], [182, 124], [156, 150], [134, 182], [126, 210]], r, 1.8) + pieno(tratteggio(72, 160, 78, 202, 5, 16, 5, 1.8, r) + tratteggio(128, 150, 112, 196, 5, 14, 6, 1.6, r))
      + sagoma([[78, 104], [106, 76], [144, 62], [174, 74], [182, 104], [160, 112, S], [150, 102, S], [138, 134, S], [120, 120, S], [106, 152, S], [90, 132, S], [72, 158, S], [68, 124]], r, 1.8) + segni(tratteggio(88, 104, 150, 76, 8, 10, 18, 1.6, r)) },
    { id: 'bracciaA', su: 'busto', perno: [148, 100], disegno: (r) => pallida([[132, 90], [164, 88], [182, 134], [188, 192], [160, 200], [142, 146]], r) + sagoma([[128, 92], [146, 80], [168, 88], [180, 126], [170, 142, S], [162, 130, S], [152, 148, S], [138, 124]], r, 1.4) + segni(tratteggio(138, 98, 156, 126, 4, 16, 2, 1.5, r)) },
    { id: 'manoA', su: 'bracciaA', perno: [174, 194], disegno: (r) => pallida([[159, 188], [188, 186], [200, 232], [206, 260], [222, 274], [220, 299, S], [180, 302, S], [174, 276], [182, 258], [168, 224]], r, 1) + pieno(tratteggio(170, 200, 190, 250, 6, 12, 3, 1.6, r)) + dita4(188, 275, r) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 0, testa: 0, bracciaA: 0, manoA: 0, bracciaB: 0, manoB: 0, gambaA: 0, gambaB: 0, x: 0, y: 0 },
    cammina: { bacino: 0, busto: 2, testa: -4, bracciaA: 16, manoA: -8, bracciaB: -12, manoB: 6, gambaA: -18, gambaB: 14, x: 0, y: 2 },
    piega: { bacino: 0, busto: 4, testa: 22, bracciaA: -4, manoA: 0, bracciaB: -4, manoB: 0, gambaA: 0, gambaB: 0, x: 0, y: 0 },
    apre: { bacino: 0, busto: -26, testa: 14, bracciaA: 26, manoA: 0, bracciaB: -48, manoB: -14, gambaA: -2, gambaB: 2, x: 0, y: 0 },
    seduto: { bacino: 0, busto: -6, testa: 22, bracciaA: -38, manoA: -26, bracciaB: -44, manoB: -30, gambaA: -80, gambaB: -76, x: 0, y: 92 },
    carica: { bacino: -4, busto: -36, testa: 18, bracciaA: -136, manoA: -24, bracciaB: -150, manoB: -20, gambaA: -8, gambaB: 12, x: -26, y: 0 },
    colpo: { bacino: 4, busto: 12, testa: -18, bracciaA: -52, manoA: 8, bracciaB: -30, manoB: -10, gambaA: -22, gambaB: 22, x: 76, y: 4 },
    parata: { bacino: -2, busto: -18, testa: 10, bracciaA: -84, manoA: -66, bracciaB: -74, manoB: -70, gambaA: -6, gambaB: 8, x: -12, y: 0 },
    ferito: { bacino: -8, busto: -26, testa: -20, bracciaA: 18, manoA: -12, bracciaB: -56, manoB: -10, gambaA: -14, gambaB: 4, x: -36, y: 2 },
    stanco: { bacino: 0, busto: 8, testa: 20, bracciaA: -6, manoA: 0, bracciaB: -8, manoB: 0, gambaA: -4, gambaB: 4, x: 0, y: 0 },
    terra: { bacino: -4, busto: 14, testa: 24, bracciaA: -22, manoA: -4, bracciaB: -26, manoB: -6, gambaA: -90, gambaB: 76, x: -20, y: 94 },
  },
};
