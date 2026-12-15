// Libro primo, capitolo 1: la struttura. I testi stanno in testi.it.js, con gli stessi numeri e le scelte nello stesso ordine.
// se: condizione per vedere la scelta. talento: senza, la scelta si vede ma non si può fare. fa: effetti. bestia: usa la parte che non dovresti avere.
window.LIBRO = {
  talenti: ['passo', 'lacci', 'fiuto', 'sentieri', 'conciata', 'mano', 'testa', 'olio', 'parola', 'ferri'],
  oggetti: { gancio: 'armi', coltello: 'armi', razione: 'zaino', unguento: 'zaino', pelle: 'zaino', anello: 'cimeli', anello2: 'cimeli', bottone: 'cimeli' },
  nemici: { fosso: { attacco: 17, vita: 22 }, sverre: { attacco: 15, vita: 12 } },
  sezioni: {
    // I Brack e la bestia
    1: { scena: 'banco', scelte: [{ vai: 26, fa: { rami: -8 } }, { vai: 203, fa: { rami: -10 } }, { vai: 88, talento: 'parola', fa: { rami: -6 } }, { vai: 140, talento: 'ferri', fa: { rami: -7 } }] },
    88: { scena: 'banco', fa: { segni: ['bugia'] }, scelte: [{ vai: 26 }] },
    140: { scena: 'morso', giorno: true, fa: { segni: ['morso'] }, scelte: [{ vai: 26 }] },
    203: { scena: 'bottiglia', fa: { segni: ['bottiglia'] }, scelte: [{ vai: 26 }] },
    26: { scena: 'banco', scelte: [{ vai: 22 }, { vai: 9 }, { vai: 157, talento: 'lacci' }] },
    // La combatti
    22: { scena: 'cade', scontro: { nemico: 'fosso', buio: true, bonus: [{ se: 'fiuto', nome: 'fiuto', n: 1 }], vinci: 118, perdi: 66 }, scelte: [{ vai: 245, talento: 'olio' }, { vai: 311, bestia: true }] },
    245: { scena: 'fiamme', scontro: { nemico: 'fosso', vita: 16, bonus: [{ se: 'fiuto', nome: 'fiuto', n: 1 }, { nome: 'olio', n: 2 }], vinci: 118, perdi: 66 } },
    311: { scena: 'buio', fa: { ruggine: 1 }, scontro: { nemico: 'fosso', spenta: true, bonus: [{ se: 'fiuto', nome: 'fiuto', n: 1 }, { nome: 'orecchie', n: 3 }], vinci: 118, perdi: 66 } },
    118: { scena: 'terra', scelte: [{ vai: 40 }] },
    66: { scena: 'morte', fine: 'morte' },
    // La tieni
    9: { scena: 'stretta', scelte: [{ vai: 17 }, { vai: 31 }, { vai: 274, talento: 'parola' }] },
    274: { scena: 'stretta', scelte: [{ vai: 17 }, { vai: 31 }] },
    157: { scena: 'nodo', giorno: true, scelte: [{ vai: 17 }, { vai: 31 }] },
    17: { scena: 'brocca', fa: { segni: ['acqua'] }, scelte: [{ vai: 40 }] },
    31: { scena: [['#157', 'nodo'], 'guanto'], giorno: true, fa: { segni: ['stretta'] }, scelte: [{ vai: 40 }] },
    // Lo stomaco
    40: { scena: 'dito', giorno: true, gesto: { nome: 'lava', volte: 3, scena: 'anelli' }, fa: { prendi: ['anello2', 'bottone'] }, scelte: [{ vai: 130 }, { vai: 292, talento: 'sentieri' }, { vai: 95, talento: 'ferri' }] },
    292: { scena: 'segno', giorno: true, fa: { segni: ['mezzosegno'] }, scelte: [{ vai: 130 }, { vai: 95, se: 'ferri&!#95' }] },
    95: { scena: 'ditoPulito', giorno: true, fa: { segni: ['ditovecchio'] }, scelte: [{ vai: 130 }, { vai: 292, se: 'sentieri&!#292' }] },
    130: { scena: 'banco', scelte: [{ vai: 176 }, { vai: 219 }] },
    176: { scena: 'telaio', fa: { prendi: ['pelle'], segni: ['secchi'] }, scelte: [{ vai: 53 }] },
    219: { scena: 'fossa', fa: { segni: ['sepolta'] }, scelte: [{ vai: 53 }] },
    // I Brack tornano
    53: { scena: 'porta', scelte: [{ vai: 210 }, { vai: 148 }, { vai: 336 }] },
    336: { scena: 'portaBuia', fa: { se: 'bottiglia', segni: ['avviso'] }, scelte: [{ vai: 58 }] },
    148: { scena: 'porta', prova: { soglia: 6, bonus: [{ se: 'parola', nome: 'parola', n: 3 }, { se: 'bottiglia', nome: 'bottiglia', n: 2 }], riesci: 172, fallisci: 221 } },
    172: { scena: 'brack', scelte: [{ vai: 58 }, { vai: 347, talento: 'passo' }] },
    210: { scena: 'porta', scelte: [{ vai: 60, fa: { rami: 20 } }, { vai: 221 }, { vai: 183, talento: 'parola' }] },
    183: { scena: 'porta', fa: { segni: ['capitano'] }, scelte: [{ vai: 60, fa: { rami: 35 } }, { vai: 221 }] },
    60: { scena: 'brack', fa: { lascia: ['anello2'], segni: ['venduto'] }, scelte: [{ vai: 58 }] },
    221: { scena: 'porta', scelte: [{ vai: 60, fa: { rami: 20 } }, { vai: 300 }, { vai: 264, talento: 'mano' }] },
    300: { scena: 'brack', scontro: { nemico: 'sverre', zuffa: true, bonus: [{ se: 'fiuto', nome: 'fiuto', n: 1 }], vinci: 264, perdi: 381 } },
    381: { scena: 'brack', fa: { lascia: ['anello2'], rami: 5, segni: ['rubato'] }, scelte: [{ vai: 58 }] },
    264: { scena: 'brack', scelte: [{ vai: 58 }, { vai: 347, talento: 'passo' }] },
    347: { scena: 'siepe', fa: { segni: ['capitano'] }, scelte: [{ vai: 58 }] },
    // La notte
    58: { scena: 'fuoco', fa: { mangia: true }, scelte: [{ vai: 77 }, { vai: 104 }, { vai: 318 }, { vai: 239, se: 'anello2', bestia: true }, { vai: 362, talento: 'fiuto' }] },
    104: { scena: 'mano', giorno: true, gesto: { nome: 'tira', volte: 3 }, fa: { vita: -2, segni: ['tirato'] }, scelte: [{ vai: 77 }] },
    239: { scena: 'volto', fa: [{ segni: ['risata'] }, { se: '!testa', ruggine: 1 }], scelte: [{ vai: 77 }] },
    318: { scena: 'notte', scelte: [{ vai: 255 }, { vai: 77 }, { vai: 129, talento: 'passo' }] },
    255: { scena: 'legnaia', fa: { segni: ['legna'] }, scelte: [{ vai: 77 }] },
    129: { scena: 'spalle', fa: { segni: ['vista'] }, scelte: [{ vai: 77 }] },
    362: { scena: 'fienile', fa: { ricorda: ['fienile'] }, scelte: [{ vai: 77 }] },
    77: { scena: 'sogno', giorno: true, gesto: { nome: 'passi', volte: 4 }, fa: { se: '!testa', ruggine: 1 }, scelte: [{ vai: 71 }] },
    // La mattina
    71: { scena: 'orme', giorno: true, scelte: [{ vai: 346 }, { vai: 346, fa: { segni: ['cancellate'] } }, { vai: 250, talento: 'sentieri' }, { vai: 389, se: 'ruggine>=4', bestia: true }] },
    250: { scena: 'canneto', giorno: true, fa: { segni: ['fuochi'] }, scelte: [{ vai: 346 }, { vai: 346, fa: { segni: ['cancellate'] } }] },
    389: { scena: 'orme', giorno: true, fa: { segni: ['odore'] }, scelte: [{ vai: 346 }, { vai: 346, fa: { segni: ['cancellate'] } }] },
    346: { scena: 'pell', giorno: true, scelte: [{ vai: 33 }, { vai: 285, se: 'anello2' }, { vai: 199 }] },
    33: { scena: 'piatti', giorno: true, fa: { segni: ['trepiatti'] }, scelte: [{ vai: 199 }] },
    285: { scena: 'anelli', giorno: true, fa: { segni: ['dorran'] }, scelte: [{ vai: 199 }] },
    199: { scena: 'mattina', giorno: true, fine: 'capitolo' },
  },
};
// I numeri nelle scelte si scrivono come numeri, ma le chiavi sono testo: qui si allineano una volta sola
for (const s of Object.values(window.LIBRO.sezioni)) {
  for (const c of s.scelte || []) c.vai = String(c.vai);
  for (const [o, k] of [[s.scontro, 'vinci'], [s.scontro, 'perdi'], [s.prova, 'riesci'], [s.prova, 'fallisci']]) if (o) o[k] = String(o[k]);
}
