// Figure snodate, come pupazzi di un teatro d'ombre: ogni pezzo ruota attorno al suo perno e trascina i figli.
// Le pose sono solo angoli; il passaggio da una all'altra lo fanno delle molle, quindi ogni colpo ha peso e rimbalzo.
const INK = 'fill="var(--ink)"', CARTA = 'fill="var(--carta)"', TINTA = 'fill="var(--tinta)"', BORDO = 'stroke="var(--alone)" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round"';
const sagoma = (pts, r, forza) => `<path ${INK} ${BORDO} d="${curva(irregolare(pts, r, forza))}"/>`;
const segni = (d, fill = CARTA) => `<path ${fill} d="${d}"/>`;
const S = 1; // spigolo vivo

const HALDEN = {
  terra: 300, centro: 105, seme: 7,
  pezzi: [
    { id: 'bracciaB', su: 'busto', perno: [88, 124], disegno: (r) => sagoma([[78, 116], [98, 116], [112, 150], [108, 172], [94, 172], [82, 150]], r) + segni(tratteggio(88, 126, 98, 158, 4, 9, 3, 1.1, r)) },
    { id: 'manoB', su: 'bracciaB', perno: [102, 166], disegno: (r) => sagoma([[94, 160], [108, 158], [136, 168], [146, 174], [142, 184], [130, 184], [98, 178]], r),
      ferro: (r) => `<path ${INK} ${BORDO} d="${curva(irregolare([[138, 170, S], [150, 172, S], [196, 170, S], [204, 176, S], [192, 183, S], [150, 184, S], [138, 184, S]], r, 0.8))}"/>` + segni(taglio(152, 175, 196, 175, 1.5) + taglio(141, 171, 141, 183, 1) + taglio(146, 171, 146, 183, 1)) },
    { id: 'gambaB', su: 'bacino', perno: [84, 222], disegno: (r) => sagoma([[70, 212], [100, 212], [98, 250], [92, 278], [96, 292], [104, 299, S], [62, 300, S], [64, 284], [68, 254]], r) + segni(tratteggio(72, 226, 70, 272, 5, 9, 2, 1.1, r)) },
    { id: 'gambaA', su: 'bacino', perno: [112, 222], disegno: (r) => sagoma([[96, 212], [130, 212], [132, 250], [126, 276], [134, 288], [150, 294], [152, 300, S], [102, 300, S], [102, 282], [98, 250]], r) + segni(tratteggio(106, 228, 104, 270, 6, 10, 3, 1.2, r) + taglio(104, 283, 128, 281, 1.1) + taglio(108, 295, 148, 296, 0.8)) },
    { id: 'busto', su: 'bacino', perno: [100, 218], disegno: (r, i) => sagoma([[90, 100], [72, 108], [58, 132], [54, 170], [56, 200], [46, 234, S], [54, 229, S], [58, 242, S], [66, 230, S], [74, 243, S], [80, 231, S], [92, 240, S], [98, 229, S], [106, 238, S], [112, 230, S], [124, 236, S], [136, 230, S], [142, 194], [144, 162], [138, 128], [124, 108], [112, 98]], r, 1.5)
      // toppe di pelli diverse
      + `<path ${TINTA} d="${curva(irregolare([[64, 150, S], [84, 146, S], [87, 170, S], [67, 174, S]], r, 1.6))}${curva(irregolare([[70, 204, S], [92, 201, S], [94, 222, S], [73, 226, S]], r, 1.6))}"/>`
      + segni([[62, 152], [63, 162], [65, 171], [86, 148], [88, 158], [88, 168], [69, 206], [71, 216], [93, 203], [95, 213]].map(([x, y]) => taglio(x - 3, y, x + 4, y + 1, 0.8)).join(''))
      // schiena in luce, pieghe, grembiule
      + segni(tratteggio(62, 128, 58, 196, 9, 11, 4, 1.2, r) + tratteggio(76, 112, 98, 104, 4, 6, 9, 1, r))
      + `<path ${CARTA} stroke="var(--ink)" stroke-width="1.8" d="${curva(irregolare([[121, 122, S], [134, 126, S], [140, 160, S], [139, 190, S], [142, 246, S], [134, 252, S], [126, 247, S], [116, 253, S], [109, 247, S], [114, 196, S], [117, 160, S]], r, 1.1))}"/>`
      + segni(tratteggio(114, 206, 112, 244, 6, 12, 2, 0.9, r) + tratteggio(130, 134, 134, 186, 7, 8, 2, 0.9, r) + taglio(104, 110, 122, 124, 1.4) + taglio(118, 168, 120, 188, 0.8), INK)
      + `<path ${TINTA} d="${macchia(127, 214, 7, r, 5)}${macchia(130, 172, 4, r, 3)}"/>`
      // cintura e coltelli
      + segni(taglio(56, 197, 141, 192, 4.2, 4), INK) + segni(taglio(57, 194, 141, 189, 0.8, 4) + taglio(98, 200, 100, 220, 1.3) + taglio(105, 199, 107, 214, 1.2)) },
    { id: 'testa', su: 'busto', perno: [108, 106], disegno: (r) => '<g transform="translate(15.1 14.8) scale(.86)">' + sagoma([[90, 112], [87, 92], [84, 74], [87, 58], [90, 49, S], [95, 52, S], [99, 41, S], [105, 46, S], [112, 37, S], [118, 44, S], [127, 39, S], [130, 47, S], [137, 47, S], [139, 57], [142, 63, S], [139, 69, S], [150, 76, S], [147, 80, S], [153, 87, S], [143, 90, S], [146, 94, S], [142, 97, S], [146, 101, S], [148, 112], [140, 123], [124, 124], [110, 116]], r, 0.8)
      // la pelle: fronte, zigomo, naso rotto
      + `<path ${CARTA} d="${curva(irregolare([[123, 55, S], [136, 54, S], [138.5, 60, S], [139.5, 64, S], [136.5, 69.5, S], [147.5, 76.5, S], [144.5, 80.5, S], [149.5, 86.5, S], [141, 88, S], [128, 88], [119, 96, S], [116, 80, S], [119, 66, S]], r, 0.5))}"/>`
      // sopracciglio tagliato in due, occhio, occhiaia, narice, ruga
      + segni(taglio(122, 63.5, 129.5, 62, 2.6) + taglio(132, 62, 139, 64.5, 2.4) + taglio(126.5, 69, 136, 69.5, 2.2, 1) + taglio(126, 74.5, 134, 75.5, 0.9, 2) + taglio(141, 84.5, 147, 86, 1.2) + taglio(137, 78, 142.5, 81, 0.9, -2) + taglio(131, 80, 135, 88, 0.9, 2) + taglio(125, 57, 133, 57, 0.7) + tratteggio(119, 70, 119, 88, 5, 6, 2, 0.8, r), INK)
      + segni(taglio(130.5, 69, 134, 69.2, 0.9) + taglio(139, 97, 144.5, 96, 1))
      // orecchio, barba con la striscia dove non cresce, capelli
      + `<path ${CARTA} d="${curva(irregolare([[105, 69], [112, 67], [114, 76], [110, 86], [106, 80]], r, 0.5))}"/>` + segni(taglio(108, 71, 110, 82, 1.1, -2), INK)
      + segni(taglio(136, 99, 133, 119, 1.8) + tratteggio(112, 96, 128, 118, 6, 5, 8, 0.8, r) + tratteggio(140, 103, 141, 117, 3, 3, 6, 0.7, r) + tratteggio(91, 60, 89, 92, 5, 8, 3, 0.9, r) + tratteggio(100, 50, 122, 46, 5, 3, 9, 0.8, r)) + '</g>' },
    { id: 'bracciaA', su: 'busto', perno: [112, 124], disegno: (r) => sagoma([[98, 112], [120, 110], [130, 124], [134, 152], [132, 172], [116, 176], [106, 158], [98, 134]], r) + segni(tratteggio(104, 122, 112, 162, 6, 11, 4, 1.2, r) + taglio(114, 168, 131, 165, 1.2)) },
    { id: 'manoA', su: 'bracciaA', perno: [124, 168], disegno: (r) => sagoma([[114, 162], [132, 160], [158, 158], [170, 156], [177, 163], [174, 173], [160, 176], [124, 180]], r)
      + `<path ${CARTA} d="${curva(irregolare([[136, 161, S], [158, 160], [170, 158], [174.5, 164], [172, 171], [160, 174], [138, 176, S]], r, 0.6))}"/>` + segni(tratteggio(138, 163, 140, 174, 4, 7, 1, 0.9, r) + taglio(160, 161, 161, 173, 0.8) + taglio(165, 160, 166, 172, 0.8) + taglio(146, 165, 149, 168, 1.1) + taglio(152, 170, 155, 171, 1), INK),
      // il gancio da macello
      ferro: (r) => `<path ${INK} ${BORDO} d="${curva(irregolare([[160, 150, S], [168, 149, S], [169, 183, S], [161, 184, S]], r, 0.7))}"/>`
      + `<path ${INK} ${BORDO} d="M167 162L203 158C226 156 235 173 224 187C216 197 201 195 196 182C205 190 215 188 218 180C222 169 214 163 203 164L168 169Z"/>` + segni(taglio(174, 163.5, 208, 160, 0.9) + taglio(222, 167, 223, 183, 1, -3)) },
  ],
  pose: {
    fermo: { bacino: 0, busto: 3, testa: -2, bracciaA: -8, manoA: -12, bracciaB: 6, manoB: -6, gambaA: -4, gambaB: 5, x: 0, y: 0 },
    carica: { bacino: -5, busto: -14, testa: 8, bracciaA: -118, manoA: -50, bracciaB: 22, manoB: -20, gambaA: -12, gambaB: 12, x: -22, y: 0 },
    colpo: { bacino: 8, busto: 20, testa: -12, bracciaA: -32, manoA: 22, bracciaB: 44, manoB: 20, gambaA: -26, gambaB: 24, x: 74, y: 5 },
    parata: { bacino: -4, busto: -8, testa: 4, bracciaA: -62, manoA: -58, bracciaB: -44, manoB: -50, gambaA: -10, gambaB: 12, x: -12, y: 2 },
    ferito: { bacino: -10, busto: -24, testa: -22, bracciaA: 26, manoA: -10, bracciaB: 40, manoB: 10, gambaA: -16, gambaB: 4, x: -40, y: 3 },
    stanco: { bacino: 2, busto: 17, testa: 10, bracciaA: 10, manoA: 8, bracciaB: 0, manoB: 12, gambaA: -10, gambaB: 12, x: -4, y: 4 },
    terra: { bacino: -84, busto: -6, testa: -14, bracciaA: -40, manoA: -20, bracciaB: 30, manoB: 10, gambaA: 8, gambaB: -8, x: -46, y: 58 },
  },
};

const HALDEN_DISARMATO = { ...HALDEN, disarmato: true };

// Sverre Brack: stesso scheletro di Halden, vent'anni di meno e il doppio dei gomiti
const SVERRE = {
  terra: 300, centro: 105, seme: 41,
  pezzi: [
    { id: 'bracciaB', su: 'busto', perno: [88, 124], disegno: (r) => sagoma([[80, 115], [96, 115], [109, 148], [117, 154, S], [107, 172], [95, 172], [86, 150]], r) + segni(tratteggio(90, 126, 100, 158, 4, 7, 3, 1, r)) },
    { id: 'manoB', su: 'bracciaB', perno: [102, 166], disegno: (r) => sagoma([[95, 161], [107, 158], [130, 164], [143, 164], [149, 173], [144, 184], [130, 185], [98, 177]], r) + segni(taglio(135, 169, 136, 181, 1) + taglio(140, 168, 141, 180, 1)) },
    { id: 'gambaB', su: 'bacino', perno: [86, 222], disegno: (r) => sagoma([[76, 212], [97, 212], [94, 248], [98, 258], [90, 280], [96, 292], [108, 299, S], [64, 300, S], [70, 284], [74, 254]], r) + segni(taglio(72, 276, 94, 274, 1.2)) },
    { id: 'gambaA', su: 'bacino', perno: [110, 222], disegno: (r) => sagoma([[98, 212], [122, 212], [122, 246], [128, 256], [119, 278], [128, 290], [146, 294], [150, 300, S], [98, 300, S], [100, 282], [102, 250]], r) + segni(tratteggio(106, 226, 106, 262, 5, 8, 3, 1.1, r) + taglio(100, 277, 122, 275, 1.3) + taglio(104, 295, 144, 296, 0.8)) },
    { id: 'busto', su: 'bacino', perno: [100, 218], disegno: (r) => sagoma([[92, 100], [78, 108], [68, 132], [65, 168], [70, 196], [62, 236, S], [72, 230, S], [80, 239, S], [90, 231, S], [100, 240, S], [112, 232, S], [130, 238, S], [130, 196], [133, 160], [130, 128], [120, 108], [110, 99]], r, 1.4)
      // gilet di tela, fiasca, cinghia
      + `<path ${CARTA} d="${curva(irregolare([[112, 116, S], [127, 122, S], [129, 158, S], [126, 190, S], [112, 192, S], [108, 152, S]], r, 1))}"/>` + segni(tratteggio(115, 124, 114, 184, 7, 10, 2, 0.9, r) + [134, 150, 166, 180].map((y) => taglio(119, y, 122, y + 2, 1.5)).join(''), INK)
      + segni(tratteggio(74, 126, 72, 190, 8, 10, 4, 1.1, r) + taglio(84, 108, 126, 176, 1.6, 3) + taglio(70, 197, 130, 193, 0.9, 3))
      + `<path ${TINTA} d="${curva(irregolare([[86, 103, S], [116, 100, S], [125, 108], [119, 116], [104, 114], [88, 117]], r, 1.2))}${curva(irregolare([[86, 112, S], [98, 113, S], [92, 148, S], [82, 144, S]], r, 1.4))}"/>` },
    { id: 'testa', su: 'busto', perno: [106, 104], disegno: (r) => sagoma([[94, 108], [91, 90], [90, 74], [96, 64], [134, 64], [138, 72], [139, 78], [150, 87, S], [140, 91], [141, 97, S], [137, 104], [126, 109], [112, 110]], r, 0.7)
      + `<path ${CARTA} d="${curva(irregolare([[112, 68, S], [134, 68, S], [136, 78, S], [146.5, 86.5, S], [137, 89, S], [138, 95, S], [133, 102], [121, 103], [113, 94], [110, 80, S]], r, 0.5))}"/>`
      // occhi grandi, sopracciglia alte, la guancia dove il fratello ha già dato
      + segni(taglio(121, 70.5, 133, 70, 1.6, -2) + taglio(129, 92, 137.5, 92.5, 1.3, 1) + taglio(139, 85, 144, 86, 0.9) + taglio(114, 74, 113, 92, 0.8), INK) + `<circle ${INK} cx="130" cy="76.5" r="2.1"/>` + segni(taglio(125, 78.5, 134, 79, 0.8, 2), INK)
      + `<path ${TINTA} d="${curva(irregolare([[114, 83], [123, 81], [126, 89], [117, 93]], r, 0.8))}"/>`
      // cappello a tesa, capelli che scappano
      + sagoma([[66, 70, S], [90, 62], [98, 40], [112, 34], [128, 40], [134, 60], [160, 66, S], [136, 70], [94, 72]], r, 1) + segni(taglio(98, 59, 132, 57, 1.8, 2) + tratteggio(102, 42, 104, 54, 3, 10, 2, 1, r) + tratteggio(95, 74, 93, 98, 4, 8, 4, 0.9, r)) },
    { id: 'bracciaA', su: 'busto', perno: [110, 124], disegno: (r) => sagoma([[98, 112], [117, 110], [125, 126], [129, 150], [140, 160, S], [129, 173], [115, 175], [107, 156], [99, 134]], r) + segni(tratteggio(105, 122, 111, 160, 5, 9, 4, 1.1, r) + taglio(113, 168, 130, 164, 1.1)) },
    { id: 'manoA', su: 'bracciaA', perno: [124, 168], disegno: (r) => sagoma([[114, 162], [130, 160], [154, 157], [168, 152], [180, 158], [182, 171], [172, 179], [158, 176], [124, 179]], r)
      + `<path ${CARTA} d="${curva(irregolare([[134, 161, S], [154, 160], [168, 155], [178, 161], [178, 170], [170, 176], [158, 173], [136, 175, S]], r, 0.6))}"/>` + segni(taglio(166, 158, 168, 174, 0.9) + taglio(171, 158, 173, 173, 0.9) + taglio(160, 165, 170, 167, 1.1) + tratteggio(137, 163, 139, 173, 3, 7, 1, 0.8, r), INK) },
  ],
};
// un pugno parte da dietro e arriva dritto; per il resto si muove come Halden
SVERRE.pose = { ...HALDEN.pose, carica: { ...HALDEN.pose.carica, bracciaA: 46, manoA: -78, busto: -18 }, colpo: { ...HALDEN.pose.colpo, bracciaA: -66, manoA: 14, busto: 24 }, parata: { ...HALDEN.pose.parata, bracciaA: -70, manoA: -70 } };
HALDEN_DISARMATO.pose = SVERRE.pose;

const FOSSO = {
  terra: 300, centro: 160, seme: 23,
  pezzi: [
    { id: 'coda', su: 'bacino', perno: [62, 226], disegno: (r) => sagoma([[78, 206], [70, 246], [34, 262], [-6, 272], [-44, 266], [-78, 246, S], [-50, 250], [-20, 246], [10, 232], [40, 214]], r) + segni(tratteggio(56, 218, -30, 250, 9, 3, 12, 1.1, r)) + `<path ${INK} d="${curva([[-40, 254], [-70, 232, S], [-62, 250], [-96, 244, S], [-70, 260], [-50, 266]])}"/>` },
    { id: 'zampaB', su: 'bacino', perno: [190, 218], disegno: (r) => sagoma([[178, 206], [202, 206], [214, 240], [206, 262], [220, 290], [240, 296, S], [226, 300, S], [196, 300, S], [196, 284], [188, 262], [190, 242]], r) + segni(tratteggio(192, 222, 200, 270, 4, 8, 2, 1, r)) },
    { id: 'cosciaB', su: 'bacino', perno: [92, 230], disegno: (r) => sagoma([[78, 218], [108, 218], [112, 250], [98, 268], [108, 292], [122, 298, S], [76, 300, S], [84, 274], [80, 250]], r) },
    { id: 'corpo', su: 'bacino', perno: [130, 225], disegno: (r) => sagoma([[48, 226], [66, 202], [88, 190, S], [93, 197, S], [112, 180, S], [117, 189, S], [140, 170, S], [145, 180, S], [170, 162, S], [174, 173, S], [198, 162, S], [216, 178], [226, 204], [214, 232], [184, 246], [140, 252], [98, 252], [66, 248]], r, 1.6)
      + segni([0, 1, 2, 3, 4, 5].map((k) => taglio(118 + k * 16, 196 - k * 3, 112 + k * 17, 234 - k * 2, 1.9, 7)).join('') + tratteggio(64, 216, 100, 206, 5, 4, 14, 1, r) + tratteggio(196, 178, 214, 204, 4, 7, 5, 1, r))
      // il taglio che le hai fatto tu
      + `<path ${TINTA} d="${curva(irregolare([[104, 250, S], [132, 238], [168, 238], [194, 242, S], [172, 252], [166, 268, S], [160, 254], [146, 256], [142, 280, S], [136, 256], [122, 254], [118, 264, S], [114, 253]], r, 1.5))}"/>` },
    { id: 'cosciaA', su: 'bacino', perno: [80, 228], disegno: (r) => sagoma([[56, 212], [92, 210], [104, 238], [92, 262], [72, 270], [76, 290], [98, 297, S], [92, 300, S], [50, 300, S], [54, 282], [50, 262], [60, 246]], r) + segni(tratteggio(64, 222, 72, 258, 6, 14, 3, 1.2, r) + taglio(72, 292, 80, 299, 0.9) + taglio(82, 293, 88, 299, 0.9)) },
    { id: 'zampaA', su: 'bacino', perno: [208, 214], disegno: (r) => sagoma([[192, 198], [222, 196], [236, 226], [228, 246], [212, 250], [200, 226]], r) + segni(tratteggio(204, 206, 218, 240, 5, 12, 3, 1.1, r)) },
    // una mano, a guardarla bene
    { id: 'manoA', su: 'zampaA', perno: [222, 242], disegno: (r) => sagoma([[212, 238], [232, 236], [240, 262], [246, 280], [262, 282, S], [276, 289, S], [258, 290, S], [280, 297, S], [256, 296, S], [270, 304, S], [246, 300, S], [244, 306, S], [232, 298], [226, 276]], r, 0.8) + segni(tratteggio(222, 248, 234, 276, 4, 8, 2, 0.9, r)) },
    { id: 'collo', su: 'bacino', perno: [204, 186], disegno: (r) => sagoma([[188, 170], [206, 150, S], [208, 157, S], [222, 132, S], [225, 140, S], [242, 112], [262, 106], [276, 122], [264, 146], [248, 172], [234, 200], [212, 214]], r) + segni(tratteggio(212, 170, 256, 122, 7, 10, 8, 1.2, r) + taglio(228, 196, 262, 146, 1.2, -4)) },
    { id: 'mandibola', su: 'collo', perno: [258, 126], disegno: (r) => sagoma([[246, 120], [266, 130], [296, 136], [330, 134, S], [326, 144], [296, 150], [264, 148], [248, 138]], r, 0.8) + segni([272, 283, 294, 304, 314, 322].map((x, k) => `M${x} ${135}L${x + 3} ${122 + (k % 3) * 2}L${x + 7} 135Z`).join('') + tratteggio(264, 139, 312, 143, 5, 8, 1, 0.8, r)) },
    { id: 'muso', su: 'collo', perno: [258, 118], disegno: (r) => sagoma([[240, 116], [244, 98], [254, 86, S], [258, 94, S], [270, 84], [288, 90], [306, 102], [332, 108], [344, 116, S], [336, 124], [302, 124], [270, 128], [248, 130]], r, 0.9)
      + segni([278, 289, 300, 311, 321, 330].map((x, k) => `M${x} 122L${x + 3} ${135 - (k % 2) * 4}L${x + 7} 121Z`).join('') + taglio(294, 104, 330, 114, 1, 1) + taglio(334, 112, 339, 113, 1.2) + tratteggio(250, 100, 262, 118, 4, 8, 3, 0.9, r))
      + `<path ${CARTA} d="${curva([[272, 101], [281, 96], [291, 102], [281, 107]])}"/><circle ${TINTA} cx="282" cy="101.5" r="4"/><circle ${INK} cx="283" cy="101.5" r="1.7"/>` },
  ],
  pose: {
    fermo: { bacino: 0, coda: 0, corpo: 0, collo: 0, muso: 0, mandibola: 4, zampaA: 0, manoA: 0, zampaB: 0, cosciaA: 0, cosciaB: 0, x: 0, y: 0 },
    carica: { bacino: -7, coda: 16, corpo: 0, collo: -30, muso: 12, mandibola: 10, zampaA: -16, manoA: -14, zampaB: 8, cosciaA: 12, cosciaB: -4, x: -26, y: 6 },
    colpo: { bacino: 4, coda: -14, corpo: 0, collo: 24, muso: -22, mandibola: 26, zampaA: -44, manoA: 14, zampaB: -26, cosciaA: 20, cosciaB: 12, x: 84, y: -4 },
    parata: { bacino: -5, coda: 8, corpo: 0, collo: -18, muso: 8, mandibola: 2, zampaA: -60, manoA: -50, zampaB: 4, cosciaA: 6, cosciaB: 0, x: -14, y: 2 },
    ferito: { bacino: -9, coda: -22, corpo: 0, collo: -46, muso: -20, mandibola: 30, zampaA: 18, manoA: 10, zampaB: 14, cosciaA: 10, cosciaB: 4, x: -38, y: 4 },
    stanco: { bacino: 4, coda: 10, corpo: 0, collo: 30, muso: 14, mandibola: 16, zampaA: 8, manoA: -6, zampaB: 10, cosciaA: 4, cosciaB: 2, x: -4, y: 6 },
    beve: { bacino: 2, coda: -6, corpo: 0, collo: 34, muso: 6, mandibola: 16, zampaA: -12, manoA: 4, zampaB: 6, cosciaA: 8, cosciaB: 6, x: 0, y: 4 },
    terra: { bacino: 3, coda: 12, corpo: 0, collo: 62, muso: 8, mandibola: 24, zampaA: -64, manoA: 30, zampaB: -70, cosciaA: 58, cosciaB: 50, x: 0, y: 48 },
  },
};

// SVG della figura: pezzi annidati secondo `su`, ognuno con il suo perno.
function corpoSvg(f, posa) {
  const giro = (id, perno) => (posa ? ` transform="${id === 'bacino' ? `translate(${f.pose[posa].x} ${f.pose[posa].y}) ` : ''}rotate(${f.pose[posa][id] || 0} ${String(perno).replace(',', ' ')})"` : '');
  const nodo = (id) => f.pezzi.filter((p) => p.su === id);
  const disegna = (p, k) => `<g data-p="${p.id}" data-perno="${p.perno}"${giro(p.id, p.perno)}>${nodo(p.id).filter((c) => dietro(p, c)).map(disegna).join('')}${tremolo(f.seme + k + p.id.length * 13, (r, i) => p.disegno(r, i) + (p.ferro && !f.disarmato ? p.ferro(r) : ''))}${nodo(p.id).filter((c) => !dietro(p, c)).map(disegna).join('')}</g>`;
  const dietro = (p, c) => f.pezzi.indexOf(c) < f.pezzi.indexOf(p); // chi viene prima nell'elenco sta dietro
  return `<g data-p="bacino" data-perno="${f.centro},225"${giro('bacino', `${f.centro},225`)}>${nodo('bacino').map(disegna).join('')}</g>`;
}

class Figura {
  constructor(f, g) {
    this.f = f; this.g = g; g.innerHTML = corpoSvg(f);
    this.nodi = Object.fromEntries([...g.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, { n, perno: n.dataset.perno }]));
    this.v = { ...f.pose.fermo }; this.vel = {}; this.posa('fermo'); this.fase = f.seme; this.rigido = 170; this.freno = 17;
  }
  posa(nome, rigido = 170, freno = 17) { this.nome = nome; this.meta = this.f.pose[nome]; this.rigido = rigido; this.freno = freno; }
  passo(dt, t, vivo = 1) { // molla smorzata su ogni angolo, più il respiro
    const resp = this.nome === 'terra' ? 0 : vivo;
    for (const k of Object.keys(this.meta)) {
      const onda = (k === 'x' || k === 'y') ? 0 : Math.sin(t * (this.nome === 'stanco' ? 4.4 : 2.3) + this.fase + k.length) * resp * (this.nome === 'stanco' ? 2.6 : 1.5);
      const a = (this.meta[k] + onda - this.v[k]) * this.rigido - (this.vel[k] || 0) * this.freno;
      this.vel[k] = (this.vel[k] || 0) + a * dt; this.v[k] += this.vel[k] * dt;
    }
    this.scrivi();
  }
  scrivi() {
    for (const [id, { n, perno }] of Object.entries(this.nodi)) n.setAttribute('transform', id === 'bacino' ? `translate(${n1(this.v.x)} ${n1(this.v.y)}) rotate(${n1(this.v.bacino)} ${perno.replace(',', ' ')})` : `rotate(${n1(this.v[id] || 0)} ${perno.replace(',', ' ')})`);
  }
  subito(nome) { this.posa(nome); this.v = { ...this.meta }; this.vel = {}; this.scrivi(); }
}
