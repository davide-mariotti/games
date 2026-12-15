// Ambienti e illustrazioni. Ogni scena è una funzione che restituisce strati SVG su un foglio 1000x625.
// data-strato dice quanto lo strato segue il dito o il mouse (0 = fermo, 1 = vicinissimo).
const W = 1000, H = 625;
const strato = (forza, dentro) => `<g data-strato="${forza}">${dentro}</g>`;
const pieno = (d, f = INK) => `<path ${f} d="${d}"/>`;
const rett = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const fondo = (f) => pieno(rett(-80, -80, W + 160, H + 160), f);

// Luce incisa: una chiazza di carta e, tutto attorno, segni di sgorbia che partono dal centro.
function luce(cx, cy, R, r, giri = 5, schiaccia = 0.8) {
  const pts = []; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, k = R * (0.975 + r() * 0.05); pts.push([cx + Math.cos(a) * k, cy + Math.sin(a) * k * schiaccia]); }
  let d = curva(pts);
  for (let g = 0; g < giri; g++) {
    const n = 64 + g * 12, q = R * (1.04 + g * 0.15);
    for (let i = 0; i < n; i++) { if (r() < g * 0.13) continue; const a = (i + r() * 0.8) / n * Math.PI * 2, l = R * (0.1 + r() * 0.07), c = Math.cos(a), s = Math.sin(a) * schiaccia; d += taglio(cx + c * q, cy + s * q, cx + c * (q + l), cy + s * (q + l), 3.4 - g * 0.5, 0); }
  }
  return `<path class="luce" ${CARTA} d="${d}"/>`;
}
const suolo = (y, r, f = INK, onda = 10) => { const p = [[-80, H + 80, S]]; for (let x = -80; x <= W + 80; x += 60) p.push([x, y + (r() - 0.5) * onda]); p.push([W + 80, H + 80, S]); return pieno(curva(p), f); };
const asse = (x, y, w, h, r) => `<path ${INK} ${BORDO} d="${curva(irregolare([[x, y, S], [x + w, y, S], [x + w, y + h, S], [x, y + h, S]], r, 2.5, 40))}"/>` + segni(w > h ? tratteggio(x + 14, y + h * 0.35, x + w - 70, y + h * 0.65, Math.round(w / 45), 54, 1, 1.1, r) : tratteggio(x + w * 0.35, y + 14, x + w * 0.65, y + h - 70, Math.round(h / 45), 1, 54, 1.1, r));
const albero = (x, y, alto, spess, r, livelli = 5) => pieno(ramo(x, y, -Math.PI / 2 + (r() - 0.5) * 0.25, alto, spess, r, livelli).join(''));
const canne = (x1, x2, y, n, r, alt = 90) => { let d = ''; for (let i = 0; i < n; i++) { const x = x1 + (x2 - x1) * r(), h = alt * (0.5 + r() * 0.7), p = (r() - 0.5) * 34; d += taglio(x, y + 14, x + p, y - h, 2.1, (r() - 0.5) * 12); if (r() > 0.62) d += curva([[x + p - 3.5, y - h], [x + p, y - h - 22], [x + p + 3.5, y - h], [x + p, y - h + 5]]); } return d; };
const figura = (f, posa, x, y, k, specchio = false) => `<g transform="translate(${x} ${y}) scale(${specchio ? -k : k} ${k})">${corpoSvg(f, posa)}</g>`;
const lanterna = (x, y, r) => segni(`M${x - 1.5} -80L${x + 1.5} -80L${x + 1.5} ${y - 34}L${x - 1.5} ${y - 34}Z`, INK) + sagoma([[x - 13, y - 34, S], [x + 13, y - 34, S], [x + 20, y - 8, S], [x + 16, y + 16, S], [x - 16, y + 16, S], [x - 20, y - 8, S]], r, 1) + `<path class="fiamma" ${TINTA} d="${curva([[x - 7, y + 8], [x - 8, y - 6], [x, y - 24], [x + 8, y - 6], [x + 7, y + 8]])}"/>` + segni(taglio(x - 11, y - 24, x - 14, y + 10, 1) + taglio(x + 11, y - 24, x + 14, y + 10, 1));
const pelle = (x, y, k, r) => `<g transform="translate(${x} ${y}) scale(${k})">` + sagoma([[-6, 0, S], [6, 0, S], [16, 18], [44, 24, S], [34, 44], [30, 80], [46, 116, S], [22, 112], [8, 134], [2, 168, S], [-6, 132], [-24, 112], [-44, 118, S], [-30, 78], [-32, 42], [-46, 22, S], [-16, 18]], r, 2) + segni(tratteggio(-18, 34, -14, 104, 6, 12, 5, 1.2, r) + tratteggio(12, 30, 14, 96, 5, 11, 4, 1, r)) + '</g>';
const chiodo = (x, y, ang, l, r) => { const c = Math.cos(ang), s = Math.sin(ang), x2 = x + c * l, y2 = y + s * l; return taglio(x, y, x2, y2, 1.9) + taglio(x2 - s * 5.5, y2 + c * 5.5, x2 + s * 5.5, y2 - c * 5.5, 3); };
const finestra = (x, y, w, h) => pieno(rett(x, y, w, h), CARTA) + pieno(rett(x + w / 2 - 2, y, 4, h) + rett(x, y + h / 2 - 2, w, 4));
const casa = (x, y, k, r, accesa = true) => `<g transform="translate(${x} ${y}) scale(${k})">` + sagoma([[-60, 0, S], [-58, -46, S], [-74, -42, S], [-8, -104, S], [4, -106, S], [72, -44, S], [57, -48, S], [60, 0, S]], r, 2) + segni(tratteggio(-58, -52, -6, -98, 6, 26, 24, 1.1, r) + tratteggio(8, -92, 50, -54, 4, 8, 12, 1, r)) + (accesa ? `<path ${TINTA} d="${rett(-34, -32, 18, 18)}${rett(16, -34, 18, 18)}"/>` : '') + '</g>';
const falo = (x, y, k, r) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="fiamma" style="animation-delay:-${n1(r() * 2)}s">` + pieno(curva([[-22, 0], [-26, -24], [-14, -44, S], [-10, -32], [0, -78, S], [8, -42], [18, -56, S], [24, -22], [20, 0]]), TINTA) + pieno(curva([[-10, 0], [-11, -14], [-2, -36, S], [6, -18], [11, 0]]), CARTA) + '</g>' + pieno(taglio(-34, 6, 32, -4, 4) + taglio(-30, -5, 34, 7, 4)) + '</g>';

// L'orma: una mano grande più che una zampa.
function orma(x, y, k, r, rot = 0) {
  const dito = (bx, by, a, l, g) => { const c = Math.cos(a), s = Math.sin(a), p = (q, t) => [bx + c * q - s * t, by + s * q + c * t]; return curva(irregolare([p(0, -g * 0.8), p(l * 0.55, -g * 0.7), p(l * 0.8, -g), p(l, 0), p(l * 0.8, g), p(l * 0.55, g * 0.7), p(0, g * 0.8)], r, 1.6)) + taglio(...p(l + 6, 0), ...p(l + 40, 3), 4.2); };
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">` + pieno(curva(irregolare([[-34, 88], [-42, 40], [-46, -6], [-34, -30], [0, -38], [34, -28], [46, 4], [38, 48], [26, 92], [-4, 104]], r, 4))
    + dito(-44, 10, -2.65, 46, 10) + dito(-30, -36, -1.9, 58, 10) + dito(-6, -46, -1.62, 66, 10.5) + dito(40, -24, -1.02, 48, 9) + curva([[14, -42], [18, -52], [26, -50], [28, -40]]))
    + segni(tratteggio(-26, -14, -18, 78, 7, 40, 6, 1.8, r)) + '</g>';
}
// Un anello grande, con la riga che si interrompe
const anelloSvg = (x, y, R, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">` + `<path ${INK} fill-rule="evenodd" ${BORDO} d="${curva(irregolare([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [Math.cos(i * 0.6283) * R, Math.sin(i * 0.6283) * R * 0.94]), r, 2))}${curva([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [Math.cos(-i * 0.6283) * R * 0.66, Math.sin(-i * 0.6283) * R * 0.6]))}"/>`
  + segni([...Array(22)].map((_, i) => { if (i > 18) return ''; const a = i * 0.2856, b = a + 0.27, q = R * 0.83; return taglio(Math.cos(a) * q, Math.sin(a) * q * 0.93, Math.cos(b) * q, Math.sin(b) * q * 0.93, R * 0.016, 0); }).join('') + taglio(Math.cos(5.42) * R * 0.83, Math.sin(5.42) * R * 0.77, Math.cos(5.5) * R * 0.95, Math.sin(5.5) * R * 0.88, R * 0.02) + taglio(Math.cos(5.6) * R * 0.74, Math.sin(5.6) * R * 0.68, Math.cos(5.75) * R * 0.86, Math.sin(5.75) * R * 0.8, R * 0.02) + tratteggio(-R * 0.9, -R * 0.2, -R * 0.82, R * 0.36, 4, 10, 2, 1.3, r)) + '</g>';

const bottegaMuri = (r) => fondo() + luce(500, 300, 330, r);
const bottegaTravi = (r) => asse(-60, 18, 1120, 34, r) + asse(150, 40, 26, 620, r) + asse(842, 40, 26, 620, r) + pelle(250, 52, 1.05, r) + pelle(752, 52, 0.9, r) + pelle(330, 52, 0.62, r) + segni(`M668 50L672 50L672 92L668 92Z`, INK) + `<path ${INK} d="M666 88C650 110 656 134 676 134C690 134 696 120 692 110L686 112C688 124 678 128 672 124C662 116 668 102 676 92Z"/>`;
const pavimento = (r) => suolo(508, r, INK, 4) + pieno(rett(-400, 640, 1800, 700)) + segni(tratteggio(-40, 548, 900, 552, 12, 110, 2, 1.6, r) + tratteggio(0, 590, 860, 596, 10, 130, 3, 2, r));

const SCENE = {
  titolo: (r) => strato(0, fondo() + luce(500, 250, 250, r, 6, 0.95))
    + strato(0.12, pieno(canne(-40, 1040, 520, 90, r, 60)))
    + strato(0.3, pieno(ramo(500, 560, -Math.PI / 2 - 0.04, 190, 62, r, 7, [], 0.7).join('')) + pieno(curva([[392, 572], [430, 520], [446, 440], [560, 440], [572, 520], [612, 572]]) + ramo(440, 540, 2.6, 110, 20, r, 3).join('') + ramo(560, 540, 0.5, 110, 20, r, 3).join(''))
      + segni(tratteggio(452, 390, 440, 540, 12, 16, 20, 1.8, r) + tratteggio(532, 400, 548, 540, 10, 14, 18, 1.4, r))
      + segni([...Array(46)].map(() => { const y = 352 + r() * 190, m = 46 + (y - 352) * 0.18, x = 500 + (r() - 0.5) * 2 * m; return chiodo(x, y, x > 500 ? -0.35 : Math.PI + 0.35, 14 + r() * 14, r); }).join('')))
    + strato(0.5, suolo(556, r) + segni(tratteggio(40, 586, 860, 584, 12, 80, 2, 1.6, r)) + figura(HALDEN, 'fermo', 690, 448, 0.4, true))
    + strato(0.9, pieno(canne(-60, 260, 640, 34, r, 190) + canne(760, 1060, 640, 34, r, 190))),

  strada: (r) => strato(0, fondo() + luce(640, 250, 210, r, 6))
    + strato(0.15, albero(80, 470, 110, 11, r) + albero(930, 470, 130, 13, r) + albero(330, 462, 70, 7, r, 4))
    + strato(0.3, suolo(462, r) + casa(640, 470, 1.5, r) + casa(400, 468, 0.8, r, false) + pieno(canne(700, 1000, 470, 40, r, 70)))
    + strato(0.55, segni(taglio(-40, 640, 560, 478, 14, 40) + taglio(330, 660, 650, 478, 14, 30)) + [40, 130, 220, 306].map((x, i) => asse(x, 396 - i * 6, 18, 190, r)).join('') + asse(10, 430, 330, 14, r) + asse(16, 480, 320, 14, r))
    + strato(0.95, pieno(curva([[-80, 640, S], [-80, 260, S], [-30, 250], [10, 300], [26, 420], [40, 660, S]])) + segni(tratteggio(-50, 290, -20, 560, 10, 34, 12, 2, r)) + pieno(canne(760, 1060, 650, 30, r, 170))),

  banco: (r) => strato(0, bottegaMuri(r)) + strato(0.2, bottegaTravi(r)) + strato(0.35, lanterna(560, 150, r) + figura(HALDEN, 'fermo', 250, 112, 1.22))
    + strato(0.6, pavimento(r) + asse(292, 500, 34, 160, r) + asse(806, 500, 34, 160, r) + asse(250, 466, 640, 40, r) + figura(FOSSO, 'terra', 800, 138, 1.06, true) + segni(macchia(620, 486, 13, r, 6) + taglio(618, 486, 622, 560, 5) + taglio(650, 486, 652, 530, 3.5), TINTA))
    + strato(1, pieno(curva([[-80, 660, S], [-80, 470], [0, 452], [84, 478], [100, 660, S]])) + segni(tratteggio(-40, 490, 60, 500, 6, 10, 90, 2, r))),

  // la lampada è per terra: la luce viene dal basso
  arena: (r) => strato(0, fondo() + luce(470, 430, 340, r, 5, 0.86)) + strato(0.2, bottegaTravi(r)) + strato(0.35, `<g transform="rotate(-13 800 450)">${asse(660, 404, 300, 30, r)}${asse(706, 434, 24, 96, r)}</g>`)
    + strato(0.5, pavimento(r) + `<g transform="translate(474 500) rotate(74)">${sagoma([[-13, -34, S], [13, -34, S], [20, -8, S], [16, 16, S], [-16, 16, S], [-20, -8, S]], r, 1)}<path class="fiamma" ${TINTA} d="${curva([[-7, 8], [-8, -6], [0, -24], [8, -6], [7, 8]])}"/></g>`),
  cade: (r) => SCENE.arena(r) + strato(0.6, figura(HALDEN, 'carica', 110, 150, 1.2) + figura(FOSSO, 'carica', 900, 135, 1.25, true) + `<path ${TINTA} d="${macchia(700, 548, 22, r, 8)}"/>`) + SCENE.arenaDavanti(r),
  arenaDavanti: (r) => strato(1, pieno(curva([[-80, 660, S], [-80, 500], [-10, 486], [60, 520], [70, 660, S]]) + curva([[930, 660, S], [940, 540], [1000, 520], [1090, 530], [1090, 660, S]])) + segni(tratteggio(-50, 520, 30, 530, 5, 8, 70, 2, r))),

  brocca: (r) => strato(0, bottegaMuri(r)) + strato(0.2, bottegaTravi(r)) + strato(0.5, asse(-60, 508, 1120, 50, r) + figura(FOSSO, 'beve', 894, 38, 1.58, true))
    + strato(0.75, `<g transform="translate(104 0)">` + sagoma([[128, 548], [104, 470], [122, 412], [150, 386, S], [142, 360, S], [214, 356, S], [210, 386, S], [242, 420], [260, 478], [238, 550]], r, 2) + segni(tratteggio(132, 432, 126, 520, 6, 26, 6, 2, r) + taglio(148, 374, 208, 372, 2)) + `<path ${INK} d="M112 414C54 404 54 494 106 500L108 486C74 478 74 428 114 430Z"/></g>`),

  stretta: (r) => strato(0, bottegaMuri(r)) + strato(0.2, bottegaTravi(r)) + strato(0.45, figura(HALDEN, 'stanco', 210, 40, 1.5)) + strato(0.6, asse(250, 482, 700, 46, r) + asse(306, 520, 36, 160, r) + asse(850, 520, 36, 160, r) + figura(FOSSO, 'terra', 800, 154, 1.06, true)),

  dito: (r, pulito) => strato(0, fondo(CARTA) + segni(tratteggio(20, 30, 20, 610, 34, 960, 8, 2.2, r), INK)) + strato(0.3, pieno(macchia(500, 340, 250, r, 22), TINTA))
    + strato(0.6, `<g transform="rotate(-14 500 320)">` + sagoma([[176, 300], [196, 262, S], [214, 270, S], [226, 240, S], [246, 250, S], [262, 226, S], [320, 222], [390, 246], [450, 250], [520, 228], [590, 222], [660, 244], [706, 288], [708, 334], [670, 372], [590, 394], [520, 388], [450, 378], [380, 392], [320, 412], [268, 414, S], [250, 396, S], [236, 420, S], [214, 392, S], [196, 402, S], [186, 350]], r, 2.5)
      + pieno(tratteggio(280, 226, 640, 226, 26, -20, -26, 2.2, r) + tratteggio(290, 412, 640, 392, 22, -18, 26, 2.2, r))
      + segni(tratteggio(230, 270, 640, 256, 20, 14, 30, 1.9, r) + tratteggio(240, 372, 630, 356, 16, 20, 18, 1.5, r) + taglio(548, 236, 540, 380, 2.2, 9) + taglio(566, 234, 560, 382, 1.7, 9))
      + sagoma([[676, 262, S], [760, 250], [836, 280], [884, 340], [896, 400, S], [850, 372], [780, 352], [700, 356, S], [712, 310]], r, 1.5) + segni(tratteggio(704, 280, 820, 306, 5, 14, 34, 2, r)) + '</g>')
    + (pulito ? segni(tratteggio(330, 300, 360, 420, 6, 60, -8, 2.6, r), INK) : `<g class="tocca">${anelloSvg(402, 348, 92, r, 20)}<path ${TINTA} class="fango" d="${macchia(372, 330, 60, r, 8)}${macchia(440, 390, 46, r, 8)}${macchia(410, 290, 36, r, 6)}"/></g>`),
  ditoPulito: (r) => SCENE.dito(r, true),

  anelli: (r) => strato(0, fondo(CARTA) + segni(tratteggio(20, 30, 20, 610, 34, 960, 8, 2.2, r), INK)) + strato(0.2, pieno(macchia(500, 320, 270, r, 20), TINTA)) + strato(0.45, anelloSvg(352, 318, 144, r, 0)) + strato(0.7, anelloSvg(648, 318, 144, r, 0)),

  brack: (r) => strato(0, fondo() + luce(500, 330, 240, r, 6)) + strato(0.15, albero(120, 480, 130, 12, r) + albero(880, 480, 120, 12, r) + albero(740, 478, 80, 7, r, 4)) + strato(0.4, suolo(478, r) + segni(tratteggio(40, 520, 860, 516, 12, 80, 3, 1.8, r)))
    + strato(0.6, cacciatore(430, 208, 1.0, r, false) + cacciatore(690, 224, 0.94, r, true) + falo(556, 492, 0.5, r)) + strato(0.9, pieno(canne(-60, 220, 650, 26, r, 170) + canne(800, 1060, 650, 26, r, 170))),

  fuoco: (r) => strato(0, fondo() + luce(690, 400, 250, r, 6)) + strato(0.2, finestra(120, 120, 150, 170) + pieno(curva(irregolare([[146, 290, S], [150, 244], [170, 214], [186, 190], [212, 190], [226, 216], [250, 240], [260, 290, S]], r, 4))) + pieno(tratteggio(164, 220, 244, 222, 7, -4, 34, 2, r)) + asse(-60, 18, 1120, 30, r))
    + strato(0.4, sagoma([[560, 506, S], [560, 220, S], [590, 190], [690, 170], [790, 190], [820, 220, S], [820, 506, S], [770, 506, S], [770, 320], [690, 280], [612, 320], [612, 506, S]], r, 3) + segni(tratteggio(574, 240, 574, 480, 8, 26, 3, 2, r) + tratteggio(782, 240, 782, 480, 8, 26, 3, 2, r) + tratteggio(610, 216, 760, 214, 6, 26, 4, 2, r)) + falo(690, 506, 2.0, r))
    + strato(0.6, pavimento(r) + figura(HALDEN, 'stanco', 330, 150, 1.22)),

  orme: (r) => strato(0, fondo(CARTA) + segni(tratteggio(0, 40, 10, 600, 30, 980, 10, 2.4, r) + [...Array(60)].map(() => { const x = r() * 1000, y = r() * 620; return taglio(x, y, x + 20 + r() * 30, y + 3, 1.6); }).join(''), INK)) + strato(0.25, pieno(macchia(640, 330, 210, r, 18), TINTA)) + strato(0.4, orma(640, 350, 2.3, r, 12) + orma(250, 520, 1.5, r, 4))
    + strato(0.7, `<g transform="rotate(-76 330 250)">` + sagoma([[230, 236, S], [240, 226, S], [330, 230, S], [332, 266, S], [240, 270, S], [228, 258, S]], r, 1.5) + sagoma([[334, 228, S], [500, 226, S], [540, 244, S], [500, 266, S], [334, 268, S]], r, 1) + segni(taglio(344, 238, 510, 238, 2.2) + [250, 266, 282, 298, 314].map((x) => taglio(x, 230, x + 5, 266, 1.8)).join('')) + '</g>'),

  morte: (r) => strato(0, fondo() + luce(250, 330, 170, r, 7, 1)) + strato(0.2, asse(150, 120, 24, 400, r) + asse(330, 120, 24, 400, r) + asse(140, 100, 226, 28, r)) + strato(0.45, pavimento(r) + `<g transform="rotate(34 420 470)">${asse(360, 462, 150, 18, r)}</g>`)
    + strato(0.65, sagoma([[420, 560], [440, 508], [500, 482], [590, 470], [690, 474], [770, 496], [850, 506, S], [880, 540, S], [860, 562]], r, 4) + `<path ${TINTA} d="${curva(irregolare([[520, 492, S], [578, 484, S], [584, 530, S], [526, 538, S]], r, 2))}${curva(irregolare([[650, 490, S], [704, 494, S], [698, 540, S], [646, 536, S]], r, 2))}"/>` + segni(tratteggio(460, 516, 820, 520, 14, 10, 26, 1.6, r)) + sagoma([[850, 520], [884, 500], [902, 520], [900, 562, S], [852, 562, S]], r, 1)),

  palude: (r) => strato(0, fondo(CARTA) + segni(tratteggio(0, 24, 0, 300, 26, 1000, 2, 1.5, r), INK)) + strato(0.06, pieno(curva([[480, 90], [540, 70], [600, 96], [618, 152], [590, 206], [534, 220], [484, 198], [462, 144]]), TINTA))
    + strato(0.15, [60, 190, 330, 470, 620, 760, 900].map((x) => albero(x + r() * 40, 370, 46 + r() * 34, 4, r, 4)).join('') + suolo(368, r, INK, 6)) + strato(0.3, suolo(392, r, CARTA, 6) + segni(tratteggio(-20, 410, -20, 600, 14, 1040, 3, 2.6, r), INK) + albero(180, 470, 130, 15, r, 5) + albero(820, 486, 150, 17, r, 5) + pieno(curva([[120, 476], [180, 462], [250, 478], [180, 490]]) + curva([[740, 492], [820, 476], [900, 494], [820, 506]])))
    + strato(0.55, `<g transform="translate(430 452)">` + sagoma([[0, 34], [-30, 0, S], [40, 14], [150, 16], [220, -6, S], [196, 36], [100, 48]], r, 2) + segni(taglio(0, 18, 180, 20, 1.6) + taglio(10, 30, 170, 32, 1.2)) + '</g>') + strato(0.95, pieno(canne(-60, 330, 650, 46, r, 210) + canne(700, 1060, 650, 46, r, 210))),

  hask: (r) => strato(0, fondo() + luce(500, 400, 190, r, 7, 0.5)) + strato(0.2, pieno(ramo(500, 430, -Math.PI / 2, 88, 22, r, 6, [], 0.6).join('')) + segni([...Array(22)].map(() => { const y = 348 + r() * 74, d = r() > 0.5 ? 1 : -1; return chiodo(500 + d * r() * 14, y, d > 0 ? -0.3 : Math.PI + 0.3, 7, r); }).join('')))
    + strato(0.35, casa(330, 452, 0.9, r) + casa(420, 440, 0.7, r) + casa(600, 444, 0.8, r) + casa(700, 456, 0.95, r) + suolo(446, r) + segni(tratteggio(120, 480, 820, 478, 10, 90, 2, 1.6, r)))
    + strato(0.5, [[110, 500], [290, 540], [500, 556], [716, 540], [896, 500]].map(([x, y]) => luce(x, y - 26, 46, r, 2, 0.8) + falo(x, y, 0.9, r)).join('')) + strato(0.95, pieno(canne(-60, 1060, 660, 60, r, 90))),
};

// I Brack: figure ferme, bastano per una scena sola
function cacciatore(x, y, k, r, specchio) {
  return `<g transform="translate(${x} ${y}) scale(${specchio ? -k : k} ${k})">`
    + sagoma([[-34, 130, S], [-24, 130, S], [44, -60, S], [38, -64, S]], r, 1) + sagoma([[38, -58, S], [50, -100, S], [62, -54, S], [48, -62, S]], r, 1)
    + sagoma([[-26, 284, S], [-30, 180], [-40, 120], [-30, 70], [-8, 52], [18, 56], [34, 84], [40, 130], [34, 200], [36, 270], [56, 284, S], [10, 284, S], [4, 210], [-2, 284, S]], r, 2) + segni(tratteggio(-28, 84, -26, 180, 8, 14, 5, 1.6, r) + taglio(-38, 134, 38, 130, 1.8, 3) + taglio(6, 60, 12, 130, 1.4))
    + sagoma([[-14, 56], [-20, 30], [-46, 18, S], [-18, 12], [-10, -14], [14, -16], [24, 8], [48, 18, S], [26, 24], [30, 36, S], [24, 42], [20, 56]], r, 1) + `<path ${CARTA} d="${curva([[8, 24, S], [25, 24, S], [29.5, 36, S], [23, 40], [12, 42]])}"/>` + segni(taglio(13, 29, 20, 29.5, 1.5), INK)
    + sagoma([[-18, 78], [4, 74], [16, 104], [34, 118], [30, 130], [0, 126], [-16, 104]], r, 1) + segni(tratteggio(-8, 86, 6, 112, 4, 10, 3, 1.3, r)) + '</g>';
}

function disegnaScena(nome, seme = 11) { // le scene non tremano: solo le figure dentro lo fanno
  return SCENE[nome](caso(seme + nome.length * 31));
}
