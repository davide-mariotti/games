// Il prologo del secondo libro: dove eravamo rimasti e cosa c'è da fare. Più le bestie nuove, che vanno messe nell'arena.
Object.assign(LIBRO.sezioni, {
  p1: { scena: 'indietro', scelte: [{ vai: 'p2' }], cintura: true },
  p2: { scena: 'salita', gesto: { nome: 'salita', volte: 4, suono: 'passo' }, finisce: true, cintura: true, scelte: [{ vai: 'rapporto' }] },
});
Object.assign(TESTI.sezioni, TESTI.prologo);
Object.assign(AVVERSARI, { lupo: [LUPO, 900, 163, 1.15], eco: [ECO, 900, 133, 1.25], orsa: [ORSA, 960, 60, 1.5], portatore: [TIRATORE, 940, 40, 1.56], guardia: [GUARDIA, 920, 120, 1.3], sentinella: [SENTINELLA, 930, 72, 1.44], pugno: [PUGNO, 950, 90, 1.38] });
