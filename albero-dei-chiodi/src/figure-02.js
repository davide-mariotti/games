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
