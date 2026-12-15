// Tutti i testi. Per un'altra lingua basta un file uguale con i testi tradotti. Un paragrafo che comincia con [condizione] si vede solo se è vera.
window.TESTI = {
  "interfaccia": {
    "titolo": "L'Albero dei Chiodi",
    "sottotitolo": "Libro primo. Cinque fuochi",
    "inizia": "Comincia",
    "riprendi": "Riprendi con {nome}",
    "sostituisce": "Se cominci con un altro personaggio, la partita di {nome} va persa.",
    "nome": "Come ti chiami?",
    "nomeAiuto": "Al massimo 12 lettere. L'aspetto non si sceglie: il naso è quello che è.",
    "avanti": "Avanti",
    "attacco": "Attacco",
    "vita": "Vita",
    "rami": "Rami",
    "ruggine": "Ruggine",
    "suoniOn": "Suoni: sì",
    "suoniOff": "Suoni: no",
    "tiraAttacco": "Quanto picchi",
    "tiraAttaccoTesto": "Un tiro di dado, più dieci. Lo zero vale dieci, come in tutte le osterie oneste.",
    "tiraVita": "Quanto reggi",
    "tiraVitaTesto": "Un altro tiro, più venti. È la Vita: quando finisce si ricomincia il libro da capo.",
    "talenti": "Cosa sai fare",
    "talentiTesto": "Dodici anni di mestiere insegnano parecchio. Scegline cinque: gli altri arrivano con i prossimi libri, se ci arrivi tu.",
    "talentiMancano": "Ne mancano {n}",
    "talentiFatto": "Questi cinque",
    "dado": "Lancia il dado: trascinalo o toccalo",
    "aLeggere": "Apri il libro",
    "toccaImmagine": "Puoi anche toccare il disegno.",
    "vinto": "È a terra.",
    "perso": "Non ti rialzi.",
    "persoZuffa": "A terra ci finisci tu.",
    "continua": "Volta pagina",
    "ricomincia": "Ricomincia il libro",
    "daCapo": "Un altro personaggio",
    "fretta": "Tocca la scena per fare prima",
    "contro": "{nome}: Attacco {a}, Vita {v}",
    "controZuffa": "{nome}: Attacco {a}. Niente ferri: si perde il fiato, e solo un terzo diventa Vita",
    "fiato": "Fiato",
    "tuoAttacco": "Il tuo Attacco: {tot}",
    "combatti": "Combatti",
    "prova": "Serve almeno {n}",
    "provaRiuscita": "{tot}: ti è andata bene",
    "provaFallita": "{tot}: non basta",
    "lampadaSpenta": "La lampada si spegne.",
    "scheda": "Scheda",
    "chiudi": "Chiudi",
    "armi": "In mano",
    "zaino": "Zaino ({n} su 8)",
    "cimeli": "Addosso",
    "ricordano": "Chi si ricorda di te",
    "nessuno": "Per ora nessuno.",
    "usa": "Usa",
    "pensaci": "Pensaci: Ruggine −2",
    "pensatoGia": "Ci hai già pensato",
    "ruggineAiuto": "A dieci non torni più indietro.",
    "bestia": "da bestia",
    "serve": "serve {nome}",
    "costa": "{n} rami, ne hai {ho}",
    "avvisi": { "vita": "Vita {n}", "rami": "Rami {n}", "ruggine": "Ruggine {n}", "prendi": "Prendi: {x}", "lascia": "Non hai più: {x}", "pieno": "Lo zaino è pieno: {x} resta lì", "mangia": "Mangi una razione", "coniglio": "Nei lacci c'era un coniglio: la razione resta nello zaino", "ricorda": "Si ricorderà di te: {x}", "segno": "{x}", "dimentica": "Non si ricorda più di te: {x}" },
    "capitoloDopo": "Volta pagina: il capitolo dopo",
    "nonAncora": "Il prossimo capitolo è ancora sul banco. La partita resta salvata qui: quando esce riparti da questo punto, con la stessa scheda.",
    "fuochi": "Fuochi accesi: {n} su 5",
    "posa": "Lascia",
    "raccogli": "Prendi",
    "terra": "Per terra",
    "taccuino": "Quello che hai messo insieme",
    "vuoto": "Ancora niente che stia in piedi.",
    "cerca": "Guarda bene il disegno e tocca quello che non ti torna.",
    "guarda": "Non vedi altro? Fatti aiutare ({n})",
    "tieni": "Tieni premuto",
    "molla": "Molli",
    "tenuto": "Hai tenuto",
    "colpisci": "Colpisci quando il martello passa in mezzo",
    "colpoBuono": "Dritto. Ne mancano {n}.",
    "pollice": "Il pollice. Il tuo.",
    "rispondi": "Cosa rispondi?",
    "tentativi": "Puoi provarci ancora {n} volte.",
    "dillo": "Dici così",
    "scappa": "Scappi",
    "come": "Come combatti",
    "modi": { "picchia": ["Picchi", "come sempre"], "rischia": ["Rischi", "dai di più, prendi di più"], "coperto": ["Ti copri", "dai meno, prendi la metà"] }
  },
  "talenti": {
    "passo": ["Passo leggero", "Arrivi dove gli altri ti sentirebbero."],
    "lacci": ["Lacci", "Nodi, trappole e cena: quando c'è da mangiare non consumi razioni."],
    "fiuto": ["Fiuto", "Senti gli agguati e chi si nasconde. +1 Attacco quando te l'aspettavi."],
    "sentieri": ["Sentieri vecchi", "Leggi strade, tracce e scritte che gli altri hanno dimenticato."],
    "conciata": ["Pelle conciata", "+1 Vita a ogni sezione senza scontri."],
    "mano": ["Mano da macello", "+2 Attacco, se hai un ferro in mano."],
    "testa": ["Testa dura", "Incubi e richiami ti scivolano via, e la Ruggine sale di meno."],
    "olio": ["Grasso e fuoco", "Sai cosa brucia, e quanto. +2 Attacco dove c'è da bruciare."],
    "parola": ["Parola buona", "Contratti, convinci, calmi gli animali. Con la gente va a giorni."],
    "ferri": ["Ferri del mestiere", "Serrature, trappole, corpi: sai come sono fatti dentro."]
  },
  "oggetti": {
    "gancio": ["Gancio da macello", "Ha retto buoi."],
    "coltello": ["Coltello", "Il manico l'hai rifatto tre volte."],
    "razione": ["Razione", "Pane nero e lardo. Si mangia quando lo dice il libro."],
    "unguento": ["Grasso di tasso", "Ridà 5 Vita. Puzza quanto serve."],
    "pelle": ["Pelle di bestia di fosso", "Intera. Vale dodici rami, a trovare chi compra."],
    "anello": ["Il tuo anello", "Ferro nero, mano sinistra. Non viene via."],
    "anello2": ["L'altro anello", "Uguale al tuo. Era nello stomaco di una bestia."],
    "bottone": ["Bottone d'osso", "Quattro buchi, uno scheggiato."],
    "corda": ["Corda", "Dieci braccia. Tiene un vitello."],
    "fiasco": ["Fiasco d'olio", "Da lampada. Brucia anche senza."],
    "tappi": ["Cera", "Due pezzi, uno per orecchio."],
    "azzurro": ["Vestito azzurro", "Da ragazza, con le maniche giuste. Sa di sapone."]
  },
  "persone": {
    "fienile": ["Il ragazzo del fienile", "Non sai come si chiama. Ha lavato la scodella."],
    "grette": ["Grette", "Le hai riportato un bottone."],
    "dorran": ["Dorran", "Gli hai fatto la punta a un chiodo."],
    "pell": ["Pell", "Ti ha fatto vedere una cosa che non sa nemmeno suo padre."],
    "sverre": ["Sverre", "Sei l'unico che gli ha chiesto cosa vuole fare."],
    "bram": ["Bram", "Avete passato la notte sullo stesso ceppo."],
    "odo": ["Odo", "Si è tolto un tappo, per sentirti."]
  },
  "altro": {
    "orecchie": "A occhi chiusi",
    "bottiglia": "Sverre ha bevuto da te",
    "affilato": "Gancio affilato",
    "presto": "Sei partito subito"
  },
  "nemici": {
    "fosso": "Bestia di fosso",
    "sverre": "Sverre Brack",
    "cane": "Cane annegato",
    "capo": "Il capobranco"
  },
  "gesti": {
    "lava": ["Lava l'anello", "Strofina ancora", "Ancora un po'"],
    "tira": ["Tira", "Tira più forte", "Ancora"],
    "passi": ["Fai il primo passo", "Il secondo", "Il terzo", "Il quarto"],
    "soffia": ["Tira giù il mantice", "Ancora", "Più svelto", "Un'altra volta"],
    "affila": ["Appoggi il gancio alla mola", "Lo giri", "L'altro lato"],
    "canta": ["«Acqua chiara, acqua scura»", "«gira il lino dove giro io»", "«chi lo gira per paura»", "«resta a letto al posto mio»"],
    "accendi": ["Batti l'acciarino", "Ancora", "Ci soffi sopra", "Metti il ceppo"]
  },
  "taccuino": {
    "acqua": "La bestia ha detto una parola prima di morire. Tu hai capito «acqua».",
    "morso": "Sul collo aveva un morso, largo quanto il tuo avambraccio. Non uno spiedo.",
    "bottiglia": "I Brack l'hanno trovata già mezza morta al guado vecchio.",
    "secchi": "La bestia aveva un buco nell'orecchio, di quelli da orecchino.",
    "mezzosegno": "La scritta sul tuo anello e quella sull'altro sono due metà della stessa.",
    "ditovecchio": "L'anello è finito su quel dito quando il dito era molto più piccolo.",
    "capitano": "Al passo c'è un capitano che paga quaranta rami il ferro con quella riga.",
    "avviso": "Sverre dice di non far vedere l'anello a nessuno.",
    "trepiatti": "Al mulino sono in due e Wim apparecchia per tre.",
    "dorran": "Pell dice che l'anello è ferro da chiodo. L'ha imparato da Dorran, il fabbro.",
    "fuochi": "La Zitta passa in mezzo ai fuochi. Le altre bestie li girano alla larga.",
    "vista": "La Zitta guarda casa tua, di notte, e si tiene una zampa.",
    "risata": "Stringendo l'altro anello hai sentito qualcuno che parlava, e tu che ridevi.",
    "veglia": "Ogni autunno tre della Veglia dormono a Hask una notte e ripartono con una cosa piccola.",
    "registro": "Il registro della locanda segna tre della Veglia ogni autunno, per trenta autunni.",
    "vestito": "Al mulino c'è un vestito da ragazza che Wim non ha mai comprato.",
    "serie": "Il bottone d'osso è il sesto di una serie che Grette tiene in una scatola.",
    "cappotto": "Grette dice di non aver mai conosciuto sua madre. Poi racconta come contava i bottoni.",
    "canto": "Da una settimana, di notte, qualcuno canta dalla parte dell'Argine. A Bram piace.",
    "verso": "La canzone dell'Argine comincia così: «Acqua chiara, acqua scura, gira il lino dove giro io».",
    "canzone": "«Acqua chiara, acqua scura, gira il lino dove giro io; chi lo gira per paura resta a letto al posto mio.»",
    "nerrin": "Gli anelli come il tuo si fanno a Nerrin, con l'avanzo di due chiodi: due persone. Chi li ha fatti aveva l'incudine crepata.",
    "goccia": "Un segno che qualcuno ha dimenticato: una goccia con due tacche sotto.",
    "trenta": "Nel libro di Dorran ci sono trenta segni senza nome.",
    "tuochiodo": "Il tuo chiodo, a Hask, non si trova. Nessuno si ricorda di averlo fatto o piantato.",
    "liscio": "Ogni autunno Ulla ordina a Dorran un chiodo liscio, senza segno. Di riserva, dice.",
    "tenaglie": "Alla fucina ci sono delle tenaglie che nessuno ha mai reclamato. In mano ti stanno bene.",
    "stipite": "Sullo stipite del mulino ci sono le altezze di due figli. Wim ne ha uno.",
    "lenzuolo": "Di notte qualcuno riporta al mulino il bucato, lavato e piegato in quattro.",
    "magazzino": "Wim ha in casa una camera da ragazza e dice che è il magazzino. Non sta mentendo.",
    "torto": "Chi strizza quelle lenzuola ha braccia per quattro, e le gira sempre dalla stessa parte.",
    "donna": "Ulla ha tenuto in mano l'altro anello e ha riso. «Parlava tanto, questa.»",
    "buco": "Sull'albero c'è un buco fresco. Fino a quest'autunno ci stava un chiodo.",
    "buchi": "Ventinove buchi vecchi e uno nuovo, tutti alla stessa altezza.",
    "pozzo": "Dietro l'albero c'è un pozzo, col catenaccio unto di fresco. Ulla dice che ci tiene le mele.",
    "litania": "Ulla, quando crede di essere sola, dice dei nomi: Tove, Arn, Ebbe, Sunnive, Linne. A Hask non si chiama così nessuno.",
    "sotto": "Le radici dell'albero tengono ferma una cosa, là sotto.",
    "cassetta": "Ogni autunno i Brack portano una cassetta da Hask al passo, al capitano Rauk. La chiamano decima.",
    "cassettaliscio": "Nella cassetta della Veglia Sverre ha visto un chiodo nuovo, senza segno.",
    "ottanta": "Il capitano Rauk paga quaranta rami l'anello con la riga. E ottanta chi lo porta al dito, vivo.",
    "mappa": "Sulla mappa dei Brack Nerrin è cancellata con una riga.",
    "guado": "Al guado vecchio la bestia grande si è messa in mezzo dieci volte, prima di mordere. L'altra voleva arrivare a casa tua.",
    "spegne": "Il fuoco dell'Argine l'ha spento qualcuno: con un lenzuolo bagnato, piegato in quattro.",
    "piedi": "Chi ha spento il fuoco va scalzo, ha il piede da donna e la misura di due dei tuoi.",
    "chiamapell": "Dall'acqua hanno chiamato Pell. Tre volte, come si chiama uno a tavola.",
    "scritta": "Sul fondo della barca di Odo c'è scritto un nome. La scrittura è la sua, e lui non sa di chi sia.",
    "sinistra": "Quando strizza, lei gira il lenzuolo verso sinistra.",
    "trelenzuola": "Ne aveva tre, piegati. «Papà. Pell. Io.»",
    "collare": "Qualcuno ti ha tirato fuori dall'acqua per il collo del giaccone. Nel fango c'era una mano con quattro dita.",
    "soglia": "«Sono io» ha detto lei sulla porta. Wim ha risposto che erano al completo.",
    "destra": "Il morto aveva i polsi segnati: il lenzuolo l'aveva girato verso destra.",
    "neri": "Quando uno muore, il suo chiodo diventa nero e viene via con due dita.",
    "chiedi": "Ulla: in palude, prima di usare il ferro, chiedi come si chiama. Se non lo sa, diglielo tu."
  },
  "capitoli": {
    "1": {
      "titolo": "Capitolo primo. Il banco",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Primo giorno a Hask.",
      "text": "Ho trovato il soggetto. Abita in fondo al paese, dove finisce la strada e comincia l'odore. In giornata ha comprato due pecore malate (il venditore le dava per sane), ha litigato con un cane e ha perso. La sera parla da solo davanti al fuoco; stavolta di stivali.\n\nA questo proposito: i miei fanno acqua dal secondo giorno di marcia. Ne chiedo un paio.\n\nDormo in un fienile. Ho l'impressione che qualcun altro, qui fuori, lo stia guardando."
    },
    "2": {
      "titolo": "Capitolo secondo. Hask di giorno",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Secondo giorno, prima di colazione.",
      "text": "Il soggetto ha comprato una bestia dai fratelli Brack. La bestia non era morta. Secondo me non lo sapeva nessuno dei tre, e certamente non lo sapevo io, che ero sul tetto.\n\n[#22] Si sono uditi colpi, un banco rovesciato (il suo) e una parola che non riporto.\n\n[acqua] Dalla finestra, a testa in giù, ho visto che le dava da bere. Sul modulo non c'è la casella.\n\n[sepolta] Più tardi l'ha sepolta dietro casa, con uno straccio sul muso. Mi avevate detto di aspettarmi un macellaio.\n\n[secchi] Più tardi ha finito il lavoro. Cantava, credo. Oppure era la raspa.\n\n[#300&!rubato&!venduto] Ha avuto uno scambio di opinioni con Sverre Brack, che adesso respira dalla bocca.\n\n[rubato] Ha avuto uno scambio di opinioni con Sverre Brack e se l'è cavata con un livido. I Brack sono ripartiti di corsa con una cosa piccola in tasca.\n\n[venduto] Ai Brack ha poi venduto una cosa piccola. Sono ripartiti di corsa.\n\n[fienile] Stanotte sullo steccato è comparsa una scodella di zuppa. L'ho trattata come materiale d'indagine e l'ho finita.\n\nConfermo che lo sorveglia anche qualcun altro. È molto grosso e gli ha messo in ordine la legna. Volevo seguirlo, poi ho guardato il prato, che era bagnato, e i miei stivali, dei quali ho già scritto."
    },
    "3": {
      "titolo": "Capitolo terzo. La prima notte",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Secondo giorno, notte.",
      "text": "Il soggetto ha passato la giornata in paese. Di solito non lo fa, e infatti gli hanno chiesto tutti chi era morto.\n\n[visita-locanda] Alla locanda è rimasto un'ora ed è uscito che camminava dritto. Lo segnalo perché mi sembra raro, per quella zuppa.\n\n[visita-fucina] Alla fucina il fabbro gli ha tenuto la mano a lungo. Non ho capito a che scopo.\n\n[#333] Nel pomeriggio è entrato nel mulino dalla finestra, e per un bel po' è rimasto metà dentro e metà fuori. Chiedo scusa se dal fienile si è sentito ridere.\n\n[#42] È stato al guado vecchio a guardare delle impronte. Le avevo già viste io, ma nessuno me l'ha chiesto.\n\nDue ore dopo il tramonto si è spento uno dei fuochi. Mi trovavo lì vicino per un bisogno. Ho visto passare una persona molto alta con della biancheria.\n\nSo come suona. Allego, come prova, l'impronta del mio piede: quella col buco sotto è la sinistra."
    }
  },
  "sezioni": {
    "1": {
      "text": "I Brack ti scaricano la bestia sul banco che è già buio e vogliono dodici rami. Ne vale sette, forse otto se il grasso è pulito, e lo sanno anche loro, perché il più giovane guarda il soffitto mentre l'altro parla. È una bestia di fosso, una femmina, lunga quanto una barca da anguille e con lo stesso odore (di legno marcio, dico, e di corda bagnata). Ha un taglio sul collo che i Brack giurano di aver fatto con lo spiedo. Uno spiedo con i denti, a guardare il taglio.\n\nPoi stanno lì. Il vecchio si scalda le mani sulla tua lampada, Sverre chiede se per caso c'è qualcosa da bere, e nessuno dei due ti guarda in faccia.",
      "scelte": ["Gliene dai otto, e da bere l'acqua", "Gliene dai dieci e tiri fuori la bottiglia buona", "Ti fai raccontare com'è andata, con calma", "Prima di pagare infili due dita nel taglio"]
    },
    "3": {
      "text": "Hanno bussato piano, tre volte, per non svegliare chi dorme. Wim va ad aprire in calze.\n\nLei deve abbassare la testa per stare nel vano. Ha i capelli bagnati e una pila di lenzuola in braccio, e sotto di lei si allarga una pozza. Guarda oltre Wim: la tavola, i piatti, la sedia dalla parte sinistra.\n\n«Sono io» dice.\n\nWim alza la candela. Ci prova. La guarda dall'alto in basso e poi da capo, con la bocca mezza aperta, e gli trema il mento per quanto si sforza. Alla fine gli viene in soccorso la buona educazione.\n\n«Mi spiace» dice. «Siamo al completo.»\n\nLe prende le lenzuola, perché sono pesanti e perché è un uomo gentile. La ringrazia. Chiude la porta.",
      "scelte": ["Di là si apre una finestra: è quella di Pell", "Dietro la porta, per un pezzo, non se ne va nessuno"]
    },
    "4": {
      "text": "Bram è in piedi con la forcella puntata verso le canne. È zuppo dalla testa ai piedi, e non sa dire come è successo. «Non ho visto niente» dice subito. Poi: «Mi è passata accanto.»\n\nDel fuoco resta una macchia tonda che fuma.",
      "cerca": [["Un lenzuolo", "Steso sopra la cenere, piegato in quattro, fradicio. I bordi combaciano. Chi l'ha messo giù ha lisciato le pieghe con la mano, e poi se n'è andato."], ["La legna", "Due notti di legna, accatastata come si deve, e gocciola tutta. L'acqua è tiepida e sa di sapone."], ["Le impronte", "Piede nudo, da donna. Nella misura, però, ci stanno dentro i tuoi due stivali. Vengono su dall'acqua, arrivano al fuoco e poi piegano lungo il canale."]],
      "scelte": ["Chiedi a Bram cos'ha sentito", "Prima il fuoco: cerchi qualcosa di asciutto"]
    },
    "5": {
      "text": "Lo spago è sottile, e il vecchio ha un collo da tacchino. Ci vuole una mano svelta e poca vergogna. La seconda ce l'hai."
    },
    "7": {
      "text": "Pell guarda la porta, poi tira fuori da sotto un sacco una cosa azzurra, arrotolata stretta. «Non dirlo a papà.»\n\nÈ un vestito. Da quando è cominciato il freddo ci dorme col naso dentro. Dice che è della mamma.\n\nTu di cuciture ne capisci. La mamma di Pell è morta da dieci anni, e questi punti avranno un anno a dire tanto.\n\n«È bello» dici.\n\n«Lo so» dice Pell.",
      "scelte": ["Non lo dici a papà"]
    },
    "9": {
      "text": "Le metti una mano sotto la mandibola e l'altra dietro il collo, come si fa coi vitelli quando ormai c'è solo da aspettare. Potrebbe staccarti tre dita. Ci pensa, anche: senti i denti che si appoggiano sul guanto e restano lì.\n\nPoi dice una parola.\n\nLa dice male, con una bocca che per le parole va malissimo, e tu dopo giurerai di aver capito «acqua». Da fuori si è sentito altro, ma di questo ti parlo un'altra volta.",
      "scelte": ["Le dai da bere", "Stringi finché smette", "Le parli"]
    },
    "14": {
      "text": "Scendete dalla scarpata sul sedere, tutti e due, e attraversate un fosso che di solito la gente attraversa col ponte. Dietro si sentono le unghie sulle pietre, vicine.\n\nPoi si sentono le canne che si schiacciano, un guaito, e le unghie non ci sono più.\n\n«Cos'è stato?» chiede Bram. (Chiede sempre le cose, quel ragazzo.)",
      "scelte": ["Tornate su, piano"]
    },
    "17": {
      "text": "La brocca sta sullo scaffale. Gliene versi un po' sulla lingua e il resto finisce sul pavimento. Beve come beve la gente: a sorsi, con gli occhi chiusi. Le sue mani (zampe, tu hai sempre detto zampe) smettono di grattare il legno.\n\nCi mette poco. La brocca la lasci lì per terra tutta la notte, e tu di solito sei uno che rimette le cose a posto.",
      "scelte": ["Riprendi il coltello"]
    },
    "22": {
      "text": "Il gancio sta dove sta sempre, appeso al trave, e lo trovi senza guardare. La bestia però è più svelta di te. (Quasi tutti sono più svelti di te, ma pochi hanno quei denti.) Rotola giù dal banco con la pancia aperta e si porta dietro lo sgabello, la lampada e una serata di lavoro.\n\nLa lampada finisce in un angolo e continua a fare luce da sotto, poca, tutta storta. Non durerà.",
      "scelte": ["Le rompi addosso la lampada", "Chiudi gli occhi e ascolti dov'è"]
    },
    "26": {
      "text": "[!#88&!#140&!#203] I Brack bevono la tua acqua con la faccia di chi sperava in altro, contano gli otto rami e se ne vanno.\n\nMetti il grembiule, affili il coltello col manico rifatto e cominci dalla pancia, come fai sempre. Una bestia di fosso è più dura sotto che sopra, e per il primo palmo pensi solo a quello.\n\n[fiuto] Poi c'è l'odore. Un morto di due ore sa già di qualcosa; questa sa ancora di fiato.\n\nAl secondo palmo la bestia tira su la testa e ti guarda.",
      "scelte": ["Prendi il gancio e la inchiodi al banco", "Le tieni ferma la testa con le mani", "Le passi un laccio al collo prima che si giri"]
    },
    "31": {
      "text": "[!#157] Stringi. È il tuo mestiere e lo fai in fretta, che è l'unica gentilezza che si può fare a quel punto. Quando lasci andare hai i segni dei suoi denti sul guanto, tutti in fila, e nessuno che abbia passato il cuoio.\n\n[!#157] Lo guardi un bel po', quel guanto.\n\n[#157] Accorci, mezzo palmo alla volta. È il tuo mestiere e lo fai in fretta, che è l'unica gentilezza che si può fare a quel punto. Quando vai a riprenderti la corda il nodo è quasi sciolto: le mancava un giro.\n\n[#157] La butti nel camino. Tu, che le corde di solito le lavi.",
      "scelte": ["Riprendi il coltello"]
    },
    "32": {
      "text": "È così freddo che brucia. State lì, uno per parte, con la tela tesa in mezzo, e lei aspetta che cominci tu.\n\nÈ la tua mano sinistra che molla, di colpo e senza chiederti niente.\n\n«No?» dice lei. Non se la prende. Gliel'avranno già fatto altre volte.",
      "scelte": ["Resti lì con la mano aperta"]
    },
    "33": {
      "text": "«Al mulino? Siamo in due. Io e papà.» Si pulisce la bocca con la manica. «Però lui apparecchia per tre. Dice che gli viene così.»\n\nLo racconta ridendo (in effetti fa ridere). Quando ti accorgi che non gli hai risposto è già in fondo alla strada, coi secchi che gli sbattono sulle gambe.",
      "scelte": ["Prendi il giaccone"]
    },
    "40": {
      "text": "Torni alla pancia, perché i rami ormai li hai spesi. Nello stomaco trovi del fango; due rane intere; mezza tavola di barca (di che barca, non chiederlo a me); un bottone d'osso, che ti metti in tasca perché un bottone è un bottone. E un dito.\n\nÈ grosso come il tuo polso, pelo grigio, un'unghia larga da scavarci. Un bel dito, se posso dirlo. Una bestia ne ha morsa un'altra: capita. Quello che nessuno ha mai visto, in dodici anni di pance aperte, è una bestia con l'anello. Un anello da persona, poi. Per farlo uscire hai dovuto tagliare.",
      "dopo": "Ferro nero, pesante. Una riga sottile gira tutto intorno e in un punto salta, come se chi la incideva avesse starnutito.\n\nPoi ti guardi la mano sinistra: stessa riga, stesso starnuto.",
      "scelte": ["Lo metti in tasca e torni al lavoro", "Segui la riga con l'unghia", "Dai un'altra occhiata al dito"]
    },
    "42": {
      "text": "Ci vuole mezz'ora, e Sverre la fa tutta due passi avanti, per non dover parlare. Poi si ferma e ti indica il fango.\n\nPer chi sa leggere c'è scritto tutto. Quella di fosso veniva dritta verso le case, senza fretta. L'altra arriva da sinistra, di corsa; è grande, e le manca un dito. Si sono girate intorno per un pezzo. Poteva morderla subito, quella grande, e invece per dieci volte le si è messa davanti, e per dieci volte quella di fosso ha provato a passarle di lato.\n\n«Sembra che la volesse fermare» dice Sverre. «Ma di dov'è che voleva andare, quell'altra?»\n\nTi metti dove stava lei. Ci sono le canne, il fosso, un pezzo di strada. In fondo, piccolo piccolo, si vede un camino solo.\n\nÈ il tuo.",
      "scelte": ["Tornate indietro, e anche tu due passi avanti"]
    },
    "43": {
      "text": "Sapone. Sotto il fumo e sotto la palude c'è odore di sapone di cenere, di quello fatto in casa, buono. Lo segui col naso: esce dall'Argine, passa dietro agli orti e va verso il mulino.\n\nLa voce è sempre là, ferma in mezzo all'acqua. L'odore invece cammina.",
      "scelte": ["Corri al fuoco dell'Argine", "Vai verso la voce", "Vai al mulino"]
    },
    "44": {
      "text": "Ci appoggi l'orecchio e poi, siccome non ti guarda nessuno, tutta la faccia. Le persone non lo fanno. Prima senti i chiodi: da dentro fanno il rumore di una stanza piena. Poi vai più giù, con le radici, che scendono, e scendono ancora, e tirano tutte dalla stessa parte, come mani sopra un coperchio.\n\nSotto, qualcosa si gira nel sonno.\n\nQuando ti stacchi hai la corteccia stampata sulla guancia. Ulla ti sta guardando, e non sembra sorpresa. «Ti ci vuole una sciarpa» dice.",
      "scelte": ["Dici che ci penserai"]
    },
    "49": {
      "text": "La ruota gira e la macina no. In mezzo, giù nell'acqua, c'è qualcosa di incastrato, e Wim ci prova da ieri con una pertica. Tu ti tiri su la manica fino alla spalla.",
      "dopo": "Viene fuori un lenzuolo. È attorcigliato così stretto che ci potresti ormeggiare una barca, e per stenderlo dovete mettervi in due, uno per capo. Chi l'ha strizzato aveva braccia per quattro e girava sempre dalla stessa parte.\n\nLa macina riparte. Wim, per il disturbo, ti mette in mano due focacce. Poi una se la riprende, e resta lì a guardarla.",
      "scelte": ["Rientrate"]
    },
    "51": {
      "text": "Gli dai un pezzo di cera, di quella con cui chiudi i vasi del grasso, e gli fai vedere come si scalda fra le dita. Bram se ne infila un po' in un orecchio, per prova.\n\n«Funziona!» urla.\n\nIl cavallo fa un passo indietro. Poi Bram ti chiede a cosa serve, e tu gli dici che serve. Lo vedi che ci pensa: una settimana di turni, il freddo, il buio, e in mezzo quell'unica cosa bella. Però la cera se la mette in tasca.",
      "scelte": ["Torni dentro"]
    },
    "53": {
      "text": "[secchi] Bussano che hai ancora le maniche tirate su.\n\n[sepolta] Bussano che hai ancora la terra sotto le unghie.\n\nSono i Brack, di nuovo, tutti e due. Dalla fessura vedi che il vecchio ha il fiatone e che Sverre ha un segno rosso sulla guancia, largo come una mano aperta. Non sono mai tornati indietro, che ti ricordi, nemmeno la volta che gli avevi dato un ramo di troppo (e se ne vantano ancora).\n\n«Scuoiatore. La bestia» dice il vecchio, attraverso il legno. «Dentro, hai trovato niente?»",
      "scelte": ["Apri e gli fai vedere l'anello", "Apri di un palmo e dici che c'erano due rane", "Soffi sulla lampada e non rispondi"]
    },
    "54": {
      "text": "Il vecchio sarà vecchio, ma ha passato la vita a tenersi stretta la roba. Ti prende il polso, il cane finalmente trova qualcosa di meglio del palo, e per un po' siete in quattro per terra. Il quarto è il mulo.\n\nTe ne vai con una manica in meno. L'anello resta dov'è.",
      "scelte": ["Torni in piazza"]
    },
    "55": {
      "text": "«Buonasera» dici. Altro non ti è venuto. (Dodici anni che parli con le bestie morte, e alla prima viva le dai la buonasera. A me è piaciuto.)\n\nLei si ferma. Cerca un capo del lenzuolo che ha in mano, lo trova, te lo porge. E poi aspetta, col braccio teso, molto educata.\n\n[canzone] «Chi lo gira per paura resta a letto al posto mio.» Ce l'hai in testa da oggi pomeriggio.",
      "scelte": ["Allunghi la mano", "Le fai segno di no"]
    },
    "56": {
      "text": "Tre piatti, tre cucchiai, tre sedie. «Mi viene così» dice Wim. «Ne metto due, vado a prendere l'acqua, torno, e sono tre.»",
      "cerca": [["Il terzo piatto", "È il più consumato. Sul bordo manca una scheggia, e il cucchiaio sta dalla parte sinistra: chi mangia lì è mancino. Wim no, Pell nemmeno."], ["Lo stipite", "Le altezze dei figli, tacca per tacca. Sono due file. Una arriva a Pell com'è adesso. L'altra la passa di due palmi, e finisce in autunno."], ["Il pettine sulla mensola", "Ci sono rimasti impigliati tre capelli rossi, lunghi quanto il tuo braccio. Wim è calvo da vent'anni e Pell è nero come una pentola."]],
      "scelte": ["Chiedi a Wim quanti figli ha", "Guardi dove porta il corridoio", "Cambi discorso"]
    },
    "58": {
      "text": "Accendi il fuoco e gli parli, come tutte le sere, con la scodella sulle ginocchia. Al fuoco racconti che sei di Nerrin e che l'anello l'hai comprato a una fiera. O te l'ha dato tua madre; l'anno scorso era ancora un'altra storia. Stasera ci provi tre volte, e tutte e tre le volte ti fermi nel punto in cui qualcuno te lo infila al dito.\n\n[venduto] Di quell'altro non parli. Però i rami dei Brack li hai messi sulla mensola, lontano dai tuoi.\n\n[rubato] Di quell'altro non parli. Ti tieni un panno bagnato sulla mascella e guardi la porta.\n\nFuori, dalla parte della palude, qualcosa di pesante cambia appoggio. Poi sta fermo.\n\nC'è legna per un'altra ora.",
      "scelte": ["Vai a dormire", "Provi a toglierti l'anello", "Esci a vedere cosa c'è", "Stringi in mano quell'altro", "Porti una scodella a chi dorme nel fienile"]
    },
    "59": {
      "text": "Sverre porta il mulo a bere, e il mulo porta Sverre dove vuole lui. Finché siete a portata d'orecchio parla del fango. Dopo, no.\n\n[bottiglia] «Quella bottiglia era buona» comincia. Da uno dei Brack è un giuramento.\n\nQuest'autunno l'ha aperta. La cassetta della Veglia: di notte, col coltello scaldato sotto la ceralacca. C'era un chiodo. Uno, sopra un cuscinetto, come si tiene un gioiello.\n\n«E che segno aveva?»\n\n«Nessuno. Nuovo, liscio.» Il mulo beve. «A me hanno sempre detto che il segno ce l'hanno tutti. Se no, di chi è?»\n\nDa allora dorme male, e quando suo fratello gli chiede perché, dice che è la schiena.",
      "scelte": ["«Portami dove avete trovato la bestia»", "«E tu, cosa vuoi fare?»", "Torni alle tende"]
    },
    "60": {
      "text": "Paga il vecchio, un ramo alla volta, e a ogni ramo si lecca il dito. Prende Sverre: si infila l'anello in tasca con due dita, svelto, come si fa con le castagne sulla brace. Poi ripartono col buio. Loro, che col buio non vanno neanche al pozzo.\n\nSul banco restano un mucchietto di rami e il dito. Quello non l'ha voluto nessuno.",
      "scelte": ["Vai ad accendere il fuoco"]
    },
    "62": {
      "text": "Bram controlla che non ci sia nessuno e te la canticchia piano. A ogni svolta sbaglia nota. «Acqua chiara, acqua scura, gira il lino dove giro io.» Il resto non lo sa. Finisce male, gli pare, ma le parole non le ha mai ascoltate: stava ascoltando la voce.\n\nIl cavallo, quando smette, si volta verso l'Argine.",
      "scelte": ["Torni dentro"]
    },
    "66": {
      "text": "[!#245] Da fuori non è stata una bella cosa da sentire: la lampada si è spenta quasi subito, il resto è durato poco.\n\n[#245] Da fuori si è visto fin troppo, con tutta quella luce. È durato poco.\n\nLa porta era chiusa col paletto, e il paletto l'ho rotto io (domani qualcuno si chiederà come, visto che era di quercia).\n\nLei se n'era già andata dalla finestra. Ti ho messo addosso il giaccone, quello con le toppe, e ho aspettato che facesse chiaro. Hask avrà un altro scuoiatore entro la settimana, più bravo di te a trattare, immagino; con le bestie, vedremo."
    },
    "67": {
      "text": "«Diventano così» dice Ulla. Ha il guanto infilato a metà e un chiodo nero fra due dita: è venuto via senza tirare. «Leggeri, anche. Senti.»\n\nLo senti. Pesa come un dente.\n\nLe dici dove stai andando. Ulla si rimette a grattare in un punto dove il muschio non c'è.\n\n«Laggiù ci sta della gente» dice. «Se ti viene addosso, prima del ferro, chiedile come si chiama.»\n\n«E se non me lo dice?»\n\n«Allora diglielo tu.»\n\n[litania] Tove. Arn. Ebbe, che aveva la barca. La piccola Sunnive. Linne. Li hai ancora nelle orecchie da ieri.",
      "scelte": ["Le dici di stare al caldo"]
    },
    "68": {
      "text": "[!primo-b] Grette ti apre la dispensa e dice i prezzi a voce alta, uno per uno, così dopo non si discute.\n\n[primo-b] I cavalli, stamattina, li ha strigliati Grette. Dice i prezzi a voce bassa, sbaglia due conti, e li sbaglia tutti e due a favore tuo. Il secondo non glielo fai notare.",
      "scelte": ["Pane nero e lardo, due rami", "Grasso di tasso, quattro rami", "Dieci braccia di corda, tre rami", "Un fiasco d'olio da lampada, tre rami", "Cera per le orecchie, un ramo", "Hai quello che ti serve"]
    },
    "71": {
      "text": "Davanti alla porta ci sono delle orme: grandi, profonde, girate verso casa tua, di qualcuno che è rimasto lì parecchio e ha cambiato appoggio tre o quattro volte. Le misuri col coltello, che è il tuo modo di contare. Poi conti anche le dita, perché c'è qualcosa che non ti torna.\n\n[vista] (Di chi sono lo sai, stavolta. Le misuri lo stesso.)\n\nQuattro. E in mezzo, dove andrebbe il quinto, un buchetto tondo.\n\nManca pure l'altro, di dito. L'avevi messo nella bacinella, fuori sul davanzale, per via dell'odore. (L'odore. Va bene.)",
      "scelte": ["Le lasci lì e metti su l'acqua", "Le cancelli con la scopa", "Le segui all'indietro", "Ti chini e annusi"]
    },
    "73": {
      "text": "La porta del mulino è aperta. Wim dorme con la testa sul tavolo, fra i piatti. Nel letto di Pell c'è il posto ancora caldo.\n\nSul gradino ci sono le impronte di due piedi nudi, piccoli, e accanto altre due, grandi. Vanno all'acqua insieme.\n\nCi entri con gli stivali. Cerchi col gancio, e quando il gancio non basta cerchi con le mani. Chiami. Guardi tre volte sotto il ponte. Ha cominciato a nevicare e non te ne sei accorto.\n\n(Cercavo anch'io, più a valle.)",
      "scelte": ["Smetti quando si fa giorno"]
    },
    "74": {
      "text": "[#205] Il secondo si è preso la forcella nel fianco ed è tornato in acqua. Rimane questo.\n\nViene avanti a testa bassa, piano, e prima di tutto si mette fra te e il paese. Lo fanno solo quelli intelligenti: prima ti chiudono la porta. Bram, alle tue spalle, ti chiede se deve fare qualcosa. Gli dici di non stare dove tiri."
    },
    "75": {
      "text": "Un nome ce l'avrà, ma nessuno lo usa: lo chiamavano il vecchio già da giovane. Le notizie le vende come vende il resto, cioè prima i soldi.\n\n«Tre rami» dice. Per cosa, si vedrà.",
      "scelte": ["Gli dai i tre rami", "«So già del capitano»", "Tieni i rami e la curiosità"]
    },
    "77": {
      "text": "Dormi poco e male. Nel sogno c'è una porta, e fuori dalla porta un albero, e dalla porta all'albero ci sono cinque passi. Li fai uno alla volta, con una cosa pesante in mano che non riesci a guardare.",
      "dopo": "Al quarto ti svegli. Sempre al quarto: è un sogno che fai da anni, e la mattina al fuoco dici che hai dormito benissimo.\n\n[!testa] Stavolta hai un sapore di ferro in bocca e le unghie piantate nel materasso. La stoffa è tagliata, per il lungo, per più di un palmo.\n\n[testa] Stavolta ti giri dall'altra parte e dici no, ad alta voce, come a un cane. Il sogno va a cuccia.",
      "scelte": ["Ti alzi"]
    },
    "78": {
      "text": "«Sarà Pell» dice Wim. Pell, da dentro, grida che non è stato lui.\n\nSe lo ripetono da dieci giorni. La sera il bucato è sporco nella cesta; la mattina è steso, e chi lo stende sa il fatto suo. «Comodo» dici tu. «Comodo» dice Wim. Però la cesta adesso la tiene in casa, vicino al letto, e la mattina è vuota lo stesso.",
      "scelte": ["Torni dentro con lui"]
    },
    "79": {
      "text": "Il bottone fa tic sul legno. Grette smette di affettare.\n\nSi asciuga le mani, e poi se le asciuga un'altra volta. Va di là. Torna con una scatola di latta che non apriva da un pezzo, perché per il coperchio le serve il coltello. Dentro c'è un cartoncino; sul cartoncino, cuciti in fila, cinque bottoni d'osso e il posto vuoto per il sesto.\n\n«È mio» dice. E poi, siccome nemmeno lei sa da dove le è uscita: «Cioè, è di un cappotto. Che non è mio.»",
      "scelte": ["«E di chi è, il cappotto?»", "Glielo regali", "«Cinque rami»", "Te lo riprendi e cambi discorso"]
    },
    "80": {
      "text": "La voce smette. Pell diventa pesante di colpo, come i bambini quando li porti a letto, e ti si addormenta addosso.\n\nLei è nel canale fino alla cintura e vi guarda: voi due seduti nel fango, le tue braccia intorno a suo fratello. Guarda soprattutto come lo tieni. Poi si tira i capelli dietro le orecchie.\n\n[!soglia] Prende le lenzuola, che aveva lasciato sulla riva, e gira intorno alla casa, verso la porta.\n\n[soglia] Si volta e va giù. Sull'acqua non resta nemmeno un cerchio.",
      "scelte": ["Porti Pell in braccio fino alla porta", "Porti Pell dentro, al caldo"]
    },
    "81": {
      "text": "[!fu*>=3] Dorran ha ripreso a battere: due e uno, due e uno. Se vuoi qualcosa devi andargli dalla parte dell'orecchio buono.\n\n[fu*>=3] Dorran ha tre ferri nel fuoco e una giornata corta. Te lo spiega a gesti, col martello, e a un gesto fatto col martello di solito non si chiede il perché.",
      "scelte": ["Gli fai vedere l'anello della bestia", "Gli fai vedere la mano, e l'anello che non viene via", "Ti metti al mantice", "Gli chiedi dei segni sui chiodi", "Gli dai il gancio da affilare", "Guardi gli attrezzi appesi al muro", "Torni in piazza"]
    },
    "82": {
      "text": "La punta si tira a colpi corti, girando il ferro, e si colpisce quando Dorran dice ora. Dorran però non dice ora. Fa un cenno con la testa, piccolo, e bisogna essere svelti.",
      "dopo": "Esce dritta. Dorran la controlla con l'unghia, la butta nell'acqua e annuisce una volta; poi, siccome forse è stato troppo, si gira a cercare una cosa che non gli serve.\n\nTu ti guardi la mano. Il martello l'hai tenuto corto, tutto il tempo, con le dita vicino alla testa. Nessuno lo tiene così per battere: così si tiene un ferro che deve tirare.",
      "scelte": ["Gli ridai il martello"]
    },
    "84": {
      "text": "È Odo, che raccoglie sanguisughe, e le raccoglie di notte perché dice che sono più allegre. Sta in piedi in mezzo alla barca. Ha una lanterna, un bastone, e due palle di cera nelle orecchie grosse come noci.\n\n«Odo!»\n\n«No» dice Odo, «stasera ho già mangiato.»\n\nGli chiedi chi è che canta. Risponde che quest'anno sono piccole. Gli chiedi se ha visto passare qualcuno. «Tre rami al vasetto» dice, «quattro se sono mordaci.»",
      "scelte": ["Gli fai segno di togliersi la cera", "Sali in barca e gli indichi il canale", "Lo lasci alle sue sanguisughe"]
    },
    "86": {
      "text": "Sverre va a controllare una cinghia che sta benissimo, e nel passare ti viene addosso. Si scusa. Ti rimette a posto il giaccone, come si fa con i vecchi zii, e quando ha finito di scusarsi tu hai una cosa in più in tasca.\n\n«Al collo gli ho messo una rondella del carro» dice sottovoce. «Pesa uguale. Se ne accorge al passo.»\n\nPoi ci pensa.\n\n«Al passo mi ammazza» dice, abbastanza sereno.",
      "scelte": ["Lo ringrazi con gli occhi"]
    },
    "88": {
      "text": "Chiedi com'è andata e lo chiedi a Sverre, che un colpo così vuole braccio. Sverre dice che l'ha presa dal basso; il vecchio, che ha cominciato a parlare insieme a lui, dice dall'alto. Per un po' si sente solo gocciolare la bestia.\n\n«Sei» dici tu.\n\nIl vecchio prende i sei rami e li morde uno per uno, per dispetto. Sverre si è messo a studiare una pelle di volpe come se dovesse comprarla.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "89": {
      "text": "Li conta tre volte, e alla terza gli viene da piangere, credo per la contentezza. Poi si sfila lo spago dal collo. Sotto, dove l'anello appoggiava, ha la pelle rossa.\n\n«Scotta» dice. «Tutta la notte. Riprenditelo, va'.»\n\nA te, in mano, non scotta per niente.",
      "scelte": ["Te lo metti in tasca"]
    },
    "91": {
      "text": "«Quale anello?» dice il vecchio.\n\nCe l'ha al collo, appeso a uno spago, e sotto la camicia gli fa un bozzo. Segue il tuo sguardo. Se lo copre con la mano, cosa che a tutti gli effetti è una risposta.\n\n«Ah. Quello. Trentacinque.»\n\nIeri, quando te l'hanno chiesto loro, erano venti.",
      "scelte": ["Glieli dai: trentacinque rami", "Gli offri in cambio la pelle di ieri sera", "Glielo strappi dal collo", "Aspetti che si addormenti, dopo mangiato", "Guardi Sverre, e non dici niente", "Lasci perdere"]
    },
    "92": {
      "text": "Allora se lo piega da sola, e da soli viene male: un angolo le scappa, lo riprende, il resto finisce nel fango, e deve sciacquarlo un'altra volta. Tu potresti andartene, e invece guardi. Quando finalmente i bordi stanno pari si alza in piedi, e dietro di lei la lanterna del ponte non si vede più.\n\n«Vado» dice. «Che mi aspettano.»",
      "scelte": ["Le vai dietro", "Tagli per gli orti e arrivi prima"]
    },
    "93": {
      "text": "Della locanda posso dirti quello che si sente da fuori, cioè quasi tutto, perché Grette tiene le imposte aperte anche col gelo: il fumo le rovina i formaggi, dei clienti non si è mai preoccupata.\n\nEntri, e smettono di parlare. Poi ricominciano, di altro. Al tavolo dei dadi ci sono i due Vesk, Jorn e Till, che in vent'anni non hanno mai finito una partita perché litigano sul punteggio. Bram, il garzone, spazza un pezzo di pavimento già pulito. Grette sta dietro al banco con un coltello da formaggio in mano; ha due braccia che le invidio, e le mie non sono piccole.\n\n«Scuoiatore» dice. «Se hai portato l'odore, lascialo fuori.»",
      "scelte": ["Chiedi dell'anello a chi c'è", "Metti il bottone sul banco", "Ordini una zuppa e ascolti", "Ti guardi intorno", "Segui Bram, che va a dar da mangiare ai cavalli"]
    },
    "94": {
      "text": "[!mu*>=3] Wim parla poco e si interrompe spesso. Comincia una frase, si gira come per farsela finire da qualcuno, e poi la finisce lui.\n\n[mu*>=3] È finito il grano, o la voglia. Wim ti accompagna alla porta e ti ringrazia della visita, e quando sei già sulla strada ti ringrazia ancora.",
      "scelte": ["Ti siedi a tavola", "Chiedi chi stende così bene il bucato", "Vai a cercare Pell", "Vai a vedere cos'ha la ruota", "Provi la porta in fondo al corridoio", "Torni in piazza"]
    },
    "95": {
      "text": "È saltato alla seconda nocca, di netto, sotto una bocca che ha chiuso una volta sola: quella che hai sul banco, perché i denti combaciano. Roba fresca, due giorni, tre al massimo. Quindi da qualche parte, in palude, c'è una bestia grossa il doppio di questa, con quattro dita alla zampa sinistra e un umore che ti lascio immaginare.\n\nLa carne attorno all'anello invece è vecchia. Ci è cresciuta sopra con gli anni, come fa la corteccia col filo di ferro. Quando gliel'hanno infilato, quel dito era molto più piccolo.\n\nPoi vai a lavarti le mani, con tutto il lavoro ancora da fare.",
      "scelte": ["Torni al lavoro", "Segui la riga dell'anello con l'unghia"]
    },
    "97": {
      "text": "Vi sedete vicini, che scalda di più. Bram ti spiega cosa vuole comprare a primavera: un flauto. Ce l'ha un mercante che passa col disgelo, è d'osso e ha sei buchi. Con le orecchie che si ritrova, gli hanno detto, imparerebbe subito. «Per via che ci sento» dice, serissimo.\n\nVerso mattina si addormenta contro la tua spalla, e tu resti fermo finché ti si addormenta anche il braccio. Dalla parte del mulino, a un certo punto, la voce smette.\n\n[chiamapell] Sapevate tutti e due chi aveva chiamato. Tutta la notte, nessuno dei due l'ha detto.",
      "scelte": ["Si fa giorno"]
    },
    "101": {
      "text": "Se ne toglie una. Gli arriva mezzo verso, e se la ricaccia dentro con tanta furia che per poco non gli esce dall'altra parte. Poi ti si accosta e urla, convinto di parlare sottovoce.\n\n«Chi ci va non torna! Io ci sento poco e bevo parecchio, per questo sono ancora qui!»\n\nBatte il tacco sul fondo della barca, dove sotto due dita d'acqua si vedono delle lettere. «Qui c'è scritto un nome. La mano è la mia, la conosco. E io, una che si chiama così, non so chi è.»\n\nGli chiedi che nome. Ti risponde che al buio non sa leggere, e nemmeno con la luce, quando ha bevuto.",
      "scelte": ["Sali in barca e gli indichi il canale", "Torni dov'eri"]
    },
    "102": {
      "text": "Il mantice è alto quanto te e fa il verso di una mucca che ha sonno. Dorran sta facendo un chiodo lungo un palmo, per la bambina degli Harke. Finché non ce l'ha, non ha neanche il nome: da queste parti un bambino senza chiodo si dice che è di passaggio.",
      "dopo": "Il ferro diventa giallo. Dorran lo tira fuori, lo batte, e sulla testa ci mette il segno col punzone: due righe e una virgola. Ognuno ha il suo, e non se ne ripete mai uno.\n\nPoi ti allunga il martello dalla parte del manico. «La punta falla tu. Se la storci la rifacciamo. Se ti dai sul dito urla piano, che di là dormono.»",
      "scelte": ["Prendi il martello", "Meglio di no"]
    },
    "103": {
      "text": "I Brack stanno accampati oltre l'ultima casa, dove il vento porta via la puzza (la loro, che è peggio della tua). Due tende, un mulo, e un cane legato a un palo che ringhia al palo. Stanno facendo i bagagli.\n\n«Domani si va su, prima che chiuda la neve» dice Sverre quando ti vede. Il vecchio gli tira addosso uno straccio bagnato, perché a te non si dicono nemmeno le cose che si vedono.\n\n[venduto] Ieri sera tu e il vecchio avete concluso un affare, e da come ti guarda ha paura che tu ci abbia ripensato.\n\n[rubato] La mascella ti fa ancora male. Sverre ti guarda la mascella, poi si guarda le mani, e se le mette in tasca.\n\n[#300&!rubato] Sverre ha il naso grosso il doppio di ieri. Ti saluta con rispetto.",
      "scelte": ["Rivuoi l'anello", "Parli con il vecchio", "Parli con Sverre, che porta il mulo a bere", "Dai un'occhiata nella tenda, quando si girano"]
    },
    "104": {
      "text": "Ci provi col sapone. Poi col grasso, poi col sapone e il grasso insieme, coi piedi puntati contro il camino. È la prima volta, da quando ti conosco, che fai sul serio.",
      "dopo": "Viene via la pelle, un po' di sangue e mezza nocca. L'anello gira su sé stesso e resta dov'è. Nel punto in cui si è spostato la carne è bianca e liscia: una striscia larga così, della mano di uno di trent'anni.\n\nMentre tiravi hai detto una parola e non te ne sei accorto. Te la ripeterò, ma non stasera.",
      "scelte": ["Ti fasci la mano e vai a dormire"]
    },
    "106": {
      "text": "Un nodo da vitello sopra la caviglia, e l'altro capo alla gamba del letto. Pell arriva al davanzale, e lì finisce la corda. Non si arrabbia. Tira, si ferma, tira di nuovo, con una pazienza che non avevo mai visto a uno di dodici anni, e ogni volta il letto fa un palmo di strada. Tu ti ci siedi sopra.\n\nFuori lo chiamano per nome. Da vicino.\n\nPoi smettono, e dall'altra parte della casa bussano alla porta.",
      "scelte": ["Vai a vedere"]
    },
    "108": {
      "text": "È la peggiore zuppa del Drevast. (Io l'ho solo annusata, e mi è bastato.) Però scalda, e mentre ci soffi sopra la gente si dimentica che ci sei.\n\nCosì senti che quelli della Veglia sono di nuovo al passo. Sarebbe l'ordine che ci tiene lontane le bestie: lo dicono loro, e hanno i mantelli per dirlo. In autunno erano già qui, in tre, come ogni autunno. Una notte sola, e all'alba via.\n\n«E cosa si sono portati via?» chiede Till.\n\nJorn dice niente. Till dice che una cosa piccola gliel'ha vista. Jorn dice che Till, quella sera, vedeva doppio, e quindi erano due cose piccole.\n\nPerché vengano non lo sa nessuno. È una di quelle faccende che si sono sempre fatte, come mettere il sale sulla soglia.",
      "scelte": ["Finisci la zuppa, per principio"]
    },
    "113": {
      "text": "[!#68&!#330&!#67] In palude ci si va di mattina, e la mattina d'inverno dura poco. Il tempo per mettere insieme due cose però c'è.\n\n[#68] Lo zaino è più pesante di prima. È sempre lo stesso zaino: quello che prende fuoco se gli stai troppo vicino, tanto è unto.\n\n[#330&!#68] La gente è rientrata in casa. Dalle finestre si vede che ti guardano, e se guardi tu tirano la tenda.\n\n[#67&!#68&!#330] Qualcuno ha spazzato la neve davanti all'albero, un cerchio preciso, e poi ha lasciato lì la scopa.",
      "scelte": ["Da Grette, a fare provvista", "Al mulino", "Da Ulla, sotto l'albero", "Alla fucina, a far affilare il gancio: sei rami", "Prendi la strada dell'Argine"]
    },
    "114": {
      "text": "Alle ginocchia. Alla cintura. Nessuno ti tira: ci vai con le tue gambe, e ti sembra anche una cosa gentile da fare, dare una mano a una che lavora di notte. Quando ti accorgi che l'acqua è al petto hai già la bocca aperta, perché stavi per risponderle.\n\nDavanti, sul fondo, i piedi non sentono più niente.",
      "scelte": ["Un altro passo", "Torni a riva, un piede alla volta"]
    },
    "118": {
      "text": "Finisce contro la parete di fondo, sotto le pelli, con te seduto per terra che tieni ancora il gancio e non sai bene chi dei due abbia smesso per primo.\n\n[!#245] La lampada la ritrovi a tentoni. Si riaccende al terzo colpo di acciarino, e forse si stava meglio al buio.\n\nLei respira altre quattro volte. La tua sinistra è appoggiata sul pavimento, a un palmo dal suo muso, e lei guarda quella: la mano. La guarda come si guarda uno che ti deve dei soldi.\n\nPoi non guarda più niente.\n\n[#245] Della pelle di volpe resta la coda, e della lampada il manico. Ne hai un'altra, più brutta.\n\nRimettere in piedi il banco ti costa mezz'ora, e rimetterci sopra lei un'altra mezza.",
      "scelte": ["Riprendi il coltello"]
    },
    "120": {
      "text": "Sei. Cioè tre cani, e uno è alto come un vitello. Erano di qualcuno: il primo ha ancora il collare. A giudicare dal pelo, che gli viene via da solo, in acqua ci stanno da un paio d'anni. Così vicino al paese non li avevo mai visti. Finché c'è il fuoco, non si azzardano.\n\n«Toppa?» dice Bram. Quello col collare gira la testa. «Era di mio zio» dice Bram.",
      "scelte": ["Vi mettete spalla contro spalla, col ferro in mano", "Tendi una corda bassa fra due pali", "Rovesci il barile giù per l'argine e ci butti un tizzone", "«Toppa. Seduto.»"]
    },
    "124": {
      "text": "Sta in ginocchio sul gradino del canale, dove di giorno vengono le donne di Hask. In ginocchio è alta quanto te. Le braccia le arrivano nell'acqua senza bisogno di piegarsi: bianche, con le dita cotte dal sapone. I capelli sono rossi, le coprono la faccia, e le finiscono nel bucato.\n\nSbatte il lenzuolo sulla pietra. Poi lo strizza, e lo gira verso sinistra, sempre da quella parte, finché non esce più una goccia.\n\nSulla pietra asciutta ne ha già tre, piegati. Li tocca con un dito. «Papà» dice. «Pell.» Il terzo lo liscia un po' di più. «Io.»\n\n[goccia] Sull'orlo del grembiule, in filo rosso, c'è una goccia con due tacche sotto.",
      "scelte": ["Resti accucciato dove sei", "Le parli", "Corri ad avvisare al mulino"]
    },
    "126": {
      "text": "«Azzurro» dice Wim. Ci pensa. «Corto di maniche. Cioè, le maniche vanno bene, sono io che dico corte perché...»\n\nCon la mano ti fa vedere un'altezza: più o meno la spalla di uno di diciassette anni. La mano resta lì per aria, a misurare qualcuno, e se la guarda anche lui. Alla fine la usa per grattarsi il collo, paga la birra e si ricorda che ha lasciato la macina accesa.",
      "scelte": ["Torni da Grette"]
    },
    "128": {
      "text": "Ti pianti davanti alla porta col gancio in mano. Lei si ferma. Aspetta, come si aspetta che sia passato un carro.\n\n«Permesso» dice poi.\n\nSiccome non ti sposti, ti prende sotto le ascelle con due mani che ti fanno il giro, ti solleva e ti appoggia al muro, dritto, in modo che tu non cada. Una costola dice crac. Lei chiede scusa.",
      "scelte": ["Resti dove ti ha messo"]
    },
    "129": {
      "text": "Fai il giro dal fosso, scalzo, con le scarpe in mano. E la vedi, di spalle. Sta seduta contro la legnaia, grigia, grossa, e si tiene una zampa nell'altra come ci si tiene una mano che fa male. Davanti ha la tua finestra. Guarda quella.\n\nIn paese la chiamano la Zitta. Dicono che porta male e che non fa mai un verso: nome scelto malissimo, secondo me, ma a me non ha chiesto niente nessuno.\n\nSapeva che eri lì, te lo garantisco. Dopo un po' si è alzata, senza fretta, ed è passata in mezzo ai fuochi come se fossero spenti.",
      "scelte": ["Rientri e vai a dormire"]
    },
    "130": {
      "text": "Resta lei. Adesso che non si muove è un lavoro come un altro: la pelle vale dodici rami, e il grasso serve al paese. Hask ha cinque fuochi, uno per ogni strada che esce, e li accende ogni sera da prima che ci fossero le case. La palude non li passa, o così si è sempre detto. Da dodici anni il grasso ce lo metti tu.\n\nLe bestie ingoiano quello che hanno paura di perdere, visto che non hanno tasche. Questa è tua: la racconti al fuoco almeno una volta al mese e ridi sempre nello stesso punto. Stasera giri il bottone fra le dita e non ridi.\n\n[acqua] Sul pavimento c'è ancora la brocca.",
      "scelte": ["Finisci il lavoro: la pelle e il grasso", "La porti fuori e scavi una fossa"]
    },
    "135": {
      "text": "Pell dorme con gli occhi aperti e la guancia su una cosa azzurra. Lo chiami e non ti sente. Fuori ricomincia la canzone, e lui, a ogni parola, muove le labbra.\n\nAl secondo verso mette giù un piede. Al terzo l'altro. Va alla finestra, e il gancio lo trova senza cercarlo, perché sarà la decima notte che ci prova. Le altre volte lei non si era avvicinata tanto.",
      "scelte": ["Lo prendi per la vita", "Gli leghi una caviglia al letto", "Canti anche tu, più forte"]
    },
    "136": {
      "text": "Per tre rami viene fuori che lavorano per la Veglia. Roba onesta, con tanto di foglio. Ogni autunno passano da Hask, ritirano una cassetta e la portano su al passo, al capitano Rauk: la decima, si chiama, e la danno tutti i villaggi. Pesa come un gatto.\n\n«E dentro?»\n\n«Mai guardato» dice il vecchio. «È chiusa con la ceralacca. Siamo gente onesta.»\n\nLì dietro a Sverre cade un secchio.",
      "scelte": ["Ringrazi, anche se hai pagato"]
    },
    "138": {
      "text": "Prima in ginocchio, poi giù, con la faccia nel fango. Per terra i rumori arrivano in fila, uno dietro l'altro, e hanno tutti il loro posto. I Vesk che litigano. Quattro fuochi. Un ragazzo che sposta il peso da un piede all'altro.\n\nE due piedi scalzi, bagnati, che vengono via dalla cenere dell'Argine e vanno verso il mulino. Non hanno fretta. Girano intorno a una buca che al buio non si vede: la strada la sanno.\n\nQuando ti rialzi hai la bocca piena di saliva. Te la asciughi con la manica, e ti guardi in giro per sapere se ti ha visto qualcuno. (Sì.)",
      "scelte": ["Corri al fuoco dell'Argine", "Vai verso la voce", "Vai al mulino"]
    },
    "140": {
      "text": "Due dita, poi tre, poi ci sta la mano. I bordi sono schiacciati, e dall'altra parte del collo c'è un secondo taglio che fa il paio col primo: una bocca, cioè, e larga quanto il tuo avambraccio. Di bocche così, nelle paludi di Hask, tu non ne hai mai viste.\n\nLo dici ai Brack. Il vecchio risponde che lo spiedo era vecchio.\n\nHa stretto una volta sola e poi ha lasciato andare. Un lavoro pulito, se vuoi il mio parere (che è di parte, ma lasciamo stare). Paghi sette rami e il vecchio, per una volta, non ha niente da aggiungere.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "141": {
      "text": "[!lo*>=3] Grette affetta. Ogni fetta è uguale a quella prima, e se gliene chiedi una più spessa ti guarda come se le avessi chiesto in sposa la mucca.\n\n[lo*>=3] Grette comincia a rovesciare gli sgabelli sui tavoli, compreso quello su cui eri seduto. «Ho da fare» dice. Quando una locandiera ha da fare in pieno giorno vuol dire che il da fare sei tu.",
      "scelte": ["Chiedi dell'anello a chi c'è", "Metti il bottone sul banco", "Ordini una zuppa e ascolti", "Ti guardi intorno", "Ti siedi ai dadi coi Vesk: cinque rami a testa", "Segui Bram, che va a dar da mangiare ai cavalli", "Esci in piazza"]
    },
    "142": {
      "text": "«Due» dice Wim. «Uno» dice subito dopo, e ride, perché si è confuso: stava contando le focacce.\n\nGli indichi lo stipite. Lui si alza, ci passa il dito sopra, sale di tacca in tacca fin dove il dito arriva più in alto di Pell. Sta lì un bel po'. Poi la spiegazione la trova, e gli torna la faccia di prima.\n\n«L'ho misurato due volte» dice. «Una volta con gli stivali.»",
      "scelte": ["Stivali alti due palmi, dunque"]
    },
    "143": {
      "text": "Il cucchiaio le cade. Ulla si sfila un guanto, e sotto ha la mano macchiata di ruggine fra le dita, come chi maneggia ferro da una vita. Prende l'anello e lo chiude nel pugno.\n\nSta ascoltando. Si vede proprio. E le viene da ridere.\n\n«Parlava tanto, questa» dice. «E ti dava torto su tutto.»\n\n«Questa chi?»\n\nUlla riapre la mano, e le torna la faccia di quando gratta. «È ferro da chiodo» dice. «Tiene il caldo.» Ti ridà l'anello e si rimette il guanto, tirandolo bene, dito per dito.\n\n(Su tutto mi sembra esagerato.)",
      "scelte": ["Le chiedi ancora, e parla di muschio"]
    },
    "144": {
      "text": "«Dietro» dice Ulla. «Coi forestieri.»\n\nVai dietro. Ce ne sarà una dozzina, piantati male da gente di passaggio: un pentolaio, una levatrice, quello che vendeva i denti. Torni e le dici che il tuo non l'hai visto.\n\n«Sarà cresciuta la corteccia.» Il cucchiaio le si è fermato. «Dodici anni sono tanti, per una corteccia.»\n\nTu non ti ricordi di averlo piantato. Glielo dici ridendo. Ulla non ride; ti chiede se la sera mangi qualcosa di caldo.",
      "scelte": ["Dici di sì"]
    },
    "147": {
      "text": "Hask, a contarla, sono quarantuno case, e tre sono dritte. In mezzo c'è la piazza e in mezzo alla piazza c'è l'albero: nero, grosso quanto una stalla, coi chiodi che salgono fin dove arriva una scala. Uno per ogni persona nata qui. Quando tira vento ticchettano tutti insieme, e i forestieri chiedono se piove.\n\n[!cancellate] Pell ha lavorato bene. La mattina è appena cominciata e lo sanno già tutti: stanotte la Zitta era davanti a casa tua. La gente ti saluta come sempre, però da un passo più in là.\n\n[cancellate] Ti saluta mezzo paese. L'altra metà lo fa solo quando ha una bestia da vendere.\n\nDi solito vieni col carretto, vendi, e a mezzogiorno sei a casa. Oggi il carretto l'hai lasciato in cortile, e la cosa si nota. La donna degli Harke, che ha in braccio una bambina di quattro giorni e gli occhi di chi da quattro giorni non dorme, ti chiede chi è morto.\n\n«Nessuno» dici. Per adesso hai ragione.",
      "scelte": ["Ti guardi intorno"]
    },
    "148": {
      "text": "«Due rane e del fango» dici. Del bottone non parli, che se no vogliono anche quello.\n\nIl vecchio guarda te, Sverre guarda il vecchio. La parte difficile delle bugie viene dopo: bisogna stare zitti, e tu da zitto hai una faccia che racconta tutto."
    },
    "149": {
      "text": "Un tiro a testa, cinque rami sul tavolo, vince chi fa di più. Till tiene il punteggio su una lavagnetta; Jorn tiene d'occhio Till. «E tu» ti dice Jorn, «le mani sopra al tavolo. Tutte e due.»\n\n[ferri] Il dado ha un angolo limato. Lo senti col pollice: pende da una parte, e chi lo lancia piano lo sa."
    },
    "152": {
      "text": "[#189] Il tuo piatto è rimasto dov'era. Wim ci ha messo sopra un altro piatto, per tenertelo caldo.\n\n[!#189] Wim apre prima che tu bussi. Ha una candela in mano e la camicia abbottonata storta. «È tardi» dice. «O è presto?»\n\nGli dici di non aprire a nessuno, stanotte. Wim ti fa presente che di notte non viene mai nessuno. Intanto, da sotto la porta del magazzino, esce una riga d'acqua; lui la guarda, e va a prendere lo straccio.\n\n[lava] Fuori, sul canale, hanno smesso di battere i panni.",
      "scelte": ["Aspetti in cucina, con lui", "Vai a vedere Pell", "Esci ad aspettare sul canale"]
    },
    "157": {
      "text": "Un giro al collo, un giro al trave, un nodo da anguille, e sei già lontano quando lei tira. Tira una volta sola. Poi si ferma e fa una cosa che in dodici anni non hai visto fare a nessuna: mette la zampa sul nodo e comincia a scioglierlo. Dalla parte giusta, anche. Le mancano i pollici, se no era già fuori.\n\nQuando si accorge che la guardi dice una parola, storta, con tutti quei denti in mezzo. Acqua, hai capito tu. Da fuori si è sentito altro, e prima o poi ne parliamo.",
      "scelte": ["Le dai da bere", "Accorci il laccio finché smette"]
    },
    "158": {
      "text": "Due volte nella stessa notte e nello stesso punto. La prima ti avevo tirato fuori. La seconda stavo già dall'altra parte del canale, perché pensavo che la lezione bastasse.\n\nIn quell'acqua si tocca quasi dappertutto, e ci si annega benissimo lo stesso. Ti ho cercato fino a mattina. Avevi ancora in mano il coltello col manico rifatto, e c'è voluto parecchio per fartelo lasciare.\n\nTi hanno trovato all'Argine, pettinato, in un lenzuolo pulito. Quello non ce l'ho messo io."
    },
    "162": {
      "text": "Toppa si siede.\n\nSi siede storto, con l'acqua che gli esce da sotto il collare, e alza una zampa. Bram gli dice che è bravo e gli si rompe la voce a metà. L'altro cane guarda come si fa, e si siede anche lui.\n\nQuello grosso no. Quello un padrone non ce l'ha mai avuto.",
      "scelte": ["Ti metti fra lui e Bram"]
    },
    "164": {
      "text": "[#135] Lui esce dalla finestra, e siccome non lo lasci esci anche tu, nel modo in cui esce un armadio.\n\nPesa quanto un agnello, e ti trascina. Dall'acqua gli parlano, e Pell risponde di sì con la testa.",
      "tieni": ["«Pell. È pronto.»", "«Hai i piedi nudi. Te l'ho detto mille volte, dei piedi.»", "«Vieni a darmi una mano, su. Da sola mi vengono storte.»", "«Chi è che ti tiene?»", "«Signore? Quello è mio fratello. Per piacere.»"]
    },
    "167": {
      "text": "La pelle la annusa, la tira, ci soffia contropelo. È un bel lavoro: nemmeno un taglio di troppo. «Ci rimetto» dice il vecchio, e allunga già la mano, che è il suo modo di dire che ci guadagna.\n\nQuando si sfila lo spago dal collo, sotto ha la pelle rossa a forma di anello. Non ne parla, e tu nemmeno.",
      "scelte": ["Te lo metti in tasca"]
    },
    "172": {
      "text": "«Te l'avevo detto» fa il vecchio. Sverre insiste: mentre loro arrivavano l'ha vista ingoiare una cosa che luccicava. Si prende una sberla sull'altra guancia, così fanno pari, e se ne vanno litigando su chi dei due deve portare la lanterna.\n\nResti con la fronte contro il paletto finché non li senti più.",
      "scelte": ["Vai ad accendere il fuoco", "Esci dal retro e gli vai dietro"]
    },
    "176": {
      "text": "Lavori bene, come al solito. La pelle viene via tutta intera e la tendi sul telaio; il grasso riempie due secchi. È mentre raschi la testa che trovi un buco nell'orecchio. Piccolo, tondo, coi bordi guariti da un pezzo, proprio in mezzo al lobo.\n\n«Una zecca» dici.\n\nDa solo dici parecchie cose ad alta voce, ma quella l'hai detta due volte.",
      "scelte": ["Porti fuori i secchi"]
    },
    "180": {
      "text": "[!ca*>=3] Il cane ha finito col palo e adesso ringhia al mulo. Il mulo mastica una corda, e nessuno dei due Brack se n'è ancora accorto.\n\n[ca*>=3] Hanno caricato il mulo. Il vecchio si siede sull'ultimo fagotto a braccia conserte, e da lì non ti toglie più gli occhi di dosso. Per lui la visita è finita.",
      "scelte": ["Rivuoi l'anello", "Parli con il vecchio", "Parli con Sverre", "Dai un'occhiata nella tenda, quando si girano", "Torni in piazza"]
    },
    "181": {
      "text": "A Hask arrugginisce tutto in una settimana: i cardini, le pentole, la gente. Questo catenaccio è lucido, e il buco della chiave è unto di fresco.\n\n[ferri] Con due ferretti e mezz'ora sapresti aprirlo. È un pensiero, e i pensieri così, di giorno, in mezzo alla piazza, si tengono in tasca.\n\n«Ci tengo le mele» dice Ulla, alle tue spalle. Non l'hai sentita arrivare. Ha il cucchiaio in mano, e lo tiene come tu tieni il gancio.",
      "scelte": ["Dici che le mele stanno bene al fresco"]
    },
    "183": {
      "text": "Lo chiedi gentile, come se parlassi di uova. E Sverre, che è un ragazzo educato e a domanda risponde, dice che al passo c'è un capitano, e che il ferro con quella riga lo paga quaranta.\n\nIl vecchio chiude gli occhi. Quando li riapre il numero è ancora lì, in mezzo alla stanza; rimetterlo dentro non si può.\n\n«Trentacinque» dice, e si capisce che gli fa male.",
      "scelte": ["Glielo vendi a trentacinque", "Chiudi la mano"]
    },
    "185": {
      "text": "Dopo mangiato il vecchio dorme seduto, con la bocca aperta e le mani incrociate sopra il bozzo. Ci metti un'eternità: prima un dito, poi l'altro, poi il coltello sullo spago.\n\nIl cane guarda tutto. Gli hai dato la cotenna del lardo, e per la prima volta in vita sua ha qualcosa da fare con la bocca che non sia ringhiare.\n\nSul petto del vecchio resta un segno rosso, tondo. Nel sonno ci si gratta, e sorride.",
      "scelte": ["Te ne vai in punta di piedi"]
    },
    "187": {
      "text": "Succede che è notte da due ore. Vento non ce n'è. Il fuoco dell'Argine si abbassa di colpo e tutto insieme, come una pentola quando ci metti sopra il coperchio. Resta un filo di fumo, più chiaro del buio, e poi nemmeno quello.\n\nNessuno grida. In piazza si sono alzati in piedi e contano, con le labbra, e arrivano a quattro, e ricominciano.\n\nIl più vecchio di loro non ha mai visto un fuoco di Hask spegnersi da solo.\n\nE dalla parte dell'acqua, al buio, qualcuno si mette a cantare."
    },
    "188": {
      "text": "Fanno finta di niente con grande impegno, quindi puoi guardare quanto ti pare.",
      "cerca": [["La sedia accanto al camino", "È la migliore della casa. Ha i braccioli consumati e il cuscino rammendato, e non ci si siede nessuno. Till una volta ci ha appoggiato il cappello e l'ha ripreso subito, senza sapere perché. Bram la spolvera ogni mattina."], ["Il registro", "È aperto sul banco. Grette ci segna chi dorme: mercanti, un cavadenti, due sposi. E ogni autunno la stessa riga, «tre della Veglia, una notte, pagato prima». Volti indietro le pagine finché finiscono. Sono trenta autunni."], ["Il cappotto dietro la porta", "Lana marrone, lungo fino a terra. Grette è larga e bassa. Manca un bottone."]],
      "scelte": ["Torni al banco"]
    },
    "189": {
      "text": "Wim ha apparecchiato. «Ti fermi?» dice, e sembra che gli faccia piacere sul serio. Va a prendere un piatto per te, lo mette giù, conta: quattro. Ne toglie uno. Conta di nuovo e lo rimette.\n\nPell dorme già, con la porta socchiusa. Di là, nel magazzino, l'aria ha sbattuto la finestra; Wim si alza, va a vedere, e torna con i capelli bagnati. «C'è umido» dice.\n\nMangiate senza guardare il terzo piatto, che è la maniera migliore per non vedere altro.",
      "scelte": ["Esci a prendere una boccata d'aria"]
    },
    "193": {
      "text": "L'unica cosa asciutta è il ceppo su cui stava seduto Bram. Tagli i trucioli, li ungi col fondo del barile e tiri fuori l'acciarino. Dalle canne viene un rumore d'acqua, come quando un cane esce dal fosso e si scrolla. Poi un altro uguale, più a destra.",
      "dopo": "[secchi] Prende al primo truciolo. È il grasso della tua bestia, e fa una fiamma alta che in punta diventa verde: per dieci passi intorno ci si potrebbe leggere.\n\n[sepolta] Prende, ma di grasso buono non ce n'è, e viene un focherello da pastori. Fa luce fino alle prime canne e lì si stanca.\n\nIn mezzo alle canne ci sono degli occhi.",
      "scelte": ["Li conti"]
    },
    "197": {
      "text": "[anello2] Lo appoggi sul banco e ci tieni un dito sopra, che coi Vesk non si sa mai.\n\n[!anello2] Di anello ti è rimasto il tuo, e fai vedere quello: la mano aperta sul banco, come quando te la leggono.\n\nRispondono in quattro e parlano tutti di altro: il gelo; il prezzo del sale; la gamba di Till, che quando cambia il tempo lo sa prima lei. Poi uno (il mugnaio, che è venuto a portare la farina; ha la voce di chi dorme poco) dice che a lui, in casa, è capitata una cosa ancora più strana. C'è un vestito da ragazza. Sua moglie è morta da dieci anni, e lui un vestito così non l'ha mai comprato.\n\nRidono. Lui no, o se ride io non l'ho sentito.\n\n«Sarà di Pell» dice Jorn Vesk, e ridono di nuovo.",
      "scelte": ["Chiedi a Wim com'è fatto, questo vestito", "Torni da Grette"]
    },
    "199": {
      "text": "[anello2] In tasca hai un bottone d'osso e un anello che non è tuo.\n\n[!anello2] In tasca hai un bottone d'osso, e il posto dove c'era un anello.\n\nIn testa hai tre storie su come ti è arrivato al dito quell'altro, e in nessuna delle tre chi te lo infila ha una faccia.\n\nHask di giorno è brutta uguale (anzi), ma almeno ci si vede. Qualcuno, là in mezzo, quel ferro l'ha già avuto per le mani.\n\nTi chiudi la porta alle spalle e ti avvii. È la prima volta che ci vai senza che ti abbiano chiamato."
    },
    "201": {
      "text": "[!cancellate] Dicono che è stata la Zitta. L'altra notte era davanti a casa tua; stanotte l'hanno vista in quattro, in quattro posti diversi, e uno giura che cantava. La Zitta. Che cantava. (Vado avanti, che è meglio.)\n\n[cancellate] Dicono che è una bestia nuova, di acqua. Uno, per abitudine, dice la Zitta, e la donna degli Harke gli fa notare che in dodici anni la Zitta non ha toccato nemmeno una gallina. Mi sembra giusto.\n\nGrette ha girato con una cassetta, e ognuno ci ha messo quello che aveva. Sono venti rami. «Per la pelle» dice. «La voglio appesa qui.»\n\nPoi guardano te. I Brack sono saliti al passo prima che facesse chiaro, e a Hask non c'è nessun altro che sappia da che parte si comincia.",
      "scelte": ["Accetti", "«Dieci subito»", "Dici che ci vai, ma che la pelle non la prometti"]
    },
    "202": {
      "text": "Dietro, dalla parte dove il sole non arriva mai, c'è un pozzo coperto di assi. Un pozzo, in una palude: qui se vuoi l'acqua basta spostare un piede. Dalle fessure sale un'aria tiepida che sa di ferro. (Di tanto ferro. Se ti fidi del mio naso.)\n\nLe assi le tiene chiuse un catenaccio grosso come un pugno.",
      "scelte": ["Guardi bene il catenaccio", "Resti lì dietro, zitto", "Torni da Ulla"]
    },
    "203": {
      "text": "La bottiglia buona sta dietro le pelli, e i Brack la guardano arrivare con più affetto di quanto ne abbiano avuto per i dieci rami. Il vecchio ne beve due e ne chiede una terza, per il freddo. Sverre si bagna appena le labbra; poi, visto che il fratello è occupato a versarsi la quarta, te lo dice sottovoce: loro non hanno fatto niente. Era già lì, al guado vecchio, distesa, col muso girato verso le case.\n\n«E respirava?»\n\n«Poco» dice Sverre. «Però guardava.»\n\nIl vecchio vuole sapere di cosa state parlando. Del tempo, rispondete, tutti e due insieme.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "205": {
      "text": "Il primo arriva senza abbaiare. Gli annegati non abbaiano: aprono la bocca, e viene fuori acqua. Bram tiene lontano il secondo con la forcella e intanto gli parla, gli dice buono, buono."
    },
    "207": {
      "text": "Bram ha quindici anni, le orecchie più grandi del cappello e una domanda per ogni passo. Com'è fatta dentro, una bestia? È vero che hanno due cuori? Ti è mai capitato di trovarci uno di Hask?\n\n«Un dito» dici. Lui ride, perché è un bravo ragazzo e pensa che glielo dici per farlo ridere.\n\nStanotte è di turno al fuoco dell'Argine. Non gli dispiace, perché da una settimana, laggiù, si sente cantare. Viene dall'acqua. Una donna. «È bella» dice, e diventa rosso fino alle orecchie, che è parecchia strada.",
      "scelte": ["«Stanotte tappati le orecchie»", "«E cosa canta?»", "Torni dentro"]
    },
    "208": {
      "text": "Dorran ha un libro. È grosso come un mattone di torba, lo tiene insieme uno spago, e dentro c'è un segno per ogni nato a Hask da quando suo nonno imparò a disegnare. Accanto al segno, il nome. Te lo apre sull'incudine.\n\n«Non sporcare» dice, con quelle mani lì.",
      "cerca": [["L'ultima riga", "Due righe e una virgola: la bambina degli Harke. Accanto c'è uno spazio bianco. Il nome glielo scrivono quando il chiodo è nel legno."], ["Un segno senza nome", "Una goccia, con due tacche sotto. Diciassette anni fa, a contare le pagine. Il posto per il nome c'è; c'è anche il puntino dove Dorran appoggia la penna prima di scrivere. Il nome no."], ["Un altro, e un altro ancora", "Li conti col pollice: sono trenta. Dorran alza le spalle. «Quelli li ho fatti da ubriaco.» Dorran non beve. Ha provato una volta, da giovane, e ha pianto abbracciato al cane."]],
      "scelte": ["«E il mio, di segno?»", "«Chiodi senza segno ne fai mai?»", "Chiudi il libro"]
    },
    "210": {
      "text": "Glielo mostri sul palmo. Il vecchio dice che è ferraccio, e che di ferraccio così ne trovi quanto ne vuoi in qualunque fosso; Sverre, che stava guardando i secchi, smette di guardare i secchi.\n\n«Venti rami» dice.\n\nPer del ferraccio. Suo fratello gli tira una gomitata e Sverre si corregge: diciotto.",
      "scelte": ["Glielo vendi, ma a venti", "Chiudi la mano", "Chiedi a Sverre chi glielo paga, a loro"]
    },
    "211": {
      "text": "Lo prende con le pinze, lo guarda contro il fuoco e lo lascia cadere sull'incudine. L'anello suona. A te sembra un suono come un altro; Dorran lo ascolta fino in fondo, con la testa piegata dalla parte buona.\n\n«Chiodo» dice. «Quando ne fai uno ti avanza un pezzetto. Il pezzetto si ributta nel fuoco, sempre, che a tenerlo porta male. Però c'è un posto dove li tengono. Prendono l'avanzo di un chiodo e l'avanzo di un altro, e ci fanno due anelli. Così.»\n\n«Due chiodi sono due persone.»\n\n«Eh» dice Dorran. «Cosa se ne facciano, non lo so. È una cosa di Nerrin. E chi ha fatto questo aveva l'incudine crepata: senti? Dà due note.»\n\nTu racconti a tutti che sei di Nerrin. Lo racconti anche adesso.\n\n«Allora lo sai meglio di me» dice Dorran, e aspetta.",
      "scelte": ["Dici che è passato tanto tempo"]
    },
    "214": {
      "text": "Pell si sveglia con la faccia sul tavolo. Ha sognato che lo chiamavano per cena, racconta, e che c'era uno che non lo lasciava andare. Intanto ti guarda storto.\n\nWim ha messo via le lenzuola pulite. Per farci stare anche quelle ha dovuto aprire il magazzino, e c'è rimasto dentro un po'; poi è uscito e ha messo su l'acqua. Per quattro.\n\nSiete a metà del pane quando si sente gridare dall'Argine.",
      "scelte": ["Posi il pane"]
    },
    "219": {
      "text": "La terra dietro casa è piena di radici, e la pala è quella corta. Scavi un'ora. Distesa non ci sta: la metti di fianco, con le zampe raccolte, e a quel punto ti viene da coprirle il muso con uno straccio prima di buttarci sopra la terra. Uno straccio ancora buono, oltretutto.\n\nSopra ci metti un sasso, storto. La mattina dopo era dritto, e tu hai dato la colpa al gelo.",
      "scelte": ["Rientri"]
    },
    "220": {
      "text": "[primo-a] Wim racconta a tutti che aveva solo lui. Lo dice alla donna degli Harke, poi a Dorran, poi di nuovo alla donna degli Harke. «Solo lui» ripete, e ogni volta, prima di dirlo, conta.\n\n[primo-b] Bram non aveva nessuno. Dormiva sopra i cavalli. Grette lo prende in braccio con tutto il lenzuolo e se lo porta fino alla locanda, e a Jorn che vuole darle una mano risponde una parola che da lei non avevo mai sentito.\n\n[primo-c] Jorn Vesk è andato a prendere la lavagnetta e sta scrivendo il punteggio. Lo rilegge ad alta voce. Nessuno protesta, e allora lo cancella.\n\nUlla è già all'albero. Fra tutti quei chiodi ne ha cercato uno e ci tiene sopra il pollice. Ieri era grigio come gli altri. Adesso è nero.",
      "scelte": ["Senti cosa dice la gente"]
    },
    "221": {
      "text": "[#148] Il vecchio guarda oltre la tua spalla. Sul banco c'è la bacinella, e nella bacinella c'è un dito grosso come il tuo polso.\n\n[!#148] La mano la chiudi piano, ma la chiudi.\n\nIl vecchio mette un piede sulla soglia. È uno stivale grosso, ferrato, e ha l'aria di volerci passare la notte. «Senti, scuoiatore» dice. «Noi la bestia te l'abbiamo venduta; quello che c'era dentro no.»\n\nCome ragionamento sta in piedi, purtroppo.\n\nSverre si è messo di lato, dove la lampada non arriva, e si tira su le maniche sperando tanto che qualcuno lo fermi.",
      "scelte": ["Glielo vendi per venti, e che se ne vadano", "Esci e ti chiudi la porta alle spalle", "Appoggi il gancio allo stipite"]
    },
    "222": {
      "text": "Quattro. Li contano una terza volta, per sicurezza. Jorn Vesk dice che sarà stato il vento, e stanotte non si muove un filo d'erba.\n\nLa voce viene dall'acqua. È una donna, o una ragazza, e canta piano, come canta chi ha le mani occupate. I cani del paese hanno smesso di abbaiare tutti insieme e si sono infilati sotto le case.\n\n[#378] In piazza non si alza nessuno. Poi, uno alla volta, si girano verso di te, perché di bestie tu te ne intendi. Te ne intendi da morte, vorresti dire.\n\n[#242] Il giaccone ce l'hai già addosso. Non ti ricordi di averlo preso.\n\n[#189] Da dentro Wim ti chiede se rientri, che si fredda.\n\n[#369] Bram è rimasto laggiù, al buio, con la sua forcella. Tu sei a venti passi con la legna in braccio, e i venti passi adesso sembrano molti.\n\n[!#369] All'Argine stanotte c'è Bram, da solo. I turni li fanno in uno: il grasso costa, e la gente pure.",
      "scelte": ["Corri al fuoco dell'Argine", "Vai verso la voce", "Vai al mulino: sull'acqua, da quella parte, di case c'è solo quella", "Annusi l'aria", "Ti metti giù, con l'orecchio per terra"]
    },
    "224": {
      "text": "Lo trovi seduto sui sacchi, con le gambe a penzoloni, che canta. Appena ti vede smette, perché cantare è da piccoli.\n\nÈ una canzone di lavoro, di quelle che vanno avanti da sole. Pell dice che ce l'ha in testa da un pezzo e non sa chi ce l'ha messa.",
      "scelte": ["Te la fai insegnare", "Gli dici che è stonato, e torni da Wim"]
    },
    "225": {
      "text": "Quando c'è da guardare dentro a qualcosa, a Hask, tocca a te. Scopri la tela fino alla cintura e ti prendi il tempo che serve. Di morti ne hai aperti tanti, ma avevano quattro zampe.",
      "cerca": [["Il lenzuolo", "Pulito, strizzato così bene che è quasi asciutto. Sotto è tirato senza una grinza, sopra è rimboccato, con l'angolo fatto come si deve. Un morto, di solito, lo si copre. Questo l'hanno messo a letto."], ["La bocca", "Gli premi una mano sul petto e viene fuori acqua. Prima un cucchiaio, poi mezzo secchio. È annegato, e ha i vestiti asciutti."], ["I polsi", "Viola tutti e due, con la pelle arrotolata. Teneva qualcosa che girava, e non ha mollato. Dalle pieghe si capisce anche da che parte tirava lui: verso destra."], ["I capelli", "Pettinati, con la riga in mezzo. La riga, in tutta Hask, non la porta nessuno."]],
      "scelte": ["Lo ricopri"]
    },
    "226": {
      "text": "Ti scivola via dalle braccia, bagnato com'è. Non c'è nemmeno lo spruzzo. L'acqua si apre, lo lascia passare, si richiude.\n\nTi butti dietro. Ti butti quattro volte. Dalla quinta non torni su da solo: ti ritrovi sul gradino, a faccia in giù, con la cintura strappata dove ti hanno preso.\n\nIn cucina c'è la candela accesa. Wim sta togliendo un piatto dalla tavola; lo guarda, ci pensa, lo rimette.",
      "scelte": ["Cerchi finché non si fa giorno"]
    },
    "239": {
      "text": "Lo tieni chiuso nel pugno, vicino al fuoco, finché si scalda. E a un certo punto c'è qualcuno che parla. Cosa dice non si capisce: viene da un'altra stanza, va avanti da un pezzo, si ferma per darsi ragione da solo e ricomincia. E tu ridi. Nel ricordo, voglio dire.\n\nPoi apri gli occhi e stai ridendo anche lì, davanti al camino, con un anello non tuo in mano e la faccia bagnata.\n\nDa fuori, quella risata non si sentiva da dodici anni.\n\n[testa] Rimetti l'anello in tasca e la voce smette quando lo decidi tu. Ci metti un po' a deciderlo.",
      "scelte": ["Vai a dormire"]
    },
    "242": {
      "text": "La legna è già dentro, accanto al camino, e tu stamattina l'avevi lasciata fuori. Te lo fai bastare. (Faceva freddo. Qualcuno ci avrà pensato.)\n\nAccendi e racconti al fuoco la giornata. Racconti bene, quando vuoi; ti salti le parti in cui hai fatto brutta figura, ma quelle si capiscono lo stesso. Della mano sinistra non dici niente. Te la tieni nell'altra, però, tutto il tempo.\n\nPoi, a un certo punto, il cane della locanda ulula. È un cane che abbaia: ululare non sapevo che sapesse.",
      "scelte": ["Vai alla finestra"]
    },
    "245": {
      "text": "Una bestia di fosso è fradicia per mestiere e non prende fuoco neanche a pregarla. L'olio sì. Le scoppia sulla schiena, lei fa il verso di una porta vecchia e di colpo si vede tutto: lei, te, i secchi, e la pelle di volpe che tenevi da parte per l'inverno, che brucia benissimo."
    },
    "246": {
      "text": "Gli attrezzi li riconosci tutti tranne uno. Sono tenaglie: lunghe, sottili, con la bocca piegata e foderata di cuoio, perché sul ferro non resti il segno.\n\n«Non sono mie» dice Dorran. «Erano davanti alla porta, una mattina, saranno dodici anni. Aspetto che qualcuno le rivoglia.»\n\nLe stacchi dal muro, per curiosità. Le dita vanno a posto da sole, una qui, una là, il pollice sotto. Il gancio, che è tuo da una vita, non ti è mai stato in mano così bene.\n\nLe riappendi. Poi ti strofini il palmo sui pantaloni, e lo fai ancora quando Dorran ha già ricominciato a battere.",
      "scelte": ["Torni vicino al fuoco"]
    },
    "247": {
      "text": "È una camera. C'è un letto rifatto, un armadio, uno sgabello con sopra una candela. Di sacchi nemmeno uno: come magazzino lascia a desiderare.",
      "cerca": [["Il letto", "Lenzuola pulite, tirate da una che sa come si fa un angolo. In mezzo al cuscino c'è una conca, e la conca è bagnata."], ["L'armadio", "Quattro vestiti da ragazza e un gancio vuoto. Sull'orlo di ognuno, in filo rosso, c'è ricamato lo stesso segno: una goccia, con due tacche sotto."], ["Il davanzale", "Acqua. E un lenzuolo piegato in quattro, freddo, appoggiato lì come si appoggia una cosa prima di bussare."]],
      "scelte": ["Chiami Wim", "Richiudi e non dici niente"]
    },
    "250": {
      "text": "All'indietro portano alla legnaia, poi al fosso, poi in mezzo a due fuochi. Qui ti fermi, perché le bestie i fuochi li girano alla larga da sempre, ed è l'unico motivo per cui Hask esiste. Questa ci è passata in mezzo, e poi di nuovo al ritorno, senza allungare il passo. Sul bordo della cenere c'è il segno di dove si è seduta un momento: a scaldarsi, si direbbe.",
      "scelte": ["Torni a casa e metti su l'acqua", "Torni a casa e le cancelli con la scopa"]
    },
    "253": {
      "text": "Wim entra e si ferma a metà del tappeto. Guarda il letto, guarda l'armadio. Poi va allo sgabello e sposta la candela di un dito, più a destra, dove evidentemente sta di solito.\n\n«Qui» dice. «Qui ci dorme.»\n\nTu stai fermo. Gli si vede in faccia, sotto la pelle, una parola che sale; gli arriva fino ai denti.\n\n«La farina buona» dice Wim. «Quella fine. Se no prende umido.»\n\nTi fa uscire con garbo, gira la chiave, e la chiave se la rimette al collo sotto la camicia. In cucina ti chiede se hai fame.",
      "scelte": ["Dici di no"]
    },
    "254": {
      "text": "Odo rema girato all'indietro, così non vede dove va. È un sistema, dice, e finora ha funzionato.\n\nPassate proprio sotto la voce. Per un pezzo ce l'avete addosso, e tu ti tieni al bordo con tutte e due le mani, perché ti è venuta una gran voglia di sporgerti. Odo rema più forte.\n\nPoi c'è il canale, e le case. Odo tira su i remi e ti indica la riva col mento.",
      "scelte": ["Guardi chi c'è a riva", "Ti fai lasciare al mulino"]
    },
    "255": {
      "text": "Vai dritto, a lampada alta, e ti sentono fino alla locanda. Dietro la legnaia non c'è nessuno. C'è dell'erba schiacciata che si sta rialzando adesso, e una goccia scura sul ceppo.\n\nLa legna l'avevi buttata lì ieri, alla rinfusa. È tutta in fila: la grossa da una parte, la piccola dall'altra, con la corteccia in su perché non prenda acqua.\n\nResti a guardarla più di quanto di solito si guardi una catasta.",
      "scelte": ["Rientri e vai a dormire"]
    },
    "258": {
      "text": "Il grasso cola giù per la scarpata, e il tizzone gli va dietro. Viene su una riga di fuoco alta fino alla cintura, dall'argine all'acqua. I cani si fermano lì davanti con gli occhi pieni di luce. Aspettano che finisca, per un bel pezzo, e quando hanno capito che non finisce si girano e rientrano in acqua.\n\nTi sei bruciato un sopracciglio. Quello buono.",
      "scelte": ["Controlli che se ne siano andati tutti"]
    },
    "264": {
      "text": "[#300] Sverre finisce seduto nella pozzanghera con una mano sul naso. Il vecchio lo tira su per il colletto e gli dà del cretino, che in quella famiglia vale quasi un abbraccio.\n\n[!#300] Il gancio lo appoggi piano, all'altezza dei loro occhi. In paese lo conoscono tutti: ha retto buoi. Al vecchio viene in mente che a casa hanno lasciato il fuoco acceso.\n\n«Te lo verranno a chiedere con meno educazione» dice, quando è già sulla strada. Chi, non lo dice.",
      "scelte": ["Rientri e accendi il fuoco", "Gli vai dietro, senza lanterna"]
    },
    "267": {
      "text": "«Un picchio» dice Ulla.\n\n«Un picchio che si porta via il ferro.»\n\n«Qui i picchi sono grossi.» Gratta. Il pezzo di corteccia che ha sotto il cucchiaio è pulito già da un po'. «Vengono una volta all'anno» dice poi, più piano, e si capisce che le è scappato. «D'autunno. Quando la gente dorme.»\n\n[registro] Una volta all'anno, d'autunno. È la stessa riga che hai letto sul registro della locanda, trenta volte.\n\n[veglia&!registro] Anche quelli della Veglia vengono una volta all'anno, d'autunno, e stanno una notte sola.",
      "scelte": ["Non ti dice altro"]
    },
    "269": {
      "text": "Sta appeso dietro la porta della cucina, dove lo appende chi esce tutte le mattine. Lana grossa, marrone, foderato da una che sapeva cucire. Grette se lo misura addosso: le arriva ai piedi, e le maniche le coprono le dita.\n\n«L'avrò preso usato» dice.\n\n«E tua madre?»\n\n«Mai conosciuta. È morta che nascevo.» Lo dice subito, come si dice il prezzo del formaggio. Intanto passa il pollice sul bordo, dove manca il bottone. «Questo lo perdeva sempre. La sera li contava, e li faceva contare a me, e il sesto dovevo...»\n\nSi ferma. Guarda il cappotto, poi guarda te, e dei due non sa chi l'ha imbrogliata.\n\n[secchi] Nel rimetterlo al gancio, dalla tasca le rotola fuori un orecchino: un cerchietto, piccolo, da lobo. Tu ieri sera hai detto «una zecca», due volte.",
      "scelte": ["Le dai il bottone", "Il bottone glielo vendi: cinque rami", "Te lo tieni"]
    },
    "270": {
      "text": "Da vicino l'albero è tiepido. I chiodi cominciano all'altezza delle ginocchia e salgono; quelli in basso sono così vecchi che la corteccia se li è mezzi mangiati, con calma.\n\nUlla sta seduta su una radice e gratta via il muschio con un cucchiaio. È la custode. È piccola, storta, e così vecchia che i bambini pensano sia nata in quel modo. Porta i guanti di lana anche d'estate.\n\n«Se cerchi lavoro» dice, «il muschio non morde.»",
      "scelte": ["Le chiedi del tuo chiodo", "Le fai vedere l'anello della bestia", "Guardi i chiodi da vicino", "Fai il giro dietro al tronco", "Appoggi l'orecchio alla corteccia"]
    },
    "273": {
      "text": "L'Argine esce da Hask e va dritto per un'ora, alto sull'acqua da tutte e due le parti, finché l'acqua se lo riprende. Al posto di guardia stanno accatastando legna nuova. Stasera proveranno ad accenderne cinque.\n\n[primo-b] Sul ceppo, accanto alla cenere, qualcuno ha lasciato una mela.\n\n[primo-c] Bram ti saluta con tutte e due le braccia finché non sei piccolo. La cera non se l'è ancora tolta, e secondo me se la tiene fino a primavera.\n\nDove finiscono le tracce dei carri ti fermi a mangiare, seduto su una pietra. C'è nebbia. In mezzo alla nebbia, a un tiro di sasso dietro di te, due stivali fanno cic ciac, e quando smetti di masticare smettono anche loro."
    },
    "274": {
      "text": "Le parli di niente: del tempo, del prezzo del sale, di quel cane della locanda che ti odia. È la voce che usi coi vitelli, e a quanto pare funziona anche con una che ha i denti lunghi un dito. La zampa si apre. Il muso ti va sulla mano sinistra, proprio sull'anello, e da lì non si sposta più.\n\nPoi la parola la ripete, più piano. Acqua, capisci di nuovo tu, e guardi la brocca.",
      "scelte": ["Le dai da bere", "Stringi finché smette"]
    },
    "280": {
      "text": "«Rauk» dice il vecchio, e guarda storto suo fratello. «Va bene. Quaranta per l'anello con la riga, è vero. Li paga sull'unghia.»\n\nPoi si accorge della tua mano sinistra. L'avrà vista cento volte, quella mano, ma oggi ci mette più tempo. Si vede che sta facendo un conto, e che il conto gli piace.\n\n«E per chi ce l'ha al dito?» chiedi tu.\n\n«Ottanta» dice, piano. «Vivo, però. C'è scritto vivo.»",
      "scelte": ["Ti metti la mano in tasca"]
    },
    "282": {
      "text": "Vai giù come un sacco di sale.\n\nPoi ti prendono per il collo del giaccone. Uno strattone solo, e sei fuori dall'acqua; un altro, e sei sulla riva a pancia sotto, sbattuto abbastanza forte da farti uscire tutto, cena compresa.\n\nQualcuno, diciamo. Andiamo avanti.\n\nQuando tiri su la testa ci sono le canne piegate, e nel fango l'impronta di una mano grande. La voce non ha smesso. «Ci vogliono in due» ripete, con pazienza.",
      "scelte": ["Torni dentro", "Ti riempi le orecchie di fango e vai dove battono i panni", "Torni verso le case, al mulino"]
    },
    "285": {
      "text": "Pell lo prende, ci guarda attraverso e prova a morderlo. «Ferro da chiodo» dice, serio. L'ha imparato da Dorran, il fabbro, che lo lascia stare a guardare purché non tocchi. «Però Dorran dice che col ferro da chiodo si fanno i chiodi e basta; se lo usi per altro porta male.»\n\nPoi gli cade l'occhio sulla tua mano sinistra, e da lì lo sposta sul cielo, che di solito è un posto tranquillo.",
      "scelte": ["Riprendi l'anello e prendi il giaccone"]
    },
    "289": {
      "text": "Wim gioca a carte da solo, e bara. I tre piatti sono lì, già lavati, per domattina. La canzone la sentite tutti e due: prima oltre gli orti; poi sul ponte; poi proprio sotto la finestra. Lui la fischietta dietro senza pensarci, una nota in ritardo.\n\n«Dove l'hai imparata?» chiedi.\n\n«Cosa?» dice Wim.\n\nPoi bussano.",
      "scelte": ["Vai alla porta con lui"]
    },
    "292": {
      "text": "La segui con l'unghia e all'inizio non ci credi. È una scritta: di quelle vecchie, da stipite, che in paese non legge più nessuno e tu sì, anche se non ti ricordi chi ti ha insegnato. Solo che sull'anello ce n'è mezza. Comincia, arriva allo starnuto e si pianta.\n\nSul tuo c'è l'altra metà. A prima vista sembrano uguali, ma dove quello sale il tuo scende. Li avvicini per leggerla intera, e a un'unghia di distanza la mano ti si ferma da sola. Riprovi; si ferma di nuovo, nello stesso punto, e il tuo scotta.\n\nMetti via, per stasera.",
      "scelte": ["Torni al lavoro", "Dai un'altra occhiata al dito"]
    },
    "293": {
      "text": "«Uno all'anno» dice. «Per Ulla, in autunno. Liscio. Dice che le serve di riserva.»\n\nRiserva di cosa, non gliel'ha chiesto. O meglio: gli pare che una volta gliel'abbia chiesto, e che Ulla gli abbia risposto di farlo bene lo stesso, come se fosse per qualcuno.",
      "scelte": ["Torni a guardarlo lavorare"]
    },
    "294": {
      "text": "[cera] La cera ce l'aveva. Se l'è tolta, dice, perché era curioso di sapere come finiva la canzone.\n\n«A un certo punto ha smesso di cantare e ha chiamato uno» racconta. «Come si chiama uno a tavola, che si fredda.»\n\n«Chi ha chiamato?»\n\nBram si guarda le scarpe. «Speravo me» dice.\n\nPoi te lo dice: Pell. Ha chiamato Pell, tre volte, e alla terza un po' si era arrabbiata.",
      "scelte": ["Intanto riaccendete", "Corri al mulino"]
    },
    "300": {
      "text": "Si fa avanti Sverre, perché il vecchio certe cose le lascia fare agli altri. Ha vent'anni meno di te e il doppio dei gomiti. Chiude il pugno col pollice dentro, e questo ti dice quasi tutto su chi gli ha insegnato a menare le mani.\n\nVi mettete d'accordo senza parlarne: niente ferri, e chi va a terra ha torto."
    },
    "301": {
      "text": "La fucina la trovi a orecchio. Dorran batte due colpi sul ferro e uno sull'incudine, sempre, e quando ne batte due sull'incudine vuol dire che sta pensando. È largo come la sua porta, ha la barba bruciata da una parte sola, e da quella parte non sente: ci lavora di profilo da trent'anni.\n\n«Cos'hai rotto?» dice.\n\nÈ il suo modo di dire buongiorno.",
      "scelte": ["Gli fai vedere l'anello della bestia", "Gli fai vedere la mano, e l'anello che non viene via", "Ti metti al mantice, che è solo", "Gli chiedi dei segni sui chiodi", "Gli dai il gancio da affilare", "Guardi gli attrezzi appesi al muro"]
    },
    "303": {
      "text": "[!visita*>=1] In una giornata d'inverno c'è tempo per tre posti, a starci come si deve. Per cinque no: qui un discorso, prima di cominciare, gira intorno al tempo, alle galline e a chi ha la tosse.\n\n[!visita*>=1] La locanda fuma. Alla fucina Dorran sta già battendo. Il mulino si sente da qui, e Ulla è ai piedi dell'albero con il suo cucchiaio. I Brack hanno le tende oltre l'ultima casa, sulla strada del Passo, e a quanto pare stanno legando i fagotti.\n\n[visita*>=1&!visita*>=2] Mezzogiorno è passato da poco. Prima che faccia buio hai tempo per altri due posti: d'inverno, qui, il pomeriggio è una specie di scusa.\n\n[visita*>=2&!visita*>=3] Il sole è già sopra i tetti del Passo e non ha intenzione di fermarsi. Ancora un posto, e poi accendono i fuochi.\n\n[visita*>=3] La luce se ne va tutta insieme, come l'acqua da un secchio. Dalle strade arrivano quelli di turno, con la legna in braccio e il collo tirato dentro il bavero. Per oggi hai chiesto abbastanza; qualcuno, a vedere come ti guarda, direbbe di più.",
      "scelte": ["Alla locanda, da Grette", "Alla fucina, da Dorran", "Al mulino, da Wim", "Sotto l'albero, da Ulla", "Al campo dei Brack", "Resti a vedere che accendano i fuochi"]
    },
    "305": {
      "text": "Ci resti finché le ginocchia non le senti più. Lei finisce l'ultimo, lo piega, lo mette in cima agli altri. Poi si sciacqua la faccia. Si tira i capelli dietro le orecchie, controlla nell'acqua come stanno, se li rifà. Si asciuga le mani sul grembiule: prima una, poi l'altra.\n\nPrende in braccio la pila e si incammina lungo il canale, dalla parte del mulino, rasente al muro. A casa, quando si fa tardi, si rientra così.",
      "scelte": ["Le vai dietro", "Tagli per gli orti e arrivi prima"]
    },
    "306": {
      "text": "Allinea cinque rami sul banco e cuce il bottone al cartoncino senza guardarti. Un affare onesto: tu hai cinque rami e lei ha sei bottoni.\n\n«E dove l'avresti trovato?»\n\nNella pancia di una bestia, dici. Grette ride, perché hai la faccia di uno che scherza, e continua a ridere anche quando quella faccia non ce l'hai più.",
      "scelte": ["Torni al banco"]
    },
    "307": {
      "text": "Li accendono sempre nello stesso ordine: Argine, Sale, Guado, Passo, Mulino. Ogni strada che esce da Hask ha il suo fuoco in fondo, e quando un fuoco ha preso, chi è di turno lo grida. Le grida fanno il giro del paese e tornano in piazza. Cinque. Solo allora la gente chiude le porte.\n\n[secchi] Il grasso è quello di ieri sera. Prende subito e fa una fiamma alta, che in punta tira al verde. Dicono tutti che sono anni che non si vedeva un grasso così.\n\n[sepolta] Di grasso ne è rimasto poco e stanno raschiando i barili. Le fiamme restano basse. La gente le guarda, e poi qualcuno guarda te.\n\nDa qualche parte, la notte, la devi passare.",
      "scelte": ["In piazza, con quelli di turno", "All'Argine, a fare compagnia a Bram", "Al mulino, che Wim ti ha detto di passare", "A casa tua"]
    },
    "308": {
      "text": "[!#321] Di notte, nelle canne, gli occhi servono solo a farseli graffiare. Vai a orecchio, e a orecchio c'è una cosa che non torna.\n\n[#321] Torni al punto di prima, con gli stivali pieni.\n\nLa voce sta dritta davanti a te, sull'acqua aperta, vicina. Ogni due versi però si sente battere, come battono i panni sulla pietra, e i colpi vengono da destra, dal canale.\n\n[!vo-odo] A sinistra un remo picchia contro qualcosa di duro e qualcuno dice una parolaccia.",
      "scelte": ["Dritto, verso la voce", "A destra, dove battono i panni", "A sinistra, verso la parolaccia"]
    },
    "310": {
      "text": "«Il tuo non l'ho fatto io. Tu sei arrivato già fatto.»\n\nI forestieri il chiodo se lo portano dietro, oppure se ne fanno fare uno quando si fermano. I conti li tiene Ulla, lui fa il ferro e basta. Poi ci pensa: due colpi sull'incudine.\n\n«A dire la verità» dice, «non è mai venuto nessuno a chiedermi di fartelo.»",
      "scelte": ["Dici che chiederai a Ulla"]
    },
    "311": {
      "text": "Chiudi gli occhi, tanto quella luce serve più a lei. E la senti: l'acqua che le cola dalla pancia; le unghie che cercano il legno; un colpetto di ferro, là dentro, contro qualcosa di molle, ogni volta che respira. Senti anche che sta per buttarsi a sinistra.\n\nÈ una cosa che sai fare da dodici anni e non l'hai mai detta a nessuno, nemmeno al fuoco. (Io l'ho capito da come giri la testa.) In bocca ti viene un sapore di chiodo, e stavolta ci resta."
    },
    "318": {
      "text": "Fuori fa un freddo che si sente nei denti. I cinque fuochi sono accesi, uno per strada, e di solito ti basta vederli per tornare a letto. (Contali, finché ci sono.) Il cane della locanda, che abbaia anche alla luna, stanotte sta zitto.\n\nL'odore viene dalla legnaia: ferro, pelo bagnato, sangue, e una cosa che conosci e a cui non trovi il nome. Saranno venti passi.",
      "scelte": ["Alzi la lampada e vai dritto", "Rientri e metti il paletto", "Fai il giro largo, da dietro"]
    },
    "320": {
      "text": "Il mulino sta in fondo alla strada che porta il suo nome, con l'acqua da una parte e il fienile dall'altra. La ruota gira e la macina tace. Sul filo ci sono quattro lenzuola, stese coi bordi che combaciano: in tutta Hask non c'è un bucato steso così, e qui vivono due maschi.\n\nWim ti apre con la farina nelle sopracciglia. «Il grasso lo prende Pell» dice, perché di solito vieni per quello. Intanto sposta una sedia per farti sedere. Poi ne sposta un'altra.",
      "scelte": ["Ti siedi a tavola", "Chiedi chi stende così bene", "Vai a cercare Pell", "Vai a vedere cos'ha la ruota"]
    },
    "321": {
      "text": "L'acqua comincia prima di quanto credevi, ed è tiepida. In questa stagione dovrebbe esserci già il ghiaccio.\n\nLa voce ha finito la strofa. «Per strizzare ci vogliono in due» dice, e lo dice a te.",
      "scelte": ["Un passo", "Te la scrolli di dosso e segui i colpi sulla pietra", "Ti tappi le orecchie e torni indietro"]
    },
    "323": {
      "text": "Dorran ti prende la mano come se fosse un attrezzo, la rigira, la scalda vicino al fuoco. Prova con la pinza piccola; poi con l'olio; poi ti guarda in faccia per vedere se fa male, e siccome fa male smette.\n\n«Si può tagliare» dice. «L'anello, dico.»\n\nLa mano te la riprendi così in fretta che gli porti via la pinza. (Dodici anni che racconti in giro di volertelo togliere. Io tengo il conto.)\n\n«O anche no» dice Dorran, e si riprende la pinza.",
      "scelte": ["Ti metti la mano in tasca"]
    },
    "328": {
      "text": "Perdi cinque rami e, da come li intascano, avresti detto cinquanta. «È il polso» ti spiega Till. «Voi che lavorate coi ganci avete il polso rigido.» Jorn dice che il polso non c'entra niente, e da lì in avanti di te si dimenticano.",
      "scelte": ["Torni al banco"]
    },
    "329": {
      "text": "La mola la gira lui, col piede. Il gancio lo tieni tu, perché sul tuo gancio non ci mette le mani nessun altro, e Dorran queste cose le capisce senza che gliele spieghi.",
      "dopo": "Alla fine ci passi il pollice, e il pollice se ne accorge dopo. Ha retto buoi, questo gancio; adesso, volendo, ci si può anche fare la barba. A te servirebbe.",
      "scelte": ["Lo rimetti alla cintura"]
    },
    "330": {
      "text": "[tenuto] Pell ti aspetta sulla porta con un fagotto. Dentro c'è un vestito azzurro, da ragazza.\n\n[tenuto&vestito] «Non è della mamma» dice Pell. Lo sapevi già. «Se la trovi» dice, e poi non sa come finire la frase. «Tanto a me non sta.»\n\n[tenuto&!vestito] Ci dorme col naso dentro da quando è cominciato il freddo, e fino a ieri era convinto che fosse della mamma. «Se la trovi» dice, e poi non sa come finire la frase. «Tanto a me non sta.»\n\n[!tenuto] Wim ti mette in mano un vestito azzurro, da ragazza, piegato male. Stava nel letto di Pell. «Portalo via» dice. «Non è di nessuno.» Poi, siccome è un uomo preciso, ci ripensa. «Di qualcuno sarà.»\n\nDietro di lui, in cucina, la tavola è già apparecchiata per mezzogiorno.",
      "scelte": ["Lo pieghi meglio e lo metti via"]
    },
    "332": {
      "text": "Comincia dalle mani. Il gancio ti cade perché non ti ricordi più come si tiene, e poco dopo non ti ricordi nemmeno che cos'è.\n\nTi metti a quattro zampe per stare più comodo. Il tuo nome ce l'hai ancora; lo dici due o tre volte, per sicurezza, e ogni volta ne viene fuori un po' di meno.\n\nTi ho seguito per un bel pezzo. Sei grosso, sei goffo, e il fuoco ti piace ancora, però non ti avvicini. A Hask adesso dicono che ce ne sono due. Anche al secondo hanno dato un nome, e l'hanno scelto male come l'altro."
    },
    "333": {
      "text": "La finestra c'è. Dà sulla palude, è spalancata, e il davanzale è bagnato.\n\nIl difficile è che le finestre dei mulini le fanno strette, e te no. Ti ci incastri una prima volta con le spalle e una seconda con l'orgoglio. Dal fienile, te lo posso assicurare, qualcuno ha riso.",
      "scelte": ["Spingi", "Ti sfili il giaccone e passi di fianco, senza un rumore", "Torni in cucina"]
    },
    "335": {
      "text": "Pell è già sul bordo del canale. È scalzo, in camicia, con la brina nei capelli, e ha la faccia di uno che è in ritardo per cena e sa che c'è qualcosa di buono. Cammina verso l'acqua con le mani avanti.\n\nGli mancano quattro passi. A te dodici.",
      "scelte": ["Ti butti"]
    },
    "336": {
      "text": "Resti al buio con una mano sul paletto. Il vecchio bussa, poi bussa col piede, poi dice una cosa su tua madre che non può sapere. (Da dietro la legnaia si sente tutto.) Se ne va per primo lui.\n\n[bottiglia] Sverre resta. Parla piano, con la bocca contro il legno. «Se era un anello» dice, «non farlo vedere a nessuno. Neanche a noi.» Poi corre dietro al fratello e inciampa nello steccato.\n\n[!bottiglia] Sverre resta ancora un po'. Lo senti che prende fiato per dire qualcosa, e poi lo stesso fiato che esce senza niente dentro. Corre dietro al fratello e inciampa nello steccato.",
      "scelte": ["Aspetti un po', poi accendi il fuoco"]
    },
    "337": {
      "text": "Ho sentito Bram che urlava. Il tempo di arrivare, e i cani ti stavano già portando verso l'acqua, uno per manica.\n\nLi ho convinti a lasciarti.\n\nTi ho messo vicino a quello che restava del fuoco, che un po' di caldo lo faceva ancora, e al ragazzo ho fatto segno di andare a chiamare qualcuno. È rimasto lì con la forcella in mano a guardarmi. È coraggioso, quel Bram. Anche un po' lento.\n\nHask domani avrà bisogno di uno scuoiatore. Questo è un peccato, perché tre carcasse così, tutte insieme, non le avevi mai viste."
    },
    "346": {
      "text": "Pell arriva che il sole è appena su, con un secchio per mano e i capelli ancora schiacciati dalla parte del cuscino. È il figlio del mugnaio: dodici anni, tutto ginocchia, e ogni mattina viene a prenderti il grasso per i fuochi.\n\n[secchi] Glieli riempi fino all'orlo; lui prova a sollevarli tutti e due insieme e per poco non resta lì piegato.\n\n[sepolta] Gli dici che oggi grasso non ce n'è. Pell guarda i secchi, poi te. «Ne abbiamo per due notti» dice. «Tre, se non tira vento.»\n\n[!cancellate] Poi vede le orme. Ci mette dentro un piede e gliene avanza parecchio. «È stata la Zitta» dice, e prima di mezzogiorno lo saprà tutto il paese.\n\n[!cancellate&!vista] (La Zitta è una bestia grossa che gira qui intorno e non fa mai un verso. Nome scelto malissimo, secondo me, ma a me non ha chiesto niente nessuno.)\n\nDalla tasca tira fuori la colazione: due focacce, ancora calde. Una la morde. L'altra la tiene lì.\n\n«E quella?» dici.\n\n«Quella è per» dice Pell.\n\nE resta con la bocca aperta. Guarda la focaccia, guarda la strada del mulino, torna alla focaccia. Hai presente quando in fondo alla scala ti aspetti un altro gradino? Quella faccia lì.\n\nPoi la mangia, in fretta.",
      "scelte": ["Gli chiedi chi c'è al mulino, oltre a lui", "Gli fai vedere l'anello", "Lo lasci andare"]
    },
    "347": {
      "text": "Li segui dall'altra parte della siepe. Parlano forte, come tutti quelli che hanno paura del buio. Il vecchio fa il conto dei danni: al passo c'è un capitano che il ferro con quella riga lo paga quaranta rami, e quaranta rami li hanno appena persi, e lui sa benissimo di chi è la colpa. Sverre lo lascia finire.\n\n«Quella che l'ha morsa era grossa» dice poi. «E quando siamo arrivati noi se n'è andata. Poteva restare.»\n\n«E allora?»\n\n«Allora niente.»\n\n(Dei due il più sveglio è lui, e non glielo dice mai nessuno. Volevo dirlo io.)",
      "scelte": ["Torni a casa e accendi il fuoco"]
    },
    "348": {
      "text": "Due paletti, la corda a un palmo da terra e il nodo che usi per le volpi. Ci metti meno di quanto ci metto io a dirlo. Partono in due, insieme, e insieme finiscono col muso nella brace; poi tornano in acqua, uno con ancora il paletto dietro.\n\nQuello grosso è rimasto a guardare. La corda la scavalca, una zampa per volta.",
      "scelte": ["Ti sputi sulle mani"]
    },
    "350": {
      "text": "Stamattina Dorran batte solo sull'incudine. Quando vede il gancio si sposta alla mola senza dire niente, e comincia a girare col piede.",
      "dopo": "Ci passi il pollice, e il pollice se ne accorge dopo. Dorran non vuole i rami. Poi li prende, perché se no domani a Hask non si sa più che giorno è.",
      "scelte": ["Lo rimetti alla cintura"]
    },
    "352": {
      "text": "Il vecchio sta litigando con una fibbia e Sverre gli regge il discorso. Hai il tempo di cinquanta respiri, e ne usi dieci per abituarti all'odore.",
      "cerca": [["Una cassetta vuota", "Di ferro, foderata di feltro. Nel feltro è rimasta la forma di quello che ci viaggia dentro: un chiodo, uno solo. Sul coperchio c'è il timbro della Veglia, e trenta tacche."], ["Una lettera", "«Quaranta rami per ogni anello di ferro con la riga spezzata. Ottanta per chi lo porta, VIVO.» Vivo è sottolineato. «In buono stato» pure, ma con meno convinzione. Firmato: capitano Rauk."], ["Una mappa", "I villaggi della decima, ognuno con le sue crocette. Hask ne ha trenta, belle in fila. Nerrin non ne ha: qualcuno l'ha cancellata con una riga, calcando tanto che la carta si è rotta."]],
      "scelte": ["Esci come sei entrato"]
    },
    "353": {
      "text": "Dall'altra parte del tronco Ulla crede di essere sola, e mentre gratta parla. Un nome a ogni passata di cucchiaio.\n\n«Tove. Arn. Ebbe, che aveva la barca. La piccola Sunnive, coi suoi denti. Linne.»\n\nIl cucchiaio si ferma.\n\n«Linne» dice ancora. Poi ricomincia da capo: «Tove. Arn.»\n\nTu a Hask ci stai da dodici anni, e la gente la conosci dalla parte dei soldi, cioè bene. Di questi qui non ne conosci nemmeno uno.",
      "scelte": ["Fai rumore con gli stivali e torni da lei"]
    },
    "354": {
      "text": "L'acqua torna liscia. Adesso che non ringhia più nessuno ci si accorge che manca anche la canzone; o meglio, c'è, ma si è spostata. Bram tende un orecchio, e con quelle orecchie ci mette poco.\n\n«È dall'altra parte» dice. «Al mulino.»\n\n[chiamapell] Poi vi viene in mente a tutti e due la stessa cosa, e la dice lui: «Pell.»",
      "scelte": ["Corri al mulino", "Tagli per le chiuse vecchie, che non le usa più nessuno", "Non lo lasci solo: resti con Bram fino a giorno"]
    },
    "355": {
      "text": "In fondo al corridoio c'è una porta chiusa a chiave. «È il magazzino» dice Wim dalla cucina, e tu non avevi chiesto niente. Da sotto passa aria fredda; e un odore di sapone, per come me l'hai raccontato, che ti ha fatto voltare la testa verso la finestra senza sapere perché.",
      "scelte": ["Gli chiedi la chiave, con le buone", "Con un ferretto e un po' di pazienza", "Esci e cerchi una finestra", "È il magazzino. Lasci stare"]
    },
    "361": {
      "text": "«Io?» dice Sverre, e si gira a vedere se c'è qualcun altro. A quanto pare non glielo avevano mai chiesto.\n\nGli piacerebbe un mestiere fermo. Con una porta, e lui dietro la porta. Ci ha pensato anche bene: dove, quanto costa, il colore. Poi guarda verso le tende, dove il vecchio sta prendendo a calci un fagotto che non si chiude.\n\n«Ma lui, poi» dice, «la mattina chi lo sveglia?»",
      "scelte": ["Non hai una risposta"]
    },
    "362": {
      "text": "Ti è bastato il vento: fieno, cuoio bagnato, pane di tre giorni. C'è un ragazzo nel fienile del mulino, convinto che non lo sappia nessuno. Riempi la scodella, la posi sullo steccato e dici ad alta voce, alla strada, che stanotte gela.\n\nPoi rientri senza voltarti. La scodella l'hai ritrovata lavata. Male, ma lavata.\n\nDi tutto quello che ti ho visto fare in dodici anni, questa sta fra le prime tre. Le altre due te le dico quando te le meriti.",
      "scelte": ["Vai a dormire"]
    },
    "367": {
      "text": "Lo posi sul cartoncino, al suo posto, e dici che l'hai trovato per strada. Grette va a prendere un ago. Lo cuce lì, in piedi, davanti a tutti, col filo del colore sbagliato, e nessuno in quella locanda si azzarda a fare una battuta, perché il coltello è rimasto a portata di mano.\n\nQuando ha finito ti taglia una fetta di formaggio. È spessa due dita. Till Vesk dice che una cosa del genere non l'ha mai vista, e chiede se la può misurare.",
      "scelte": ["Mangi, e torni al banco"]
    },
    "368": {
      "text": "Dall'Argine al mulino, al passo, ci vuole il tempo di una pipa. Tu hai quarantadue anni, un ginocchio che scricchiola e mezza bestia di giaccone addosso. Attraversi la piazza di corsa, e la gente si tira indietro: uno scuoiatore che corre non l'aveva mai visto nessuno."
    },
    "369": {
      "text": "Bram è contento di vederti, e per dimostrartelo ti cede il ceppo asciutto. Ha una forcella più alta di lui e una mela in tasca, che dividete.\n\n[cera] Nell'altra tasca ha la cera. Te la fa vedere, perché tu sappia che ce l'ha.\n\nDal fuoco all'acqua ci saranno trenta passi. Oltre, le canne. Bram parla di una cosa che vorrebbe comprare a primavera; parla tanto che ti accorgi dopo, quando smette, che stava aspettando qualcosa. «Di solito comincia adesso» dice.\n\nGli dici che vai a prendere altra legna, e che torni subito.",
      "scelte": ["Fai venti passi verso la catasta"]
    },
    "370": {
      "text": "Till cancella la lavagnetta con la manica per riscriverla meglio, e così si perde il conto di vent'anni. Litigano. Tu intanto ti metti in tasca i cinque rami e finisci la birra di Jorn, che lì a scaldarsi non serviva a nessuno.",
      "scelte": ["Torni al banco"]
    },
    "371": {
      "text": "È facile, dice Pell: lui dice un pezzo e tu lo ripeti. Hai la voce di una carrucola, ma Pell è un ragazzo educato e mentre canti guarda da un'altra parte.",
      "dopo": "Ve la fate due volte, e alla seconda Pell batte il tempo col tallone.\n\n«Secondo te cosa vuol dire?» chiede.\n\nSecondo te vuol dire che qualcuno lavava i panni e si annoiava. (Può darsi. Però le lenzuola si strizzano in due, uno da una parte e uno dall'altra, e c'è modo e modo di girarle.)",
      "scelte": ["«E a te chi la cantava?»", "Torni da Wim"]
    },
    "373": {
      "text": "Hai la voce di una carrucola. Stanotte però basta che sia forte.",
      "dopo": "Pell si ferma con una gamba di là e una di qua. Cantate in due, tu e lei, e non andate a tempo; lui gira la testa da una parte e dall'altra. Al quarto verso tira dentro la gamba. Sbadiglia, si sdraia sul pavimento e si addormenta sul serio, con la bocca aperta.\n\nFuori la voce si è fermata a metà di una parola. Credo che nessuno, finora, gliel'avesse cantata indietro.\n\nDopo un po' bussano alla porta.",
      "scelte": ["Vai a vedere"]
    },
    "378": {
      "text": "In piazza si sta bene finché qualcuno ha voglia di raccontare. Jorn Vesk racconta di un inverno così freddo che le parole gelavano per aria, e in primavera si sentivano tutte insieme. Till dice che l'ha raccontata meglio suo padre.\n\nTu guardi l'albero. Ulla, che a quest'ora dovrebbe dormire, passa rasente al tronco con una lanterna e una coperta, e gira dietro. Il catenaccio si sente appena.\n\n«Va a vedere le mele» dice Jorn, e nessuno ci trova niente di strano. Quando finisce la storia dopo, Ulla non è ancora tornata su.",
      "scelte": ["Ti scaldi le mani"]
    },
    "379": {
      "text": "[#254] Odo ti ha scaricato sul gradino ed è già lontano, all'indietro.\n\nDietro al mulino il canale è largo sei passi, e il fondo non si vede nemmeno d'estate. Ti metti contro il muro, sotto la grondaia. Gocciola. La finestra di Pell è lì a due braccia, chiusa.\n\nLei arriva lungo la riva con le lenzuola in braccio e ti passa davanti. Se ti ha visto, non lo dà a vedere.",
      "scelte": ["Ti metti in mezzo, davanti alla porta", "La lasci passare", "Non togli gli occhi dalla finestra di Pell"]
    },
    "381": {
      "text": "Sverre ti aiuta a metterti seduto, il che è quasi peggio, e intanto il vecchio ti apre la mano un dito alla volta. Con l'altra mano ci prova anche, già che c'è: tira, gira, ci sputa sopra. Quello non viene.\n\nTi lasciano cinque rami sulla soglia. «Siamo gente onesta» dice il vecchio.",
      "scelte": ["Rientri e accendi il fuoco"]
    },
    "383": {
      "text": "[primo-a] È sul gradino del canale, dove le donne lavano. C'è già mezza Hask, in cerchio, e nessuno si è portato il bucato. Sulla pietra hanno messo un fagotto bianco, lungo, dritto.\n\n[primo-a] È Pell. Wim è arrivato prima di te, senza scarpe, e gli sta rimboccando il lenzuolo intorno ai piedi. «Se no si scopre» dice.\n\n[primo-b] È all'Argine. C'è già mezza Hask, in cerchio. Dove ieri c'era il fuoco adesso c'è un fagotto bianco, lungo, dritto; accanto hanno appoggiato una forcella, e la forcella è pulita.\n\n[primo-b] È Bram. Lo sai prima di scostare la tela, perché sotto la tela si vedono le orecchie. Quando la voce non ha avuto Pell, ha chiamato lui. Finalmente, avrà pensato.\n\n[primo-c] È all'Argine. C'è già mezza Hask, in cerchio. Dove ieri c'era il fuoco adesso c'è un fagotto bianco, lungo, dritto. Bram gli sta seduto vicino e piange. Ha ancora la cera nelle orecchie, e chiede a tutti cosa hanno detto.\n\n[primo-c] È Till Vesk. Era andato a portargli una coperta. Jorn gli sta dicendo di alzarsi, che va bene, che ha controllato, che il punto era suo.",
      "scelte": ["Ti fanno passare"]
    },
    "387": {
      "text": "[!al*>=3] Ulla gratta. Ogni tanto pulisce il cucchiaio nello scialle e ti guarda come si guarda una pentola che ci mette troppo.\n\n[al*>=3] «Basta così» dice Ulla. «L'albero è stanco.» L'albero, a vederlo, sta benissimo.",
      "scelte": ["Le chiedi del tuo chiodo", "Le fai vedere l'anello della bestia", "Guardi i chiodi da vicino", "Fai il giro dietro al tronco", "Appoggi l'orecchio alla corteccia", "Torni in mezzo alla piazza"]
    },
    "389": {
      "text": "Ti metti in ginocchio e ci infili il naso, con mezza Hask che si sta alzando dal letto. Arriva tutto insieme: fango, sangue di stanotte, cenere di quercia, resina. E sotto, molto sotto, ferro caldo e un sapone che in paese non vende nessuno.\n\nTi viene fame. Quella di quando si rientra a casa, hai presente?\n\nSul resto di quell'odore preferirei che non ti pronunciassi.",
      "scelte": ["Ti rialzi e metti su l'acqua", "Ti rialzi e le cancelli con la scopa"]
    },
    "395": {
      "text": "Sono tanti che a guardarli insieme non se ne vede nessuno. Allora li guardi uno alla volta, come quando cerchi le pulci.",
      "cerca": [["Un buco", "Largo un dito, all'altezza della tua spalla. Il bordo è fresco e cola resina, ancora chiara. Qui un chiodo c'era fino a quest'autunno."], ["Altri buchi, chiusi", "Vecchi, gonfi, guariti. Stanno tutti alla stessa altezza, che è quella comoda per uno che lavora in piedi. Ne conti ventinove."], ["Un chiodo storto", "Piantato da un padre, di fretta. Sotto, inciso col coltello, c'è scritto MASCHIO. Poi una riga sopra. Poi FEMMINA."]],
      "scelte": ["«E questo buco chi l'ha fatto?»", "Non chiedi niente"]
    },
    "397": {
      "text": "Lo spago cede al primo colpo. Il vecchio resta con la bocca aperta e il collo storto, e quello che fa più impressione è che non urla: tira il fiato, come chi si è tolto uno stivale stretto.\n\nSverre si mette in mezzo a braccia larghe, girato dalla parte sbagliata. Ci puoi giurare che l'ha fatto apposta.",
      "scelte": ["Te ne vai senza correre"]
    },
    "399": {
      "text": "«Se non torno» spieghi, «almeno mi sono comprato un paio di stivali nuovi.»\n\nNon ride quasi nessuno, però Grette conta dieci rami e te li mette in mano. Dal tetto del fienile, alla parola stivali, è venuta giù una tegola.",
      "scelte": ["Ringrazi e ti prepari"]
    }
  },
  "commenti": {
    "fosso": {
      "forte": ["Questa l'hanno sentita fino alla locanda.", "Il gancio entra e tu tiri. È un mestiere, in fondo.", "Ecco. Così si fa, e nessuno che ti guardi."],
      "bene": ["La prendi di striscio, e lei se la prende a male.", "La prendi bassa, dove non se l'aspettava.", "Colpisci dove il pelo è rado. Anni di pratica."],
      "pari": ["Vi fate male tutti e due, con grande impegno.", "Lei morde, tu tiri. Il pavimento era pulito, stamattina.", "Nessuno dei due ha voglia di smettere per primo."],
      "male": ["Denti nel giaccone, e sotto il giaccone ci sei tu.", "Ti sbatte contro il banco. Il banco regge.", "Questa faceva male anche solo a sentirla."],
      "nulla": ["Ferro contro denti, e tutti restano dov'erano.", "Vi girate intorno come due che si devono dei soldi."]
    },
    "sverre": {
      "forte": ["Sverre dice «ahi» e poi chiede scusa.", "Gli arriva dove il fratello ha già dato oggi."],
      "bene": ["Lo prendi sull'orecchio. Lui era convinto di averla schivata.", "Un gomito nelle costole, il tuo, e neanche tanto per sbaglio."],
      "pari": ["Vi prendete insieme, e insieme vi piegate in due.", "Il vecchio dà consigli a tutti e due."],
      "male": ["Di gomiti ne ha davvero troppi.", "Ti arriva dritto sul naso, che tanto peggio di così non può diventare."],
      "nulla": ["Scivolate tutti e due sul fango e fate finta di niente.", "Un pugno a testa, e due buchi nell'aria."]
    },
    "cane": {
      "forte": ["Finisce nella brace e fa il rumore di uno straccio bagnato.", "Lo prendi al volo. Dentro è quasi tutta acqua."],
      "bene": ["Un calcio dove un cane vivo avrebbe le costole.", "Il gancio lo gira, e lui resta lì a chiedersi da che parte era."],
      "pari": ["Ti morde il braccio mentre gli dai una ginocchiata. Puzzate uguale.", "Rotolate tutti e due giù per l'argine e tornate su."],
      "male": ["I denti sono marci, ma ce li ha ancora tutti.", "Ti si appende alla manica, e nella manica c'è il braccio."],
      "nulla": ["Chiude la bocca un palmo troppo in là. Esce un po' d'acqua.", "Scivola sulla brina, e scivoli anche tu."]
    },
    "capo": {
      "forte": ["Guaisce una volta sola. È il primo rumore che fa.", "Lo prendi sotto, dove il pelo è già andato via."],
      "bene": ["Gli porti via un pezzo d'orecchio e lui non se ne accorge subito.", "Arretra di un passo. Bram grida bravo, a te o a lui."],
      "pari": ["Vi tenete per la gola come due vecchi amici.", "Lui ha la tua manica e tu hai la sua."],
      "male": ["Ti viene addosso con tutto il peso, e gocciola.", "Ti prende alla coscia e scuote, come si fa coi topi."],
      "nulla": ["Girate intorno al fuoco spento. Lui ha più tempo di te.", "Salta, e tu eri già da un'altra parte."]
    }
  }
};
