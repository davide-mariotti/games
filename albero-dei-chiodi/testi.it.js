// Tutti i testi del prototipo. Per un'altra lingua basta un file uguale con i testi tradotti.
window.TESTI = {
  "interfaccia": {
    "titolo": "L'Albero dei Chiodi", "sottotitolo": "Libro primo. Cinque fuochi", "assaggio": "Assaggio del primo capitolo",
    "inizia": "Comincia", "nome": "Come ti chiami?", "nomeAiuto": "Al massimo 12 lettere. L'aspetto non si sceglie: il naso è quello che è.", "avanti": "Avanti",
    "attacco": "Attacco", "vita": "Vita", "rami": "Rami", "suoniOn": "Suoni: sì", "suoniOff": "Suoni: no",
    "tiraAttacco": "Quanto picchi", "tiraAttaccoTesto": "Un tiro di dado, più dieci. Lo zero vale dieci, come in tutte le osterie oneste.",
    "tiraVita": "Quanto reggi", "tiraVitaTesto": "Un altro tiro, più venti. È la Vita: quando finisce si ricomincia il libro da capo.",
    "dado": "Lancia il dado: trascinalo o toccalo", "dadoFermo": "Esce {n}", "aLeggere": "Apri il libro", "lava": "Lava l'anello", "lavaImmagine": "Puoi anche toccarlo nel disegno.",
    "vinto": "La bestia è a terra", "perso": "Non ti rialzi", "continua": "Volta pagina", "ricomincia": "Ricomincia il libro", "daCapo": "Un altro personaggio", "fretta": "Tocca la scena per fare prima", "nemico": "Bestia di fosso"
  },
  "rapporto": {
    "intestazione": "Al capitano Rauk, dalla vedetta Joss. Primo giorno a Hask.",
    "text": "Ho trovato il soggetto. Abita in fondo al paese, dove finisce la strada e comincia l'odore. In giornata ha comprato due pecore malate (il venditore le dava per sane), ha litigato con un cane e ha perso. La sera parla da solo davanti al fuoco; stavolta di stivali.\n\nA questo proposito: i miei fanno acqua dal secondo giorno di marcia. Ne chiedo un paio.\n\nDormo in un fienile. Ho l'impressione che qualcun altro, qui fuori, lo stia guardando."
  },
  "sezioni": {
    "1": { "scena": "banco", "notte": true,
      "text": "I Brack ti scaricano la bestia sul banco che è già buio e vogliono dodici rami. Ne vale sette, forse otto se il grasso è pulito, e lo sanno anche loro, perché il più giovane guarda il soffitto mentre l'altro parla. È una bestia di fosso, una femmina, lunga quanto una barca da anguille e con lo stesso odore (di legno marcio, dico, e di corda bagnata). Ha un taglio sul collo che i Brack giurano di aver fatto con lo spiedo. Uno spiedo con i denti, a guardare il taglio.\n\nPaghi otto. Ti chiedono da bere e gli dai l'acqua.\n\nQuando se ne sono andati metti il grembiule, affili il coltello col manico rifatto e cominci dalla pancia, come fai sempre. Al secondo palmo la bestia tira su la testa e ti guarda.",
      "scelte": [{ "testo": "Prendi il gancio e la inchiodi al banco", "vai": "22" }, { "testo": "Le tieni ferma la testa con le mani", "vai": "9" }] },
    "22": { "scena": "banco", "notte": true, "scontro": { "attacco": 17, "vita": 22, "vinci": "40", "perdi": "66" },
      "text": "Il gancio sta dove sta sempre, appeso al trave, e lo trovi senza guardare. La bestia però è più svelta di te. (Quasi tutti sono più svelti di te, ma pochi hanno quei denti.) Rotola giù dal banco con la pancia aperta e si porta dietro la lampada, lo sgabello e otto rami di lavoro." },
    "9": { "scena": "stretta", "notte": true,
      "text": "Le metti una mano sotto la mandibola e l'altra dietro il collo, come si fa coi vitelli quando ormai c'è solo da aspettare. Potrebbe staccarti tre dita. Ci pensa, anche: senti i denti che si appoggiano sul guanto e restano lì.\n\nPoi dice una parola.\n\nLa dice male, con una bocca che per le parole va malissimo, e tu dopo giurerai di aver capito «acqua». Da fuori si è sentito altro, ma di questo ti parlo un'altra volta.",
      "scelte": [{ "testo": "Le dai da bere", "vai": "17" }, { "testo": "Stringi finché smette", "vai": "31" }] },
    "17": { "scena": "brocca", "notte": true,
      "text": "C'è ancora la brocca dei Brack. Gliene versi un po' sulla lingua e il resto finisce sul pavimento. Beve come beve la gente: a sorsi, con gli occhi chiusi. Le sue mani (zampe, tu hai sempre detto zampe) smettono di grattare il legno.\n\nCi mette poco. La brocca la lasci lì per terra tutta la notte, e tu di solito sei uno che rimette le cose a posto.",
      "scelte": [{ "testo": "Riprendi il coltello", "vai": "40" }] },
    "31": { "scena": "stretta", "notte": true,
      "text": "Stringi. È il tuo mestiere e lo fai in fretta, che è l'unica gentilezza che si può fare a quel punto. Quando lasci andare hai i segni dei suoi denti sul guanto, tutti in fila, e nessuno che abbia passato il cuoio.\n\nLo guardi un bel po', quel guanto.",
      "scelte": [{ "testo": "Riprendi il coltello", "vai": "40" }] },
    "40": { "scena": "dito", "notte": false, "lava": true,
      "text": "Riappendi la lampada, raddrizzi quello che c'è da raddrizzare e torni alla pancia, perché otto rami sono otto rami. Nello stomaco trovi del fango; due rane intere; mezza tavola di barca (di che barca, non chiederlo a me); un bottone d'osso. E un dito.\n\nÈ grosso come il tuo polso, pelo grigio, un'unghia che pare un cucchiaio. Un bel dito, se posso dirlo. Una bestia ne ha morsa un'altra: capita. Quello che nessuno ha mai visto, in dodici anni di pance aperte, è una bestia con l'anello.",
      "dopo": "Ferro nero, pesante. Una riga sottile gira tutto intorno e in un punto salta, come se chi la incideva avesse starnutito.\n\nPoi ti guardi la mano sinistra: stessa riga, stesso starnuto.",
      "scelte": [{ "testo": "Corri dietro ai Brack e glielo mostri", "vai": "53" }, { "testo": "Te lo metti in tasca e chiudi la porta", "vai": "58" }] },
    "53": { "scena": "brack", "notte": true,
      "text": "I Brack sono ancora sulla strada, fermi a dividersi gli otto rami, che in due fa quattro a testa e loro ci stanno mettendo parecchio. Gli mostri l'anello. Il vecchio dice che è ferraccio. Sverre, il giovane, smette di contare.\n\n«Venti rami» dice.\n\nPer del ferraccio. Suo fratello gli tira una gomitata e Sverre si corregge: diciotto.",
      "scelte": [{ "testo": "Glielo vendi, ma a venti", "vai": "60", "rami": 20 }, { "testo": "Dici che ci pensi e torni a casa", "vai": "58" }] },
    "60": { "scena": "brack", "notte": true,
      "text": "Te ne fai dare venti, perché ormai l'ha detto. Sverre si infila l'anello in tasca con due dita, come si prende una cosa che scotta, e i Brack ripartono col buio: loro, che col buio non vanno neanche al pozzo.\n\nRientri. Il tuo ce l'hai ancora al dito, e per la prima volta da quando ti conosco provi a toglierlo. Non viene.",
      "scelte": [{ "testo": "Vai a dormire", "vai": "71" }] },
    "58": { "scena": "fuoco", "notte": true,
      "text": "Accendi il fuoco e gli parli, come tutte le sere. Al fuoco racconti che sei di Nerrin e che l'anello l'hai comprato a una fiera. O te l'ha dato tua madre; l'anno scorso era ancora un'altra storia. Stasera ci provi tre volte, e tutte e tre le volte ti fermi nel punto in cui qualcuno te lo infila al dito.\n\nFuori, dalla parte della palude, qualcosa di pesante cambia appoggio. Poi sta fermo.",
      "scelte": [{ "testo": "Vai a dormire", "vai": "71" }] },
    "66": { "scena": "morte", "notte": true, "fine": "morte",
      "text": "Da fuori non è stata una bella cosa da sentire: la lampada si è spenta quasi subito, il resto è durato poco. La porta era chiusa col paletto, e il paletto l'ho rotto io (domani qualcuno si chiederà come, visto che era di quercia).\n\nLei se n'era già andata dalla finestra. Ti ho messo addosso il giaccone, quello con le toppe, e ho aspettato che facesse chiaro. Hask avrà un altro scuoiatore entro la settimana, più bravo di te a trattare, immagino; con le bestie, vedremo." },
    "71": { "scena": "orme", "notte": false, "fine": "assaggio",
      "text": "La mattina dopo, davanti alla porta, ci sono delle orme: grandi, profonde, girate verso casa tua, di qualcuno che è rimasto lì parecchio e ha cambiato appoggio tre o quattro volte. Le misuri col coltello (quello col manico rifatto, sempre lui), che è il tuo modo di contare. Poi conti anche le dita, perché c'è qualcosa che non ti torna.\n\nQuattro. E in mezzo, dove andrebbe il quinto, un buchetto tondo." }
  },
  "commenti": {
    "forte": ["Questa l'hanno sentita fino alla locanda.", "Il gancio entra e tu tiri. È un mestiere, in fondo.", "Ecco. Così si fa, e nessuno che ti guardi."],
    "bene": ["La prendi di striscio, e lei se la prende a male.", "La prendi bassa, dove non se l'aspettava.", "Colpisci dove il pelo è rado. Anni di pratica."],
    "pari": ["Vi fate male tutti e due, con grande impegno.", "Lei morde, tu tiri. Il pavimento era pulito, stamattina.", "Nessuno dei due ha voglia di smettere per primo."],
    "male": ["Denti nel giaccone, e sotto il giaccone ci sei tu.", "Ti sbatte contro il banco. Il banco regge.", "Questa faceva male anche solo a sentirla."],
    "nulla": ["Ferro contro denti, e tutti restano dov'erano.", "Vi girate intorno come due che si devono dei soldi."]
  }
};
