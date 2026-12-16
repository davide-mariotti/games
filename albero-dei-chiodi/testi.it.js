// Tutti i testi. Per un'altra lingua basta un file uguale con i testi tradotti. Un paragrafo che comincia con [condizione] si vede solo se è vera.
window.TESTI = {
  "interfaccia": {
    "ritira": "Ritiri il dado",
    "ritiraNota": "Una volta sola in tutto, e ti tieni quello che viene",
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
    "talenti": "Cosa sai fare",
    "talentiTesto": "Dodici anni di mestiere insegnano parecchio. Scegline cinque. Ognuno apre strade tue; quelle che non puoi prendere le troverai scritte lo stesso, spente, così sai cosa ti sei perso.",
    "talentiMancano": "Ne mancano {n}",
    "talentiFatto": "Questi cinque",
    "dado": "Toccalo, trascinalo, o tienilo premuto per scuoterlo",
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
    "tuoAttacco": "Il tuo Attacco: {tot}",
    "combatti": "Combatti",
    "prova": "Serve almeno {n}",
    "provaRiuscita": "{tot}: ti è andata bene",
    "provaFallita": "{tot}: non basta",
    "lampadaSpenta": "La lampada si spegne.",
    "scheda": "Scheda",
    "chiudi": "Chiudi",
    "armi": "In mano",
    "zaino": "Zaino: {n} su 8",
    "cimeli": "Addosso",
    "ricordano": "Chi si ricorda di te",
    "nessuno": "Per ora nessuno.",
    "usa": "Usa",
    "pensaci": "Pensaci: Ruggine −2",
    "pensatoGia": "Ci hai già pensato",
    "bestia": "da bestia",
    "serve": "serve {nome}",
    "costa": "{n} rami, ne hai {ho}",
    "avvisi": { "vita": "Vita {n}", "rami": "Rami {n}", "ruggine": "Ruggine {n}", "prendi": "Prendi: {x}", "lascia": "Non hai più: {x}", "pieno": "Lo zaino è pieno: {x} resta lì", "mangia": "Mangi una razione", "coniglio": "Nei lacci c'era un coniglio: la razione resta nello zaino", "ricorda": "Si ricorderà di te: {x}", "segno": "{x}", "dimentica": "Non si ricorda più di te: {x}" },
    "capitoloDopo": "Volta pagina: il capitolo dopo",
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
    "modi": { "picchia": ["Picchi", "dai e prendi il giusto"], "rischia": ["Rischi", "tutto addosso, senza riparo"], "coperto": ["Ti copri", "poco male, ben riparato"] },
    "porti": "Cosa ti porti via",
    "talentoNuovo": "Un talento in più",
    "talentoNuovoTesto": "Sei giorni così qualcosa insegnano. Scegline uno, e te lo tieni.",
    "crescita": "E poi una di queste due",
    "crescitaTesto": "O picchi un po' più forte, o reggi un po' di più.",
    "piuAttacco": "Attacco +1",
    "piuVita": "Vita +3",
    "letture": "Hai letto {n} sezioni su {m}, e messo insieme {a} indizi su {b}.",
    "talentoFatto": "Questo",
    "talentoManca": "Scegline uno",
    "salvata": "La scheda di {nome} è da parte, su questo apparecchio. Il secondo libro riparte da qui.",
    "alSeguito": "Al libro secondo. Quattro dita",
    "finito": "Fine del libro primo",
    "senzaPrologo": "Salta il prologo",
    "senzaPrologoNota": "Se hai già giocato: due dadi, i talenti e si parte.",
    "regole": "Come si gioca",
    "comeFunziona": "Come funziona",
    "taccuinoBreve": "Taccuino",
    "adesso": "Cosa devi fare",
    "pagine": { "zaino": "Zaino", "tu": "Tu", "taccuino": "Taccuino", "regole": "Regole" },
    "zainoAiuto": "Il grasso di tasso lo usi tu, da qui, quando vuoi. Il resto serve da solo: se un oggetto può aiutarti, nella pagina compare una scelta in più.",
    "postiLiberi": "Posti liberi: {n}.",
    "zainoPieno": "È pieno. Per prendere altro devi lasciare qualcosa.",
    "terraAiuto": "Quello che lasci resta qui finché non volti pagina.",
    "cimeliAiuto": "Non occupa posto nello zaino.",
    "ricordanoAiuto": "A ciascuno puoi pensare una volta sola, e la Ruggine scende di due.",
    "spiegaNumeri": { "vita": "A zero si ricomincia il libro da capo.", "attacco": "Negli scontri si confronta con quello dell'altro.", "rami": "I soldi di qui.", "ruggine": "Sale quando fai cose da bestia. A dieci non torni più indietro." },
    "mosse": { "guardia": "Sta in guardia.", "slancio": "Prende slancio.", "scoperto": "Si scopre.", "buio": "Al buio." },
    "consigli": { "guardia": "Contro chi sta in guardia conviene picchiare.", "slancio": "Questo arriva forte: copriti.", "scoperto": "Non può difendersi: rischia." },
    "faiPrendi": "fai {f}, prendi {p}",
    "conto": "Dado {d}{g}: togli {f}, perdi {p}.",
    "contoPiu": ", +{g} di Attacco",
    "contoMeno": ", −{g} di Attacco",
    "prova1": "Gli dai il primo colpo",
    "basta": "Basta così"
  },
  "talenti": {
    "passo": ["Passo leggero", "Arrivi dove gli altri ti sentirebbero."],
    "lacci": ["Lacci", "Nodi, trappole e cena: quando c'è da mangiare non consumi razioni."],
    "fiuto": ["Fiuto", "Senti gli agguati e chi si nasconde. +1 Attacco quando te l'aspettavi."],
    "sentieri": ["Sentieri vecchi", "Leggi strade, tracce e scritte che gli altri hanno dimenticato."],
    "conciata": ["Pelle conciata", "Ogni colpo che prendi in uno scontro fa un danno in meno."],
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
    "azzurro": ["Vestito azzurro", "Da ragazza, con le maniche giuste. Sa di sapone."],
    "dado": ["Dado d'osso", "Un angolo è limato."],
    "pelle2": ["Pelle dell'argine", "Morbida, senza un difetto. Vale dodici rami."],
    "striscia": ["Striscia di tela", "Ricamata in rosso: una goccia, due tacche."],
    "chiodo": ["Chiodo di Linne", "Una goccia, due tacche. È tiepido."],
    "tenaglia": ["Tenaglie di Nerrin", "Dorran le teneva per qualcuno. In mano ti stanno bene."],
    "martello": ["Martello delle nascite", "Piccolo. Dorran lo presta, e lo rivuole."]
  },
  "persone": {
    "fienile": ["Il ragazzo del fienile", "Non sai come si chiama. Ha lavato la scodella."],
    "grette": ["Grette", "Le hai riportato un bottone."],
    "dorran": ["Dorran", "Gli hai fatto la punta a un chiodo."],
    "pell": ["Pell", "Ti ha fatto vedere una cosa che non sa nemmeno suo padre."],
    "sverre": ["Sverre", "Sei l'unico che gli ha chiesto cosa vuole fare."],
    "bram": ["Bram", "Avete passato la notte sullo stesso ceppo."],
    "odo": ["Odo", "Si è tolto un tappo, per sentirti."],
    "arn": ["Arn", "Ti ha portato in groppa."],
    "ebbe": ["Ebbe", "Un ramo a testa. Ti ha fatto lo sconto."],
    "linne": ["Linne", "L'hai chiamata per nome."],
    "ulla": ["Ulla", "Le hai chiesto di Holm."]
  },
  "altro": {
    "orecchie": "A occhi chiusi",
    "bottiglia": "Sverre ha bevuto da te",
    "affilato": "Gancio affilato",
    "presto": "Sei partito subito",
    "sorpresa": "Dormiva",
    "scafo": "HANNO CAVATO LINNE.|NON BERE.",
    "dgrette": "Grette",
    "dpatto": "Quattro martellate",
    "ddorran": "Dorran",
    "dbram": "Bram",
    "dodo": "Odo",
    "dlibero": "Il formaggio",
    "dsegue": "Lei ti segue",
    "dwim": "Wim",
    "dzitta": "Qualcuno sul tetto",
    "cera": "Cera",
    "versogiusto": "Sai da che parte gira"
  },
  "nemici": {
    "fosso": "Bestia di fosso",
    "sverre": "Sverre Brack",
    "cane": "Cane annegato",
    "capo": "Il capobranco",
    "rospo": "Bestia dell'argine",
    "ebbe": "L'inquilino del relitto",
    "holm": "L'uomo nelle radici",
    "lavandaia": "La Lavandaia",
    "quarto": "Quarto di bue"
  },
  "gesti": {
    "lava": ["Lava l'anello", "Strofina ancora", "Ancora un po'"],
    "tira": ["Tira", "Tira più forte", "Ancora"],
    "passi": ["Fai il primo passo", "Il secondo", "Il terzo", "Il quarto"],
    "soffia": ["Tira giù il mantice", "Ancora", "Più svelto", "Un'altra volta"],
    "affila": ["Appoggi il gancio alla mola", "Lo giri", "L'altro lato"],
    "canta": ["«Acqua chiara, acqua scura»", "«gira il lino dove giro io»", "«chi lo gira per paura»", "«resta a letto al posto mio»"],
    "accendi": ["Batti l'acciarino", "Ancora", "Ci soffi sopra", "Metti il ceppo"],
    "suona": ["Tiri la corda della campana", "Ancora", "Un'altra volta"],
    "chiama": ["«Linne»", "«Linne»", "«Linne»"],
    "piega": ["Bordo contro bordo", "Un passo avanti", "Ancora bordo contro bordo", "Glielo dai in mano"],
    "scende": ["Una mano sotto l'altra", "Ancora", "I piedi contro il muro", "Ci sei quasi"],
    "stringe": ["Chiudi la mano", "Più forte", "Non la apri"],
    "mattine": ["«Grazie»", "È mattina, e bussano", "È mattina, e bussano", "È mattina, e bussano"],
    "trottola": ["Lo fai girare con un dito", "Ancora", "Un'altra volta, più forte"],
    "conta": ["Trentadue", "Settantasei", "Cento e nove", "Centoquarantuno"],
    "notti": ["La prima notte", "La seconda", "La terza", "La quarta"]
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
    "vista": "Ulla ti aveva già visto, prima che venissi a stare a Hask. Di notte. Non vuole dirti cosa facevi.",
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
    "chiedi": "Ulla: in palude, prima di usare il ferro, chiedi come si chiama. Se non lo sa, diglielo tu.",
    "quattrodita": "Qualcuno ti ha preparato il capanno: la legna, il coniglio, la porta sui cardini. Ha quattro dita.",
    "scritte": "Odo scrive un nome ogni autunno, e ogni autunno lo raschia via. Ebbe. Arn. Linne.",
    "scala": "La notte dei tre della Veglia c'era una scala contro l'albero. Una piccola, coi guanti, la teneva ferma.",
    "fornace": "Nell'acqua nera hai visto una fucina: un'incudine che dà due note, e tu che ridevi.",
    "grettebimba": "Sul traghetto c'è inciso «Grette, tre anni». Sul cartello dei prezzi: «Tove non paga».",
    "terzo": "Sul cippo dei Vesk ci sono tre iniziali. Tu di Vesk ne conosci due.",
    "gente": "Nei fuochi di Hask c'è gente. Lo dice Linne, che li sente da casa.",
    "grasso": "Il grasso dei fuochi viene dalle bestie. Le bestie, prima, stavano a Hask.",
    "cassa": "Sotto l'albero c'è una cassa con trenta chiodi veri. Alla Veglia, Ulla ha sempre dato quelli lisci.",
    "sorte": "In autunno, alla locanda, in cinque tirano a sorte una casa. La casa dà un nome. La mattina dopo non se lo ricorda nessuno.",
    "sceltawim": "Il nome di Linne l'ha dato Wim.",
    "colazione": "Linne ti portava la colazione. Ogni mattina, per anni. La seconda focaccia era la tua.",
    "ripianta": "Un chiodo che non è ancora nero si può ripiantare: nel suo buco, di notte, chiamando quella persona per nome. In cambio l'albero si prende un altro ricordo.",
    "radicato": "Sotto l'albero c'è Holm, il marito di Ulla. È sceso trent'anni fa. Tiene chiuso qualcosa.",
    "grosso": "Sotto Holm c'è una cosa che dorme. Sa come ti chiami.",
    "grettesa": "Grette sa di chi era il bottone, e cosa c'era nei secchi.",
    "vistomezzo": "Una notte d'autunno, sotto l'albero, erano in tre coi mantelli. Uno portava un anello come il tuo.",
    "nonce": "A Hask il tuo chiodo non c'è mai stato. Il tuo sta a Nerrin, e secondo Ulla balla."
  },
  "capitoli": {
    "1": {
      "titolo": "Capitolo primo. Il banco",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Primo giorno a Hask.",
      "scopo": "Compra la bestia dei Brack, aprila, e guarda cosa c'è dentro. Poi arriva a domattina.",
      "text": "Ho trovato il soggetto. Abita in fondo al paese, dove finisce la strada e comincia l'odore. In giornata ha comprato due pecore malate (il venditore le dava per sane), ha litigato con un cane e ha perso. La sera parla da solo davanti al fuoco; stavolta di stivali.\n\nA questo proposito: i miei fanno acqua dal secondo giorno di marcia. Ne chiedo un paio.\n\nDormo in un fienile. Ho l'impressione che qualcun altro, qui fuori, lo stia guardando."
    },
    "2": {
      "scopo": "Scopri di chi è l'anello che hai trovato. Prima che faccia buio hai tempo per tre posti.",
      "titolo": "Capitolo secondo. Hask di giorno",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Secondo giorno, prima di colazione.",
      "text": "Il soggetto ha comprato una bestia dai fratelli Brack. La bestia non era morta. Secondo me non lo sapeva nessuno dei tre, e certamente non lo sapevo io, che ero sul tetto.\n\n[#22] Si sono uditi colpi, un banco rovesciato (il suo) e una parola che non riporto.\n\n[acqua] Dalla finestra, a testa in giù, ho visto che le dava da bere. Sul modulo non c'è la casella.\n\n[sepolta] Più tardi l'ha sepolta dietro casa, con uno straccio sul muso. Mi avevate detto di aspettarmi un macellaio.\n\n[secchi] Più tardi ha finito il lavoro. Cantava, credo. Oppure era la raspa.\n\n[#300&!rubato&!venduto] Ha avuto uno scambio di opinioni con Sverre Brack, che adesso respira dalla bocca.\n\n[rubato] Ha avuto uno scambio di opinioni con Sverre Brack e se l'è cavata con un livido. I Brack sono ripartiti di corsa con una cosa piccola in tasca.\n\n[venduto] Ai Brack ha poi venduto una cosa piccola. Sono ripartiti di corsa.\n\n[fienile] Stanotte sullo steccato è comparsa una scodella di zuppa. L'ho trattata come materiale d'indagine e l'ho finita.\n\nConfermo che lo sorveglia anche qualcun altro. È molto grosso e gli ha messo in ordine la legna. Volevo seguirlo, poi ho guardato il prato, che era bagnato, e i miei stivali, dei quali ho già scritto."
    },
    "3": {
      "scopo": "Arriva a domattina. Se ti riesce, portaci anche qualcun altro.",
      "titolo": "Capitolo terzo. La prima notte",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Secondo giorno, notte.",
      "text": "Il soggetto ha passato la giornata in paese. Di solito non lo fa, e infatti gli hanno chiesto tutti chi era morto.\n\n[visita-locanda] Alla locanda è rimasto un'ora ed è uscito che camminava dritto. Lo segnalo perché mi sembra raro, per quella zuppa.\n\n[visita-fucina] Alla fucina il fabbro gli ha tenuto la mano a lungo. Non ho capito a che scopo.\n\n[#333] Nel pomeriggio è entrato nel mulino dalla finestra, e per un bel po' è rimasto metà dentro e metà fuori. Chiedo scusa se dal fienile si è sentito ridere.\n\n[#42] È stato al guado vecchio a guardare delle impronte. Le avevo già viste io, ma nessuno me l'ha chiesto.\n\nDue ore dopo il tramonto si è spento uno dei fuochi. Mi trovavo lì vicino per un bisogno. Ho visto passare una persona molto alta con della biancheria.\n\nSo come suona. Allego, come prova, l'impronta del mio piede: quella col buco sotto è la sinistra."
    },
    "4": {
      "scopo": "Entra in palude e trova chi spegne i fuochi.",
      "titolo": "Capitolo quarto. La palude",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Terzo giorno, dalla palude.",
      "text": "Il soggetto è entrato in palude e io dietro. Lo stivale destro si è riempito subito. Il sinistro lo era già.\n\n[tenuto] Ieri notte ha tenuto fermo un bambino in riva al canale, e non l'ha mollato nemmeno quando gliel'hanno chiesto per piacere.\n\n[primo-a] Ieri notte è morto un bambino. Il soggetto l'ha cercato in acqua fino a giorno. Non avevo mai visto nessuno cercare così una cosa che sapeva di non trovare.\n\n[taglia] Gli hanno promesso venti rami per una pelle.\n\n[collare] Riguardo all'altro sorvegliante: l'ha tirato fuori dall'acqua per la collottola, come un gatto. Io ero più vicino. Non ci ho pensato in tempo, e volevo scriverlo.\n\nNon so se è questo il genere di cose che vi serve. Se mi rispondeste, una volta, mi regolerei."
    },
    "5": {
      "scopo": "Il paese cerca un colpevole. Salva il collo, poi scopri cosa c'è sotto l'albero.",
      "titolo": "Capitolo quinto. Sotto l'albero",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Quinto giorno, dal tetto del fienile.",
      "text": "Il soggetto torna in paese. Ha dormito al lavatoio e ne è uscito riposato, cosa che in paese noteranno.\n\n[pezze] Aggiorno sugli stivali. Non fanno più acqua. Il cuoio e il filo appartengono al soggetto, che me li ha lasciati su un sasso facendo finta di niente. Chiedo se devo dichiararli.\n\n[!pezze] Aggiorno sugli stivali. Il destro è rimasto in palude. Ho segnato il punto sulla mappa, nel caso la Veglia volesse recuperarlo.\n\n[!pezze] Saltello.\n\nStanotte, mentre il soggetto dormiva, l'altro sorvegliante gli ha tirato su il bavero. Con due dita. Poi ha guardato nella mia direzione e ha soffiato, piano, come si fa coi piccioni.\n\nIn paese hanno tirato fuori una corda."
    },
    "6": {
      "scopo": "È rimasto un fuoco solo. Lei stasera torna, e come va a finire lo decidi tu.",
      "titolo": "Capitolo sesto. L'ultimo fuoco",
      "intestazione": "Al capitano Rauk, dalla vedetta Joss. Sesto giorno, da sopra la stalla.",
      "text": "Resta un fuoco. Gli altri quattro li ho visti spegnersi. Ogni volta ho pensato che dovevo fare qualcosa, e ogni volta ho preso appunti.\n\n[pezze] Gli stivali tengono. Ho camminato apposta nelle pozzanghere.\n\n[!pezze] Lo stivale che mi resta lo porto un giorno per piede.\n\n[libero] Ieri il soggetto è stato processato in una locanda. L'hanno assolto a formaggio. Non so come si scrive in un rapporto.\n\n[#343] Ieri hanno impiccato il soggetto. La corda si è rotta. Prima che si rompesse, sul tetto di fronte al mio c'era l'altro sorvegliante. Io ho guardato altrove, che di solito è quello che mi rimproverate.\n\n[appeso] Hanno impiccato un raccoglitore di sanguisughe. Ero a venti passi. Non l'ha fatto per niente di quello che c'era scritto nelle accuse.\n\nSe stasera devo intervenire, capitano, ditemelo prima. Se no faccio di testa mia."
    }
  },
  "sezioni": {
    "1": {
      "text": "I Brack ti scaricano la bestia sul banco che è già buio e vogliono dodici rami. Ne vale sette, forse otto se il grasso è pulito, e lo sanno anche loro, perché il più giovane guarda il soffitto mentre l'altro parla. È una bestia di fosso, una femmina, lunga quanto una barca da anguille e con lo stesso odore (di legno marcio, dico, e di corda bagnata). Ha un taglio sul collo che i Brack giurano di aver fatto con lo spiedo. Uno spiedo con i denti, a guardare il taglio.\n\nPoi stanno lì. Il vecchio si scalda le mani sulla tua lampada, Sverre chiede se per caso c'è qualcosa da bere, e nessuno dei due ti guarda in faccia.",
      "scelte": ["Gliene dai otto, e da bere l'acqua", "Gliene dai dieci e tiri fuori la bottiglia buona", "Ti fai raccontare com'è andata, con calma", "Prima di pagare infili due dita nel taglio"]
    },
    "2": {
      "text": "Odo ci cura mezza Hask. Ti siedi sulla radice e le guardi lavorare. Il sangue che ti tolgono è scuro, color ruggine, e via via che si riempiono si arrugginiscono anche loro. Alla fine si staccano una per una. Nessuna nuota via: restano a galla, a pancia in su.\n\nQuando ti alzi ti gira la testa. Però è leggera.",
      "scelte": ["Riprendi a saltare", "Riprendi a saltare", "I pali sono lì davanti, e ci arrivi a nuoto"]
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
    "6": {
      "text": "«Arn» dici.\n\nI rospi smettono tutti insieme. Lui resta con la bocca mezza aperta. Gli viene su qualcosa dal fondo, ci mette un'eternità e ci mette tutto quello che ha, ma quella bocca non è più fatta per parlare, e ne esce un rutto. Lo sente anche lui.\n\nAllora si abbassa, si gira sul fianco e ti fa posto sulla schiena.",
      "scelte": ["Sali"]
    },
    "7": {
      "text": "Pell guarda la porta, poi tira fuori da sotto un sacco una cosa azzurra, arrotolata stretta. «Non dirlo a papà.»\n\nÈ un vestito. Da quando è cominciato il freddo ci dorme col naso dentro. Dice che è della mamma.\n\nTu di cuciture ne capisci. La mamma di Pell è morta da dieci anni, e questi punti avranno un anno a dire tanto.\n\n«È bello» dici.\n\n«Lo so» dice Pell.",
      "scelte": ["Non lo dici a papà"]
    },
    "8": {
      "text": "Lo sgabello è ancora al suo posto. Mi hanno detto che è quello per mungere; traballa, perché di gambe ne ha tre.\n\nIl nodo lo fa Jorn. Ti stringono le mani dietro la schiena e tu pensi a una cosa sola: che non ti è mai riuscito di togliere quell'anello, e adesso te lo toglieranno loro, con comodo.\n\nPoi qualcuno dà un calcio allo sgabello.",
      "scelte": ["Grette ha in mano il coltello da formaggio. La guardi", "Dorran è il più vicino. Lo guardi", "Guardi Bram", "È un nodo da barche, e tu di nodi ne sai", "Hai un collo da bue, e la pelle come una suola", "Irrigidisci il collo, e tieni"]
    },
    "9": {
      "text": "Le metti una mano sotto la mandibola e l'altra dietro il collo, come si fa coi vitelli quando ormai c'è solo da aspettare. Potrebbe staccarti tre dita. Ci pensa, anche: senti i denti che si appoggiano sul guanto e restano lì.\n\nPoi dice una parola.\n\nLa dice male, con una bocca che per le parole va malissimo, e tu dopo giurerai di aver capito «acqua». Da fuori si è sentito altro, ma di questo ti parlo un'altra volta.",
      "scelte": ["Le dai da bere", "Stringi finché smette", "Le parli"]
    },
    "10": {
      "text": "È nera sul serio. Ci infili la mano, e la mano ti finisce al polso.\n\nSi passa sulle pietre; solo che qui in mezzo c'è anche della roba che pietra non è, e che sta ferma finché non ci sali. Distinguerle è un'arte e non te la so spiegare. Io guarderei gli uccelli. Gli uccelli si posano solo su quello che non si muove.",
      "scelte": ["La pietra a sinistra, che luccica", "La pietra in mezzo, quella con l'airone", "La pietra a destra, la più larga", "Leghi la corda al palo e ti tieni a quella", "Segui Toppa, che ti aspetta su un sasso"]
    },
    "11": {
      "text": "Il traghetto sta seduto su un banco di fango, un po' di traverso, e a guardare le cozze ci sta da una trentina d'anni. Sulla fiancata c'era il nome in lettere bianche. La tavola però è spezzata: si legge TO, e poi comincia l'aria.\n\n[#40] (L'altra mezza tavola tu l'hai già vista. Stava in uno stomaco, sul tuo banco, insieme a due rane.)\n\nA prua c'è una campana con la corda. SUONARE PER IL TRAGHETTO, dice il cartello.",
      "scelte": ["Suoni", "Sali da dietro, senza fare rumore", "Non ti piace, e torni indietro"]
    },
    "12": {
      "text": "«Trenta» dice.\n\nCi pensa. Nel silenzio si sente l'acqua che va su per le radici.\n\n«Quando sono sceso erano zero.» Muove le dita, e le dita fanno muovere la parete. «Le avevo detto che tornavo per cena.»\n\nPoi si sposta. Ci mette tutta la forza che ha: le radici tirano e lui tira di più, e alla fine, fra la sua spalla e la cassa, c'è lo spazio per un uomo magro. Tu ti fai bastare quello.\n\n«Svelto» dice. «Che di sotto sta sognando.»",
      "scelte": ["Ti infili"]
    },
    "13": {
      "text": "Wim dice che è chiuso. Dice che c'è umido. Poi si sfila la chiave dal collo e la dà a Dorran, e resta seduto.\n\nDorran ci mette poco. Torna con quattro vestiti sul braccio, li porta scostati dal corpo, come si porta una cosa che dorme. Li stende sul banco. Su ogni orlo, in filo rosso, c'è una goccia con due tacche.\n\n«Stavano lì da prima» dici. «È di casa sua. Io l'ho solo incontrata.»\n\nGuardano tutti Wim. Wim guarda i vestiti, e con un dito raddrizza una manica.\n\nGrette fa una tacca dalla tua parte, e la fa in fretta.",
      "scelte": ["«La terza»"]
    },
    "14": {
      "text": "Scendete dalla scarpata sul sedere, tutti e due, e attraversate un fosso che di solito la gente attraversa col ponte. Dietro si sentono le unghie sulle pietre, vicine.\n\nPoi si sentono le canne che si schiacciano, un guaito, e le unghie non ci sono più.\n\n«Cos'è stato?» chiede Bram. (Chiede sempre le cose, quel ragazzo.)",
      "scelte": ["Tornate su, piano"]
    },
    "15": {
      "text": "Salti dal parapetto, e il fango ti prende fino alle ginocchia. Dietro di te Ebbe si sporge, ti guarda, guarda la barca ferma. «Dove la porto?» dice ancora, a nessuno. Poi torna a sedersi, e il legno ci mette un po' a smettere di lamentarsi.",
      "scelte": ["Ti allontani piano"]
    },
    "16": {
      "text": "«Mia madre non l'ho conosciuta» dice Grette, e continua ad affettare.\n\n«Rideva sempre. Ti contava i bottoni in mano, e uno te lo nascondevi.»\n\nIl coltello si ferma.\n\nGlielo dici tutto: il carretto, la corda, il banco, che cosa aveva nello stomaco. Lei ti lascia finire. Poi va a prendere la scatola di latta, apre il coperchio col coltello e conta ad alta voce.\n\n[sestobottone] Arriva a cinque. Il sesto glielo metti davanti tu.\n\n[!sestobottone] Arriva a sei. Ricomincia, e arriva a sei.\n\n[sepolta] «Dove l'hai messa?» Dietro la bottega, sotto l'ontano. Grette annuisce, va alla porta della cucina, stacca quel cappotto che le arriva ai piedi e se lo mette.\n\n[!sepolta] «E il grasso?» dice. Tu guardi per terra, e tanto le basta. Va alla porta del cortile, dove c'è il secchio per stasera, e ci appoggia sopra una mano aperta.",
      "scelte": ["La lasci stare", "«E sul traghetto c'è inciso il tuo nome»", "«Stasera non ammazzate quell'altra subito»"]
    },
    "17": {
      "text": "La brocca sta sullo scaffale. Gliene versi un po' sulla lingua e il resto finisce sul pavimento. Beve come beve la gente: a sorsi, con gli occhi chiusi. Le sue mani (zampe, tu hai sempre detto zampe) smettono di grattare il legno.\n\nCi mette poco. La brocca la lasci lì per terra tutta la notte, e tu di solito sei uno che rimette le cose a posto.",
      "scelte": ["Riprendi il coltello"]
    },
    "18": {
      "text": "[!odx*>=1] La mattina Odo è un altro. Cioè, è lo stesso, ma con meno roba dentro, e si vede meglio. Ha i vasetti in fila sul bordo della barca, e nei vasetti certe cose nere che si girano quando passi.\n\n[!odx*>=1&odo] «Ah» dice. «Quello che l'altra notte voleva parlare.»\n\n[!odx*>=1&!odo] «Non compro» dice. Poi ti riconosce dall'odore, e da uno che sta in mezzo alle sanguisughe è quasi un complimento.\n\n[odx*>=1] Odo mescola una pentola. Ti chiede se hai fame, e guardando nella pentola ti passa.",
      "scelte": ["Guardi la barca", "Gli chiedi del lavatoio vecchio", "Ti fai attaccare le sanguisughe: tre rami", "Lo saluti"]
    },
    "19": {
      "text": "«Ne mancano» ripete, e tira un po' le radici, e tutta la galleria si stringe di un palmo. Ti è rimasta la terra nei capelli.\n\nCredo che se nessuno gli dice il numero lui lo tenga per un cattivo segno.",
      "scelte": ["«Cosa vuoi per farmi passare?»", "Tiri fuori il gancio"]
    },
    "20": {
      "text": "Aspetta la risposta con la bocca un po' aperta, come i sordi. Deve averlo chiesto tante volte, e a qualcuno che non gli rispondeva, o che gli rispondeva piangendo.\n\nTre della Veglia, una notte, pagato prima. I buchi alla stessa altezza. Le crocette sulla mappa. A Hask, di questa cosa, hanno tenuto il conto in tanti, ognuno per conto suo e senza sapere di cosa.",
      "risposte": ["trenta", "30", "trenta chiodi", "ne mancano trenta"],
      "scelte": ["Non lo sai, e glielo dici"]
    },
    "21": {
      "text": "Le cade il cucchiaio. Lo lascia lì.\n\nPer un po' si sente solo il vento, e i chiodi che ticchettano. Poi Ulla si mette una mano nel collo del vestito e ne tira fuori una chiave corta, lucida, calda di lei.\n\n«Scendi piano» dice. «E se parla, digli che la sciarpa è quasi finita.»\n\nSe ne va verso casa. È la prima sera, da trent'anni, che a quest'ora la vedo andare dalla parte giusta.",
      "scelte": ["Ti chiudi la chiave in mano"]
    },
    "22": {
      "text": "Il gancio sta dove sta sempre, appeso al trave, e lo trovi senza guardare. La bestia però è più svelta di te. (Quasi tutti sono più svelti di te, ma pochi hanno quei denti.) Rotola giù dal banco con la pancia aperta e si porta dietro lo sgabello, la lampada e una serata di lavoro.\n\nLa lampada finisce in un angolo e continua a fare luce da sotto, poca, tutta storta. Non durerà.",
      "scelte": ["Le rompi addosso la lampada", "Chiudi gli occhi e ascolti dov'è"]
    },
    "23": {
      "text": "Il chiodo salta fuori e ti passa accanto all'orecchio. Nella neve lo ritrovi perché fuma.\n\nLei si alza. Le avevi quasi dato un nome e glielo hai lasciato cadere. È arrabbiata come i bambini svegliati a metà, cioè con chiunque.",
      "scelte": ["Lo rimetti nel buco, da capo", "Non c'è più tempo. Il gancio"]
    },
    "24": {
      "text": "«Dormivano» dici. «Non hanno sentito niente.»\n\nTi guarda come Grette guarda uno che dice di avere già pagato.\n\n«Erano freddi» dice. «Quando li rimboccavo. Pensavo: li copro meglio.»\n\nSi mette a lavarsi le mani con la neve, e non smette. Dopo un'ora la porta via Ulla, e le mani gliele deve fasciare.",
      "scelte": ["Vai a casa"]
    },
    "25": {
      "text": "Hai dormito due ore, seduto, con la mano chiusa. Quando la apri il chiodo è ancora tiepido.\n\nLo posi sul tavolo per allacciarti gli stivali. Un chiodo, su un tavolo, di solito sta fermo. Questo fa un quarto di giro, piano, e si ferma con la punta verso la finestra.",
      "dopo": "Tre volte lo giri, e tre volte la punta torna lì. Fuori da quella finestra c'è una legnaia tenuta benissimo, poi la strada, poi il mulino.\n\nLa ruota del mulino, da casa tua, si sente giorno e notte. Dopo dodici anni non ci fai più caso. Stamattina ci fai caso, perché non si sente.",
      "scelte": ["Esci"]
    },
    "26": {
      "text": "[!#88&!#140&!#203] I Brack bevono la tua acqua con la faccia di chi sperava in altro, contano gli otto rami e se ne vanno.\n\nMetti il grembiule, affili il coltello col manico rifatto e cominci dalla pancia, come fai sempre. Una bestia di fosso è più dura sotto che sopra, e per il primo palmo pensi solo a quello.\n\n[fiuto] Poi c'è l'odore. Un morto di due ore sa già di qualcosa; questa sa ancora di fiato.\n\nAl secondo palmo la bestia tira su la testa e ti guarda.",
      "scelte": ["Prendi il gancio e la inchiodi al banco", "Le tieni ferma la testa con le mani", "Le passi un laccio al collo prima che si giri"]
    },
    "27": {
      "text": "Entra nell'acqua vestito. Quando gli arriva al petto comincia a dire il nome, piano, come si sveglia una che deve alzarsi presto.\n\nLei apre gli occhi. È ancora mezza addormentata, e vede un uomo tutto bagnato. Con quelli, lei, sa cosa fare.\n\nTu sei sul bordo. Lo prendi per la cintura, e tieni.",
      "tieni": ["«È tutto sporco, questo.»", "«Linne, sono io. Guardami. Sono io.»", "«Fermo, che ti lavo la faccia.»", "«Contiamo? Dai. Papà. Pell.»", "«Io» dice lei."]
    },
    "28": {
      "text": "Il lenzuolo è quello del fuoco, piegato in quattro. Lo apri. È il più grande che aveva, e basta appena.\n\nLe fai la riga in mezzo, con le dita, perché hai visto come si fa. Poi la rimbocchi. Cominci dai piedi.\n\n[#399] I dieci rami che ti avevano dato li rimetti nella cassetta di Grette, uno alla volta. Fanno un rumore che li sentono tutti.\n\n[!#399] I venti rami restano nella cassetta di Grette. Non li vuole indietro nessuno.",
      "scelte": ["Vai a casa"]
    },
    "29": {
      "text": "Spingi piano, come si prova una porta.\n\nDall'altra parte qualcuno appoggia la mano dove hai messo la tua. È grande come un tavolo, ed è gentilissima. Ti passa su per il braccio un calore che ti aggiusta la schiena, il dito, il collo. L'anello canta.\n\n[testa] Poi ti viene in mente tua madre, o una donna qualsiasi, che dice: dagli sconosciuti non si prende niente. E togli la mano.\n\n[!testa] Ci resti molto più di quello che credi. Quando togli la mano, le unghie ti sono venute scure.",
      "scelte": ["Torni indietro"]
    },
    "30": {
      "text": "Da questa parte la galleria finisce in un uomo.\n\nÈ seduto contro il fondo, o ci è cresciuto. Le radici gli entrano dalle maniche e gli escono dal colletto. Ha una coperta sulle ginocchia, pulita, e intorno al collo quattro o cinque sciarpe, una sopra l'altra. Dietro la sua schiena c'è una cassa di ferro.\n\nApre gli occhi. Gli scricchiolano.\n\n«Ne mancano» dice. «Quanti ne mancano?»",
      "scelte": ["Gli rispondi", "«Ulla dice che la sciarpa è quasi finita»", "Gli chiedi se sta comodo", "«Cosa vuoi per farmi passare?»", "Tiri fuori il gancio"]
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
    "34": {
      "text": "Non nevica più. Intorno al capanno le impronte sono tante, tutte della stessa misura, e girano in tondo: così cammina uno che non si vuole addormentare. Altre bestie, stanotte, non si sono avvicinate.\n\nMangi in piedi. A sud la nebbia si è abbassata, e ne spuntano fuori due cose che ieri non c'erano. La prima è un filo di fumo. L'altra è un albero di nave, e sotto la nave non si vede.",
      "scelte": ["Arrotoli la coperta"]
    },
    "35": {
      "text": "[fine-torna&!sceltolui] È mattina, e bussano.\n\n[fine-torna&!sceltolui] Sulla soglia c'è uno strofinaccio annodato, caldo, con dentro due focacce. Lei è già in fondo alla strada, con le mani fasciate, e cammina svelta.\n\n[fine-torna&sceltolui] È mattina, e non bussa nessuno. Linne è inginocchiata davanti alla casa accanto, con le mani fasciate, e lava il gradino. Ti saluta come si saluta il macellaio.\n\n[fine-torna] A Hask la salutano tutti, da lontano. La sera chiudono la porta. Lei la mattina, prima che faccia chiaro, va a lavare i gradini delle case dove manca qualcuno. Non gliel'ha chiesto nessuno, e nessuno le ha detto di smettere.\n\n[linnebugia&!primo-a] Com'era andata davvero l'ha chiesto a Pell. Pell le ha detto tutto, con i particolari.\n\n[fine-morta] È mattina, e non bussa nessuno. Tu sei sveglio da un pezzo, e a un certo punto ti accorgi che stavi aspettando.\n\n[fine-morta&!primo-a&!wimmorto&!wimsa] Al mulino, mi dicono, la tavola l'hanno apparecchiata per tre. Wim non si spiega perché gli viene da piangere.\n\n[fine-morta&wimsa&!wimmorto] Al mulino la ruota gira e Wim no. Sta seduto davanti a quella camera, e non dice più che è un magazzino.\n\n[bruciata] In fondo alla via del mulino la neve si scioglie ancora. I bambini vanno a scaldarcisi le mani, e nessuno li chiama indietro.\n\n[fine-palude&!primo-a] È mattina, e non bussa nessuno. Verso mezzogiorno bussa Pell. Ha una focaccia sola, bruciata da una parte. «Non le so fare» dice.\n\n[fine-palude&primo-a] È mattina, e non bussa nessuno. Il mulino è chiuso. La ruota gira lo stesso, perché a lei non l'ha detto nessuno.\n\n[fine-sola] È mattina, e non bussa nessuno. Al mulino Wim ha trovato la porta bagnata, all'altezza di una mano molto alta. L'ha asciugata col gomito.\n\n[wimmorto&!primo-a] Pell adesso dorme da Dorran. Sul mantice non ci arriva ancora.",
      "scelte": ["Vengono a chiederti una cosa"]
    },
    "36": {
      "text": "Ulla ti guarda la mano sinistra.\n\n«Qui non c'è» dice. «Se ci fosse te l'avrei già dato, guarda, solo per non vederti più quella faccia.»\n\nPoi posa i ferri. «Io ti avevo già visto. Prima, dico. Prima che arrivassi col carretto e quella storia di Nerrin. Una volta sola, di notte, sotto l'albero.»\n\n«E cosa facevo?»\n\nSi sente Holm che respira.\n\n«Domani» dice Ulla. «Se domani ci siamo tutti e due.» E riprende i ferri, e per quanto insisti conta i punti.",
      "scelte": ["La lasci contare"]
    },
    "37": {
      "text": "«Ogni autunno ne vengono tre» dice Ulla. «Ne cavano uno e lo portano al passo. Da lassù poi va in un posto, non so dove, e quella persona appartiene a loro. La mattina dopo a Hask non se la ricorda nessuno. La mamma mette via un vestito e si chiede di chi è.»\n\nLa scala gliela tiene lei, perché traballa.\n\n«Il primo anno hanno cavato una bambina. Sunnive. Le avevo tagliato io il cordone.» Le mani si sono fermate. «Allora mi sono fatta fare da Dorran un chiodo liscio, e mentre bevevano ho fatto cambio. Loro si sono portati via quello. Questa è rimasta con me.»\n\nTrenta volte. E nessuno ha mai aperto la cassetta.\n\n«Quelli degli altri paesi vanno su, nella Selva, e non tornano» dice. «I miei tornano sempre. Girano qui intorno. Ci ho messo un po' a capire perché.»",
      "scelte": ["Non dici niente"]
    },
    "38": {
      "text": "Prima mangi, seduto sul bordo: a pancia vuota certe cose non si guardano.\n\nÈ un pozzo asciutto. Scende in mezzo alle radici, e le radici sono grosse come buoi e lucide dove ci hanno appoggiato le mani. C'erano dei pioli. Ce n'è ancora qualcuno.\n\n[chiave] Ulla lo fa tutte le sere, a ottant'anni, con una lanterna e una coperta.\n\nIl seguito me l'hai raccontato tu. Io, lì sotto, non ci metto piede.",
      "scelte": ["Ti cali con la corda", "Scendi con le mani e coi piedi"]
    },
    "39": {
      "text": "[#342&!#191] Lo sgabello è uno solo e siete in due. Dorran tira giù Odo con una mano e poi, siccome la cosa va fatta per bene, si va tutti alla locanda.\n\n[#191] Alla locanda hanno già spostato i tavoli.\n\nA Hask un giudice non c'è mai stato. Le liti le decide chi serve da bere. Grette si siede dietro al banco, si mette davanti il coltello da formaggio e dice che la prima volta che qualcuno urla se ne vanno tutti a casa, anche l'imputato.\n\nLe accuse sono tre. Le imposte erano aperte, e io la voce di Jorn Vesk la sento fin dentro al fosso.",
      "scelte": ["«La prima»"]
    },
    "40": {
      "text": "Torni alla pancia, perché i rami ormai li hai spesi. Nello stomaco trovi del fango; due rane intere; mezza tavola di barca (di che barca, non chiederlo a me); un bottone d'osso, che ti metti in tasca perché un bottone è un bottone. E un dito.\n\nÈ grosso come il tuo polso, pelo grigio, un'unghia larga da scavarci. Un bel dito, se posso dirlo. Una bestia ne ha morsa un'altra: capita. Quello che nessuno ha mai visto, in dodici anni di pance aperte, è una bestia con l'anello. Un anello da persona, poi. Per farlo uscire hai dovuto tagliare.",
      "dopo": "Ferro nero, pesante. Una riga sottile gira tutto intorno e in un punto salta, come se chi la incideva avesse starnutito.\n\nPoi ti guardi la mano sinistra: stessa riga, stesso starnuto.",
      "scelte": ["Lo metti in tasca e torni al lavoro", "Segui la riga con l'unghia", "Dai un'altra occhiata al dito"]
    },
    "41": {
      "text": "Il buco cola resina. Ci appoggi la punta, e il chiodo entra di un dito da solo, come un piede nella scarpa sua.\n\n[wimchiama] Wim ti sta dietro, e ha la mano ancora chiusa intorno a niente. «Linne!» grida. È un grido da cortile, di quelli per la cena.\n\n[!wimchiama] «Linne!» gridi. Ti esce una voce da mercato. Non ne hai un'altra.\n\n[segue] Lei è già qui, con il suo lenzuolo. Si guarda la spalla, dove le prude.\n\n[!segue] Lei si volta. Attraversa la piazza e non corre; tiene su il grembiule, per non sporcarlo.\n\nE dietro di lei, con le forche, arriva Hask.",
      "scelte": ["«Fermi!»", "Passi dal tetto della fucina e arrivi al tronco da dietro", "Hai teso una corda fra i due cantoni, all'altezza delle ginocchia"]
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
    "46": {
      "text": "Al capitano Rauk, dalla vedetta Joss. Settimo giorno, dalla strada del passo.\n\nIl soggetto ha lasciato Hask stamattina, a piedi. Io seguo il soggetto. L'altro sorvegliante segue me, credo per educazione.\n\n[pezze] Nel conto spese ho segnato due pezze di cuoio e un gomitolo, anche se non li ho pagati. Non sapevo dove altro scriverlo.\n\n[!pezze] Stamattina sulla mia strada c'era uno stivale. Destro. È il mio, quello rimasto in palude, e qualcuno l'ha lavato e ci ha messo dentro della paglia. Non so cosa scrivere in questi casi.\n\n[cassa-tua] Il soggetto porta uno zaino che suona.\n\nIn sei giorni non mi avete mai risposto. Mi è venuto il dubbio che i rapporti non li leggiate, e allora ne approfitto per dire una cosa che col servizio non c'entra. La sera lui parla da solo. All'inizio prendevo nota. Adesso, quando smette, mi dispiace.\n\nVi scrivo dal passo."
    },
    "47": {
      "text": "Ha in mano il cucchiaio e non sta grattando niente. Le metti il polso sotto gli occhi.\n\nUlla guarda la goccia. Poi si sfila i guanti, tutti e due, e ci passa sopra il pollice sporco di ruggine, con una delicatezza che non le conoscevo.\n\n«Chi te l'ha data?»\n\n[!#155] «Lei.»\n\n[#155] «Dormiva» dici.\n\nNon ti chiede chi. Si rimette a posto lo scialle, che era a posto. «Vai a casa» dice. «Lì sotto ci sono solo mele.»",
      "scelte": ["«Com'è che si chiama quello che sta sotto con le mele?»", "«Tove» dici. «Arn. Ebbe.»", "La lasci stare"]
    },
    "48": {
      "text": "Ti svegli sulla panca, col giaccone tirato su fino alle orecchie. Da solo, dormendo, così bene non te lo metti.\n\nIntorno alla vasca ci sono impronte con quattro dita. Hanno fatto tre volte il giro, si sono fermate dalla parte dei tuoi piedi e poi sono andate via.\n\nDa Hask arriva il suono della campana. A Hask la suonano in due casi: quando nasce qualcuno, e quando vogliono impiccare qualcuno. La bambina degli Harke è già nata."
    },
    "49": {
      "text": "La ruota gira e la macina no. In mezzo, giù nell'acqua, c'è qualcosa di incastrato, e Wim ci prova da ieri con una pertica. Tu ti tiri su la manica fino alla spalla.",
      "dopo": "Viene fuori un lenzuolo. È attorcigliato così stretto che ci potresti ormeggiare una barca, e per stenderlo dovete mettervi in due, uno per capo. Chi l'ha strizzato aveva braccia per quattro e girava sempre dalla stessa parte.\n\nLa macina riparte. Wim, per il disturbo, ti mette in mano due focacce. Poi una se la riprende, e resta lì a guardarla.",
      "scelte": ["Rientrate"]
    },
    "50": {
      "text": "Una punta, come un tetto. O come due dita che fanno le orecchie a un fratello più piccolo.\n\n[gonfio] È nero, e nella lana intorno c'è ancora l'ombra grigia. Senti tre ragazzi che litigano per un dado. Poi non senti più niente, e non hai bisogno di chiedere chi è stato, perché la sua pelle ce l'hai arrotolata nello zaino.\n\n[!gonfio] È grigio, e pesa. Senti tre ragazzi che litigano per un dado. Il terzo perde sempre, e gli piace lo stesso. Senti anche, sotto, mille cuori piccoli che battono tutti insieme.",
      "scelte": ["Lo rimetti a posto"]
    },
    "51": {
      "text": "Gli dai un pezzo di cera, di quella con cui chiudi i vasi del grasso, e gli fai vedere come si scalda fra le dita. Bram se ne infila un po' in un orecchio, per prova.\n\n«Funziona!» urla.\n\nIl cavallo fa un passo indietro. Poi Bram ti chiede a cosa serve, e tu gli dici che serve. Lo vedi che ci pensa: una settimana di turni, il freddo, il buio, e in mezzo quell'unica cosa bella. Però la cera se la mette in tasca.",
      "scelte": ["Torni dentro"]
    },
    "52": {
      "text": "Sotto l'albero, nella lana, ce ne sono ancora quasi trenta. Qualcuno è grigio. Di notte, dice Ulla, quelli grigi si sentono girare.\n\nNon sei tu che devi decidere. Però lei te lo sta chiedendo, e sono trent'anni che non lo chiede a nessuno.",
      "scelte": ["«Tienili tu. Li hai sempre tenuti bene»", "«Apri la cassa, e falli vedere a tutti»", "«Dammeli. Dove vado io non li cerca nessuno»"]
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
    "57": {
      "text": "Ti svegli con la testa fuori dall'abbeveratoio. Fuori da poco: ti cola ancora. Qualcuno ti ha appena tirato su per il collo del giaccone, con uno strattone solo, e ti giri e non c'è nessuno.\n\n[collare] È la seconda volta in una settimana.\n\n(Un giorno o l'altro imparerai a nuotare.)",
      "scelte": ["Ti alzi"]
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
    "61": {
      "text": "«Ma la porta è questa» dice. L'ha trovata. È quella del mulino.\n\nPoi va. Si volta a ogni angolo, e tu sei sempre lì col braccio teso. Passa dall'Argine, dove c'è ancora il ceppo su cui sedeva quello di guardia. Ci si ferma un po' e raddrizza la legna.\n\nIn palude ci è tornata. La sera, quando il vento viene di là, si sente cantare, e Grette ha messo in vendita la cera, due pezzi per un ramo.\n\n[chiodo] Il chiodo te lo sei tenuto. La notte, ogni tanto, tira.",
      "scelte": ["Vai a casa"]
    },
    "62": {
      "text": "Bram controlla che non ci sia nessuno e te la canticchia piano. A ogni svolta sbaglia nota. «Acqua chiara, acqua scura, gira il lino dove giro io.» Il resto non lo sa. Finisce male, gli pare, ma le parole non le ha mai ascoltate: stava ascoltando la voce.\n\nIl cavallo, quando smette, si volta verso l'Argine.",
      "scelte": ["Torni dentro"]
    },
    "63": {
      "text": "«Due» ripete.\n\nNon alza la voce. Sui bordi della vasca l'acqua fa una pellicola di ghiaccio, e il freddo ti entra nelle mani fino al gomito.\n\n«Papà non sa contare» dice dopo un po'. «Contavo sempre io.»",
      "scelte": ["«Perché spegni i fuochi?»"]
    },
    "64": {
      "text": "Sei alto come una porta e puzzi di palude. Per passare inosservato devi contare su una cosa sola, e cioè che in piazza guardino tutti uno sgabello."
    },
    "65": {
      "text": "Trovi Jorn Vesk seduto contro la catasta, rimboccato fino al mento. Ha la riga in mezzo. La forcella gliel'ha appoggiata di fianco, pulita.\n\n[primo-c] Nell'altra mano ha la lavagnetta. Adesso lui e Till sono pari.\n\n[!primo-c] Till gli sta seduto accanto, e gli spiega che così non vale, che bisogna finire la partita.\n\nNella neve ci sono le orme, e girano larghe intorno al paese. Non è tornata in palude. Si è messa ad aspettare, da qualche parte fra le case, che venga di nuovo sera.",
      "scelte": ["Torni indietro"]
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
    "69": {
      "text": "[!giro*>=1] Dei fuochi spenti non hanno tolto neanche la cenere. La gente attraversa la piazza tenendosi al muro. Chi ha dei parenti altrove ha caricato il carro; i carri sono due, e se ne vanno senza salutare.\n\n[!giro*>=1&libero] Qualcuno ti fa un cenno con la testa. Fino a ieri guardavano le galline.\n\n[!giro*>=1&#8] Hai il collo viola. La gente, quando ti vede, si tocca il suo.\n\n[giro*>=1&!giro*>=3] Il sole, con questa nebbia, è una macchia bianca che si sposta. Adesso è sopra la fucina.\n\n[giro*>=3] La macchia bianca è scesa dietro ai tetti. In fondo alla via del mulino hanno già cominciato a portare la legna.\n\n[chiodo] Il chiodo ce l'hai in tasca, e in tasca tira.\n\n[!chiodo] Il chiodo adesso ce l'ha Wim. Ti tocchi la tasca lo stesso.",
      "scelte": ["Da Grette, alla locanda", "Da Dorran, alla fucina", "Al mulino, a vedere perché la ruota è ferma", "Da Ulla, all'albero", "Aspetti che faccia scuro"]
    },
    "70": {
      "text": "L'acqua arriva, gira intorno alla ruota e va via. Wim è in piedi sul bordo con un palo, e spinge.\n\n«Sarà il ghiaccio» dice. Ghiaccio non ce n'è. «O un tronco. O il perno, che io a mio suocero l'avevo detto, di quel perno.» Spinge piano, come si spinge uno che dorme e non si vuole svegliare.\n\n[!primo-a] Pell sta sul muretto coi piedi per aria. Guarda l'acqua, e canticchia.",
      "cerca": [["Fra due pale", "Dei capelli. Sono rossi, lunghi due braccia, e la corrente li pettina tutti dalla stessa parte."], ["Sotto il pelo dell'acqua", "Due ginocchia, grosse come secchi. È il posto dove d'estate i bambini del mulino si mettevano al fresco. Allora ci stava più comoda."], ["Sul perno", "Un lenzuolo, piegato in quattro. È quello per stasera."]],
      "scelte": ["Dai il chiodo a Wim", "«È un tronco» dici. «Lascialo lì»", "Dorme. Basterebbe un colpo, e sai dove"]
    },
    "71": {
      "text": "Davanti alla porta ci sono delle orme: grandi, profonde, girate verso casa tua, di qualcuno che è rimasto lì parecchio e ha cambiato appoggio tre o quattro volte. Le misuri col coltello, che è il tuo modo di contare. Poi conti anche le dita, perché c'è qualcosa che non ti torna.\n\n[vista] (Di chi sono lo sai, stavolta. Le misuri lo stesso.)\n\nQuattro. E in mezzo, dove andrebbe il quinto, un buchetto tondo.\n\nManca pure l'altro, di dito. L'avevi messo nella bacinella, fuori sul davanzale, per via dell'odore. (L'odore. Va bene.)",
      "scelte": ["Le lasci lì e metti su l'acqua", "Le cancelli con la scopa", "Le segui all'indietro", "Ti chini e annusi"]
    },
    "72": {
      "text": "Lo prende con due dita per mano. Se lo appoggia addosso, per vedere: le arriva dove una volta aveva le ginocchia, e una manica le copre un pollice.\n\n«È quello bello» dice. Ci mette il naso dentro. «Chi ci ha dormito?»\n\nNon aspetta la risposta. Lo piega in quattro sul bordo della vasca, gli toglie un pelo del tuo giaccone e te lo ridà. «Tienilo tu, che qui si bagna. Me lo metto quando torno.»",
      "scelte": ["Adesso il lenzuolo"]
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
    "76": {
      "text": "Gridi che dormite sotto il tetto con la legna che vi vendo io, col grasso che vi vendo io. Gridi anche altro, e un paio di cose, sulle madri, erano perfino divertenti.\n\nGrette aveva avvisato. Segna contro, e poi ti versa in testa il secchio dei boccali.",
      "scelte": ["«Avete finito?»"]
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
    "83": {
      "text": "A metà della notte qualcuno prova la porta. Appena: il legno si muove di un dito e torna a posto. Poi una cosa grossa ci si appoggia contro con la schiena, dall'altra parte, e scivola giù finché non è seduta.\n\nLa fessura sotto la porta è diventata buia. Si sente respirare. Ha ricominciato a nevicare.",
      "scelte": ["Apri", "Parli con la porta", "Ti giri dall'altra parte e dormi"]
    },
    "84": {
      "text": "È Odo, che raccoglie sanguisughe, e le raccoglie di notte perché dice che sono più allegre. Sta in piedi in mezzo alla barca. Ha una lanterna, un bastone, e due palle di cera nelle orecchie grosse come noci.\n\n«Odo!»\n\n«No» dice Odo, «stasera ho già mangiato.»\n\nGli chiedi chi è che canta. Risponde che quest'anno sono piccole. Gli chiedi se ha visto passare qualcuno. «Tre rami al vasetto» dice, «quattro se sono mordaci.»",
      "scelte": ["Gli fai segno di togliersi la cera", "Sali in barca e gli indichi il canale", "Lo lasci alle sue sanguisughe"]
    },
    "85": {
      "text": "La luce se ne sta andando quando trovi un capanno da cacciatori. Un colpo di fortuna, diciamo. Il tetto c'è tutto. La porta doveva essere a terra da anni, e invece qualcuno l'ha rimessa sui cardini.",
      "cerca": [["La legna", "Spaccata, asciutta, accatastata coi tagli dalla stessa parte. È come la metti tu. A Hask ti prendono in giro, per come metti la legna."], ["Il coniglio", "Sul gradino, col collo rotto in un colpo solo, già pulito. Sarà stato un gufo. Un gufo che aveva già cenato."], ["Il fango", "Davanti alla porta hanno spazzato con un ramo, per cancellare le impronte. In un angolo ne è rimasta una. Ha quattro dita."]],
      "scelte": ["Accendi il fuoco"]
    },
    "86": {
      "text": "Sverre va a controllare una cinghia che sta benissimo, e nel passare ti viene addosso. Si scusa. Ti rimette a posto il giaccone, come si fa con i vecchi zii, e quando ha finito di scusarsi tu hai una cosa in più in tasca.\n\n«Al collo gli ho messo una rondella del carro» dice sottovoce. «Pesa uguale. Se ne accorge al passo.»\n\nPoi ci pensa.\n\n«Al passo mi ammazza» dice, abbastanza sereno.",
      "scelte": ["Lo ringrazi con gli occhi"]
    },
    "87": {
      "text": "La galleria finisce in un pavimento di radici intrecciate, fitte come una cesta. Attraverso la cesta viene su un chiarore verde e un caldo da stalla.\n\nSotto c'è qualcuno. Non vedi dove comincia. Vedi una palpebra lunga quanto te, e la palpebra trema come quella dei cani quando sognano.\n\nPoi dice il tuo nome. Non «{nome}», che te lo sei trovato addosso: l'altro, quello di prima. Tu lo senti benissimo, e appena l'hai sentito non c'è più.",
      "scelte": ["Torni indietro senza voltarti", "Appoggi la mano sulle radici, e spingi"]
    },
    "88": {
      "text": "Chiedi com'è andata e lo chiedi a Sverre, che un colpo così vuole braccio. Sverre dice che l'ha presa dal basso; il vecchio, che ha cominciato a parlare insieme a lui, dice dall'alto. Per un po' si sente solo gocciolare la bestia.\n\n«Sei» dici tu.\n\nIl vecchio prende i sei rami e li morde uno per uno, per dispetto. Sverre si è messo a studiare una pelle di volpe come se dovesse comprarla.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "89": {
      "text": "Li conta tre volte, e alla terza gli viene da piangere, credo per la contentezza. Poi si sfila lo spago dal collo. Sotto, dove l'anello appoggiava, ha la pelle rossa.\n\n«Scotta» dice. «Tutta la notte. Riprenditelo, va'.»\n\nA te, in mano, non scotta per niente.",
      "scelte": ["Te lo metti in tasca"]
    },
    "90": {
      "text": "Una mezza luna. È nero da poco: le tue dita ci lasciano sopra il segno.\n\nUna donna ride. Sta contando dei bottoni in mano a una bambina e arriva a cinque, e fa finta di disperarsi. «E il sesto?» dice. «Chi mi ha preso il sesto?» La bambina ride anche lei, e apre il pugno.\n\n[acqua] Poi c'è un banco, e la mano di uno grosso che regge una brocca. L'acqua era buona.\n\n[!acqua] Poi c'è un banco, e uno grosso che volta la schiena e cerca un coltello.\n\n[serie] Il sesto bottone l'hai trovato tu, e sai dove.",
      "scelte": ["Lo rimetti a posto"]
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
    "96": {
      "text": "Il pavimento scricchiola a ogni passo. Scricchiola anche lui, a ogni respiro, e vi date il tempo.",
      "cerca": [["Il cartello dei prezzi", "UN RAMO A TESTA. BAMBINI GRATIS. Sotto, aggiunto con un'altra vernice e con più cura: TOVE NON PAGA."], ["La cassetta", "Di ferro, col lucchetto. Se la muovi, dentro suona."], ["La panca dei passeggeri", "Nell'angolo vicino alla finestra qualcuno ha inciso col coltello una bambina con le trecce. Ci ha messo anche la misura. GRETTE, 3 ANNI."]],
      "scelte": ["Apri il lucchetto con un ferretto", "Lo svegli, con le buone", "Scendi da dove sei salito"]
    },
    "97": {
      "text": "Vi sedete vicini, che scalda di più. Bram ti spiega cosa vuole comprare a primavera: un flauto. Ce l'ha un mercante che passa col disgelo, è d'osso e ha sei buchi. Con le orecchie che si ritrova, gli hanno detto, imparerebbe subito. «Per via che ci sento» dice, serissimo.\n\nVerso mattina si addormenta contro la tua spalla, e tu resti fermo finché ti si addormenta anche il braccio. Dalla parte del mulino, a un certo punto, la voce smette.\n\n[chiamapell] Sapevate tutti e due chi aveva chiamato. Tutta la notte, nessuno dei due l'ha detto.",
      "scelte": ["Si fa giorno"]
    },
    "98": {
      "text": "Dorran va e torna. Apre il libro sul banco, sopra il lardo, e gira le pagine col dorso della mano per non sporcarle. Diciassette anni indietro. Una goccia, due tacche, e nessun nome.\n\nCi appoggi accanto il polso. È lo stesso segno.\n\n«Questo l'ho battuto io» dice Dorran. «Quindi è nata qui.» Ci pensa, e si sentono due colpi sul banco, con le nocche. «È di qui, e non so chi è.»\n\nGrette fa una tacca dalla tua parte. Il formaggio comincia a essere corto.",
      "scelte": ["«La terza»"]
    },
    "99": {
      "text": "Non servono i muscoli. Il ferro viene fuori dal ferro senza un rumore, e ti resta nella bocca delle tenaglie come un dente.\n\nResti lì a guardarlo. Sei uno scuoiatore. Un gesto così non te l'ha insegnato nessuno scuoiatore.",
      "scelte": ["Scendi"]
    },
    "100": {
      "text": "Quando hai finito di litigare col paletto non c'è più nessuno. Resta il posto, un cerchio di erba schiacciata e asciutta con la neve tutto intorno, e se ci appoggi la mano è tiepido.\n\n[condiviso] La scodella è lì accanto, vuota, rovesciata perché non ci nevichi dentro.\n\nStai sulla porta finché non ti entra la neve in casa. Poi, siccome non c'è nessuno, dici buonanotte.",
      "scelte": ["Richiudi"]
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
    "105": {
      "text": "Ha visto il gancio. Si asciuga le mani nel grembiule, con calma, come una che aveva da fare e le è arrivata gente.\n\n«Sei tutto sporco» dice."
    },
    "106": {
      "text": "Un nodo da vitello sopra la caviglia, e l'altro capo alla gamba del letto. Pell arriva al davanzale, e lì finisce la corda. Non si arrabbia. Tira, si ferma, tira di nuovo, con una pazienza che non avevo mai visto a uno di dodici anni, e ogni volta il letto fa un palmo di strada. Tu ti ci siedi sopra.\n\nFuori lo chiamano per nome. Da vicino.\n\nPoi smettono, e dall'altra parte della casa bussano alla porta.",
      "scelte": ["Vai a vedere"]
    },
    "107": {
      "text": "Non hai mollato, e questo lo sapevo prima di arrivare.\n\nEri sulla panca, lavato e pettinato, sotto due lenzuola, con le braccia incrociate in modo che i polsi non si vedessero. Ti aveva pulito anche sotto le unghie. In dodici anni non c'era mai riuscito nessuno.\n\nLei cantava piano, per non svegliarti. Ho aspettato che finisse, e poi ti ho portato a casa, e il giaccone te l'ho rimesso io."
    },
    "108": {
      "text": "È la peggiore zuppa del Drevast. (Io l'ho solo annusata, e mi è bastato.) Però scalda, e mentre ci soffi sopra la gente si dimentica che ci sei.\n\nCosì senti che quelli della Veglia sono di nuovo al passo. Sarebbe l'ordine che ci tiene lontane le bestie: lo dicono loro, e hanno i mantelli per dirlo. In autunno erano già qui, in tre, come ogni autunno. Una notte sola, e all'alba via.\n\n«E cosa si sono portati via?» chiede Till.\n\nJorn dice niente. Till dice che una cosa piccola gliel'ha vista. Jorn dice che Till, quella sera, vedeva doppio, e quindi erano due cose piccole.\n\nPerché vengano non lo sa nessuno. È una di quelle faccende che si sono sempre fatte, come mettere il sale sulla soglia.",
      "scelte": ["Finisci la zuppa, per principio"]
    },
    "109": {
      "text": "[!ur*>=1] C'è una luce nella galleria. Ulla è arrivata senza fare rumore, si è seduta sullo sgabellino e ti sta guardando. Ha visto il chiodo che hai in mano, e non ha detto niente.\n\n[!ur*>=1] «Adesso la sai anche tu» dice. «È una bella compagnia, vedrai. Non dormirai più.»\n\n[ur*>=1&!ur*>=3] Ulla tira fuori il lavoro a maglia. Le mani vanno da sole, e così può guardare da un'altra parte.\n\n[ur*>=3] Il gomitolo è finito. Ulla lo cerca ancora per un po' nella cesta.",
      "scelte": ["«Perché li tieni qui?»", "«Chi li sceglie?»", "«Chi ha dato il suo nome?»", "«Il mio dov'è?»", "«Si può rimettere a posto?»"]
    },
    "110": {
      "text": "In groppa ad Arn si viaggia caldi, e piano. Tre rospi ti si siedono in grembo. Lui va con gli occhi socchiusi, un passo e poi un altro, e ogni tanto si ferma, e tu capisci che sta riposando solo quando riparte.\n\nPassate tutto l'argine così. Dove l'argine è crollato lui entra in acqua, e l'acqua gli arriva appena alla pancia.\n\nAl tramonto ti fa scendere davanti a un capanno. Poi apre la bocca e ti mette in mano il suo dado. È caldo, e un po' appiccica.",
      "scelte": ["Lo metti in tasca"]
    },
    "111": {
      "text": "La barca ha il fondo piatto, e sul fondo, sotto due dita d'acqua, c'è scritto qualcosa. Odo sposta i piedi per fartelo vedere.",
      "cerca": [["La scritta", "A carbone, grande: HANNO CAVATO LINNE. NON BERE. Le lettere tremano. L'ultima scivola giù per tutta la tavola."], ["Sotto la scritta", "Ce n'erano altre, e qualcuno le ha raschiate, ogni volta con più rabbia. Arn si legge ancora. Ebbe pure. Dopo ogni nome, sempre, NON BERE."], ["I segni sul bordo", "Tre tacche, un cerchio e mezza luna: i pescatori contano così. È la notte dopo la fiera d'autunno, quella dei tre della Veglia."]],
      "scelte": ["«Chi è Linne?»", "Gli ridai il secchio per l'acqua"]
    },
    "112": {
      "text": "«Dove sei nato» dice. «Dov'è che dicevi?»\n\n«Nerrin.»\n\n[mappa] Sulla mappa dei Brack, Nerrin era cancellata con una riga.\n\nUlla si toglie un guanto. Con due dita prende in aria un chiodo che non c'è e lo fa ballare, mezzo dentro e mezzo fuori. «A uno che l'hanno cavato non manca niente» dice. «Sta in palude e canta. A te mancano dei pezzi. Il tuo balla. Uno ha cominciato, e poi ha smesso.»\n\n«Chi?»\n\nTi guarda le mani. «Vai a vedere» dice.",
      "scelte": ["«E quelli là sotto?»"]
    },
    "113": {
      "text": "[!#68&!#330&!#67] In palude ci si va di mattina, e la mattina d'inverno dura poco. Il tempo per mettere insieme due cose però c'è.\n\n[#68] Lo zaino è più pesante di prima. È sempre lo stesso zaino: quello che prende fuoco se gli stai troppo vicino, tanto è unto.\n\n[#330&!#68] La gente è rientrata in casa. Dalle finestre si vede che ti guardano, e se guardi tu tirano la tenda.\n\n[#67&!#68&!#330] Qualcuno ha spazzato la neve davanti all'albero, un cerchio preciso, e poi ha lasciato lì la scopa.",
      "scelte": ["Da Grette, a fare provvista", "Al mulino", "Da Ulla, sotto l'albero", "Alla fucina, a far affilare il gancio: sei rami", "Prendi la strada dell'Argine"]
    },
    "114": {
      "text": "Alle ginocchia. Alla cintura. Nessuno ti tira: ci vai con le tue gambe, e ti sembra anche una cosa gentile da fare, dare una mano a una che lavora di notte. Quando ti accorgi che l'acqua è al petto hai già la bocca aperta, perché stavi per risponderle.\n\nDavanti, sul fondo, i piedi non sentono più niente.",
      "scelte": ["Un altro passo", "Torni a riva, un piede alla volta"]
    },
    "115": {
      "text": "È una tettoia su quattro pilastri, con sotto una vasca lunga, e tutto intorno acqua ferma. Le donne di Hask venivano qui quando c'era la strada. Sul bordo la pietra è consumata in undici punti, uno per ognuna. Adesso se ne usa uno solo, ed è bagnato.",
      "cerca": [["Le lenzuola appese", "Strizzate tutte allo stesso modo. Le pieghe girano verso sinistra, una dietro l'altra, fitte."], ["La panca", "Tre lenzuola piegate in quattro, con un sasso sopra perché non volino via. E un mazzetto d'erbe legato con un filo rosso, di quelli che si mettono nell'armadio."], ["La pietra", "Vicino al suo posto ci sono delle tacche fatte con l'unghia: una fila alta e una bassa. La bassa cresce di notte in notte. Quella alta è ferma."]],
      "scelte": ["Ti siedi ad aspettare"]
    },
    "116": {
      "text": "Quattro colpi buoni, e nel mezzo aspettare: quando tira vento i chiodi ticchettano tutti insieme, e un colpo in più non lo sente nessuno.",
      "dopo": "Al quarto si apre. I chiodi, sopra la tua testa, hanno smesso di ticchettare. Hai la sensazione che stiano ascoltando, e mi sa che non sbagli.",
      "scelte": ["Scendi"]
    },
    "117": {
      "text": "Lo finisci, ossa comprese, e ti lecchi le dita.\n\nFuori la cosa pesante sospira. Si alza, fa un giro intorno al capanno, e si rimette giù dall'altra parte. Aveva cucinato lei, in un certo senso, ma lasciamo stare.",
      "scelte": ["Sali sul tetto a contare i fuochi"]
    },
    "118": {
      "text": "Finisce contro la parete di fondo, sotto le pelli, con te seduto per terra che tieni ancora il gancio e non sai bene chi dei due abbia smesso per primo.\n\n[!#245] La lampada la ritrovi a tentoni. Si riaccende al terzo colpo di acciarino, e forse si stava meglio al buio.\n\nLei respira altre quattro volte. La tua sinistra è appoggiata sul pavimento, a un palmo dal suo muso, e lei guarda quella: la mano. La guarda come si guarda uno che ti deve dei soldi.\n\nPoi non guarda più niente.\n\n[#245] Della pelle di volpe resta la coda, e della lampada il manico. Ne hai un'altra, più brutta.\n\nRimettere in piedi il banco ti costa mezz'ora, e rimetterci sopra lei un'altra mezza.",
      "scelte": ["Riprendi il coltello"]
    },
    "119": {
      "text": "Uno di quei nomi ti è rimasto in tasca. A Hask non lo porta nessuno. Ulla, quando ci arrivava, si fermava col cucchiaio per aria.",
      "risposte": ["linne"],
      "scelte": ["Stai zitto, e prendi il capo del lenzuolo"]
    },
    "120": {
      "text": "Sei. Cioè tre cani, e uno è alto come un vitello. Erano di qualcuno: il primo ha ancora il collare. A giudicare dal pelo, che gli viene via da solo, in acqua ci stanno da un paio d'anni. Così vicino al paese non li avevo mai visti. Finché c'è il fuoco, non si azzardano.\n\n«Toppa?» dice Bram. Quello col collare gira la testa. «Era di mio zio» dice Bram.",
      "scelte": ["Vi mettete spalla contro spalla, col ferro in mano", "Tendi una corda bassa fra due pali", "Rovesci il barile giù per l'argine e ci butti un tizzone", "«Toppa. Seduto.»"]
    },
    "121": {
      "text": "[!toccato*>=1] È foderata di lana. Dentro ci sono trenta chiodi lunghi un palmo, in fila, ognuno nel suo posto cucito su misura. Quasi tutti sono neri. Neri e leggeri: se ci soffi sopra si muovono. Gli altri, pochi, sono grigi.\n\n[!toccato*>=1] «I neri sono morti» ti ha detto Ulla, o te l'ha fatto capire. Le bestie morte, negli ultimi dodici anni, sono passate tutte dalla stessa bottega. Ci hai pensato? Io spero di no. Cerca il chiodo, dai.\n\n[toccato*>=1] Lo rimetti nel suo posto, dalla parte giusta. Gli altri aspettano.\n\nUna goccia. Con due tacche sotto.",
      "scelte": ["Il primo della fila in mezzo", "Il secondo", "Il terzo", "Il quarto", "L'ultimo della fila", "Quello grosso, più in basso"]
    },
    "122": {
      "text": "Una pietra. Poi il manico di una forca, e uno zoccolo, che è di una donna che di solito è gentilissima.\n\nVai giù. Da terra vedi tanti stivali; poi gli stivali fanno tutti un passo indietro, perché è arrivata lei, e ha visto in che stato sei.\n\nSi inginocchia. Bagna un angolo del grembiule con la lingua, ti tiene fermo il mento e ti pulisce il sangue dalla bocca. Lo fa davanti a tutti.\n\nLe forche, dopo, restano in mano alla gente come restano in mano le cose quando non ti ricordi più cosa eri venuto a prendere.",
      "scelte": ["Ti tiri su"]
    },
    "123": {
      "text": "Alza una zampa e la tiene davanti a te, aperta. La ritira quando gli fa male. Poi ci riprova."
    },
    "124": {
      "text": "Sta in ginocchio sul gradino del canale, dove di giorno vengono le donne di Hask. In ginocchio è alta quanto te. Le braccia le arrivano nell'acqua senza bisogno di piegarsi: bianche, con le dita cotte dal sapone. I capelli sono rossi, le coprono la faccia, e le finiscono nel bucato.\n\nSbatte il lenzuolo sulla pietra. Poi lo strizza, e lo gira verso sinistra, sempre da quella parte, finché non esce più una goccia.\n\nSulla pietra asciutta ne ha già tre, piegati. Li tocca con un dito. «Papà» dice. «Pell.» Il terzo lo liscia un po' di più. «Io.»\n\n[goccia] Sull'orlo del grembiule, in filo rosso, c'è una goccia con due tacche sotto.",
      "scelte": ["Resti accucciato dove sei", "Le parli", "Corri ad avvisare al mulino"]
    },
    "125": {
      "text": "«È di Linne» dici. «È sua figlia.» E con il mento indichi Wim.\n\nWim si volta a vedere chi ha dietro.\n\nIn quella stanza ci sono ventisei persone che l'hanno vista nascere. Fanno tutte la stessa faccia, quella di quando una parola ti scappa proprio sul più bello, e poi la parola non viene e la faccia torna a posto.\n\n«Io ho solo Pell» dice Wim.\n\n[primo-a] Lo dice ancora così: ho.",
      "scelte": ["«La terza»"]
    },
    "126": {
      "text": "«Azzurro» dice Wim. Ci pensa. «Corto di maniche. Cioè, le maniche vanno bene, sono io che dico corte perché...»\n\nCon la mano ti fa vedere un'altezza: più o meno la spalla di uno di diciassette anni. La mano resta lì per aria, a misurare qualcuno, e se la guarda anche lui. Alla fine la usa per grattarsi il collo, paga la birra e si ricorda che ha lasciato la macina accesa.",
      "scelte": ["Torni da Grette"]
    },
    "127": {
      "text": "[!#47&!#216] Accendono i due fuochi che restano. A Hask di grasso ce n'era per cinque, e così stasera quei due sono altissimi.\n\n[!#195&!#47&!#216] Jorn Vesk si è offerto per il Passo. «Voglio vedere se ci prova con me» ha detto.\n\n[#195&!#47&!#216] Per il Passo ci voleva uno. Jorn Vesk si è alzato, ha preso la forcella dal muro ed è uscito, senza guardare nessuno.\n\n[#47&!#216] È quasi notte. Dalla fucina arriva ancora un po' di rosso.\n\n[#216] È quasi notte. Le porte si chiudono una dopo l'altra, e dietro a ogni porta si sente spostare un mobile.\n\n[appeso] All'insegna della locanda c'è rimasta appesa la corda. Nessuno si decide a toglierla, perché toglierla vorrebbe dire toccarla.\n\nTu hai al polso una striscia di tela, e da qualche parte, qui, c'è un chiodo con lo stesso segno.",
      "scelte": ["Da Ulla, ai piedi dell'albero", "Alla fucina", "Dietro all'albero, al pozzo"]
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
    "131": {
      "text": "Gira lei e giri tu, e intanto cammini all'indietro. È un trucco da macellaio. Una bestia che ha una cosa da finire ti viene dietro dappertutto.\n\nMezza Hask, con le forche in mano, vi guarda attraversare la piazza strizzando un lenzuolo. A nessuno viene da ridere.\n\nSotto l'albero la tela è quasi asciutta. «Bene» dice lei. «E adesso?»",
      "scelte": ["Adesso il chiodo", "Adesso la chiama Wim", "«Adesso vai a casa» dici, e le indichi la palude"]
    },
    "132": {
      "text": "Chiude gli occhi e se lo gira in bocca come un pezzo di zucchero.\n\n«Buono» dice. «È uno buono.»\n\nDa qualche parte, sopra, una persona si ferma a metà di un gesto, guarda il muro, e poi continua. Tu ti senti più leggero di un peso che fino a un momento fa non sapevi di portare. Non è una bella sensazione, lo dico per quando ti ricapiterà.\n\nSi sposta, e fra la sua spalla e la cassa c'è posto per passare.",
      "scelte": ["Ti infili"]
    },
    "133": {
      "text": "Lui apre la bocca, che è larga quanto la strada, e tira fuori la lingua. Sulla punta c'è un dado. Lo posa sulla pietra, lo spinge verso di te con molta cura, e ti guarda.\n\n[#149] È d'osso, con un angolo limato. Uno uguale l'hai visto ieri l'altro, alla locanda, sul tavolo dei Vesk.\n\n[ferri] Pende da una parte, e chi lo lancia piano lo sa.\n\nVuole giocare. È la sua strada: decide lui il pedaggio."
    },
    "134": {
      "text": "Ti danno cinque rami. Non si capisce chi li ha raccolti, né per che cosa; te li mettono in mano e chiudono la mano loro.\n\nLa donna degli Harke ha tolto i vasetti dalla barca. Voleva versare le sanguisughe nel canale, poi ci ha pensato e le ha portate a casa, perché a suo marito facevano bene.\n\nGli stivali di Odo erano rotti tutti e due. Li ho visti da sotto.",
      "scelte": ["Aspetti che la piazza si svuoti"]
    },
    "135": {
      "text": "Pell dorme con gli occhi aperti e la guancia su una cosa azzurra. Lo chiami e non ti sente. Fuori ricomincia la canzone, e lui, a ogni parola, muove le labbra.\n\nAl secondo verso mette giù un piede. Al terzo l'altro. Va alla finestra, e il gancio lo trova senza cercarlo, perché sarà la decima notte che ci prova. Le altre volte lei non si era avvicinata tanto.",
      "scelte": ["Lo prendi per la vita", "Gli leghi una caviglia al letto", "Canti anche tu, più forte"]
    },
    "136": {
      "text": "Per tre rami viene fuori che lavorano per la Veglia. Roba onesta, con tanto di foglio. Ogni autunno passano da Hask, ritirano una cassetta e la portano su al passo, al capitano Rauk: la decima, si chiama, e la danno tutti i villaggi. Pesa come un gatto.\n\n«E dentro?»\n\n«Mai guardato» dice il vecchio. «È chiusa con la ceralacca. Siamo gente onesta.»\n\nLì dietro a Sverre cade un secchio.",
      "scelte": ["Ringrazi, anche se hai pagato"]
    },
    "137": {
      "text": "Rema all'indietro per tutto il pomeriggio. Ti racconta di quando con le sanguisughe si faceva la fila, e di un fratello che forse non ha mai avuto.\n\nAll'ultimo palo si ferma. Dice che gli si fredda la pentola, e la pentola è lì fra i suoi piedi, spenta da ore.\n\n«Se ti dà il lenzuolo» dice, «fai come fa lei. Non fare come ti viene.» Poi si gira sulla panca, e per una volta va via con la faccia in avanti.",
      "scelte": ["Fai l'ultimo pezzo a piedi"]
    },
    "138": {
      "text": "Prima in ginocchio, poi giù, con la faccia nel fango. Per terra i rumori arrivano in fila, uno dietro l'altro, e hanno tutti il loro posto. I Vesk che litigano. Quattro fuochi. Un ragazzo che sposta il peso da un piede all'altro.\n\nE due piedi scalzi, bagnati, che vengono via dalla cenere dell'Argine e vanno verso il mulino. Non hanno fretta. Girano intorno a una buca che al buio non si vede: la strada la sanno.\n\nQuando ti rialzi hai la bocca piena di saliva. Te la asciughi con la manica, e ti guardi in giro per sapere se ti ha visto qualcuno. (Sì.)",
      "scelte": ["Corri al fuoco dell'Argine", "Vai verso la voce", "Vai al mulino"]
    },
    "139": {
      "text": "La bocca delle tenaglie si chiude sull'arco del catenaccio come se l'avessero fatta per quello. Adesso si gira.\n\nIl ferro è pieno di graffi, trent'anni di graffi, e vanno tutti verso sinistra. Sono quelli di quando lo chiudono.",
      "scelte": ["Giri verso destra", "Giri verso sinistra"]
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
    "145": {
      "text": "«E chi lo sa» dice Odo. «L'ho scritto io, eh. La elle la faccio così. Però una che si chiama Linne non l'ho mai vista.»\n\nSi gratta il collo. «La sera ci passo sopra con la lanterna. Leggo, mi viene da piangere, e bevo. Poi leggo la seconda riga e mi sento un cretino.»\n\nGli chiedi cosa si ricorda di quella notte.\n\n«Una scala» dice Odo. «Dormivo in barca, sul canale, e c'era una scala appoggiata all'albero. Sotto ce n'era una piccola, coi guanti, che la teneva ferma.» Si guarda in giro. «L'avrò sognata. Ho sete.»",
      "scelte": ["Gli prendi la bottiglia e la butti in acqua", "Gli passi la bottiglia"]
    },
    "146": {
      "text": "[!cancellate] «La Zitta» dice Jorn. «Era davanti a casa tua. L'hanno vista, e c'erano le impronte. Quattro dita! Ti porta la legna! Voi due ve la intendete.»\n\n[cancellate] «La palude» dice Jorn. «Ci vanno in tanti, e non torna nessuno. Tu ci vai, ci dormi due notti e torni pettinato. C'è una cosa grossa laggiù, che a te non ti tocca. Voi due ve la intendete.»\n\n(Che voi due ve la intendiate è una parola grossa. Comunque.)",
      "scelte": ["Guardi Pell, seduto sulle scale", "Fai parlare Odo", "Fai parlare Bram", "Racconti cosa c'era scritto nel fango, al guado", "«Se la vedete, ditele che grazie per la legna»", "Ti metti a gridare anche tu"]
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
    "150": {
      "text": "C'è una ragazzina con i capelli rossi e un grembiule azzurro che le sta grande. Arriva giusta alla maniglia. In mano ha due focacce in uno strofinaccio. «Quella di sotto è per lei» dice. «Pell dice che gliela mangio io. Non è vero. Una volta sola.»",
      "dopo": "Adesso arriva al gancio. Adesso alla tua spalla. Piove, nevica, una volta ha il braccio al collo e la focaccia la porta coi denti. Ti racconta del mulino. Tu dici grazie e le dai un osso per il cane. Una volta le hai anche chiesto come si chiama, e lei ha riso tanto, perché erano quattro anni che veniva.\n\nOgni mattina. Anche quella prima della fiera.\n\n(Guardavo da dietro la legnaia. Se ti interessa, a me piaceva.)",
      "scelte": ["Apri la mano"]
    },
    "151": {
      "text": "«L'ho trovata.»\n\n«Al polso» dice Jorn.\n\n«Al polso.»\n\nGrette fa una tacca dall'altra parte, e nel farla sospira. Si vede che da te si aspettava di meglio.",
      "scelte": ["«La terza»"]
    },
    "152": {
      "text": "[#189] Il tuo piatto è rimasto dov'era. Wim ci ha messo sopra un altro piatto, per tenertelo caldo.\n\n[!#189] Wim apre prima che tu bussi. Ha una candela in mano e la camicia abbottonata storta. «È tardi» dice. «O è presto?»\n\nGli dici di non aprire a nessuno, stanotte. Wim ti fa presente che di notte non viene mai nessuno. Intanto, da sotto la porta del magazzino, esce una riga d'acqua; lui la guarda, e va a prendere lo straccio.\n\n[lava] Fuori, sul canale, hanno smesso di battere i panni.",
      "scelte": ["Aspetti in cucina, con lui", "Vai a vedere Pell", "Esci ad aspettare sul canale"]
    },
    "153": {
      "text": "Glielo spieghi con uno strofinaccio. Lo bagni nel secchio dei boccali, lo pieghi in quattro sul banco, bordo contro bordo, e lo appoggi sulla candela. La candela fa pff. Resta un filo di fumo dritto.\n\nNessuno parla. L'odore lo riconoscono tutti: è quello che c'era all'Argine, la mattina dopo.\n\n«Lo sai piegare bene» dice Grette.\n\n[#340] «Ho imparato stanotte» dici.\n\n[!#340] «È una vita che piego pelli» dici.\n\nGrette fa una tacca sul formaggio, dalla tua parte.",
      "scelte": ["«La seconda»"]
    },
    "154": {
      "text": "Guarda il gancio. Te lo toglie di mano come si tolgono le forbici a un bambino, lo sciacqua, lo asciuga e lo posa sulla panca. Nel farlo ti ha rotto un dito, e lei a queste cose non ci fa caso.\n\nPoi ti porge di nuovo il lenzuolo.",
      "scelte": ["Prendi il capo, con la mano che funziona", "La chiami per nome"]
    },
    "155": {
      "text": "Si addormenta seduta, con la guancia sul bucato pulito. Tagli la striscia dell'orlo, dove c'è il ricamo: una goccia rossa, con due tacche sotto. Col coltello sei bravo. Non si sveglia.\n\nDice qualcosa nel sonno. Dice: «Arrivo.»\n\nTu resti dietro alle lenzuola fino a giorno, con un pezzo di stoffa in mano, e non ti decidi né ad andare né a restare.",
      "scelte": ["A un certo punto ti addormenti anche tu"]
    },
    "156": {
      "text": "«È buono» dici. «È sempre stato buono.»\n\n«Lo dici tu che lo vendi» dice Jorn.\n\nSu questo, per una volta, è difficile dargli torto. Grette fa una tacca sul formaggio, e la fa dall'altra parte.",
      "scelte": ["«La seconda»"]
    },
    "157": {
      "text": "Un giro al collo, un giro al trave, un nodo da anguille, e sei già lontano quando lei tira. Tira una volta sola. Poi si ferma e fa una cosa che in dodici anni non hai visto fare a nessuna: mette la zampa sul nodo e comincia a scioglierlo. Dalla parte giusta, anche. Le mancano i pollici, se no era già fuori.\n\nQuando si accorge che la guardi dice una parola, storta, con tutti quei denti in mezzo. Acqua, hai capito tu. Da fuori si è sentito altro, e prima o poi ne parliamo.",
      "scelte": ["Le dai da bere", "Accorci il laccio finché smette"]
    },
    "158": {
      "text": "Due volte nella stessa notte e nello stesso punto. La prima ti avevo tirato fuori. La seconda stavo già dall'altra parte del canale, perché pensavo che la lezione bastasse.\n\nIn quell'acqua si tocca quasi dappertutto, e ci si annega benissimo lo stesso. Ti ho cercato fino a mattina. Avevi ancora in mano il coltello col manico rifatto, e c'è voluto parecchio per fartelo lasciare.\n\nTi hanno trovato all'Argine, pettinato, in un lenzuolo pulito. Quello non ce l'ho messo io."
    },
    "159": {
      "text": "Stasera non chiama uno solo. Li chiama tutti, per nome, uno dopo l'altro, e dopo ogni nome dice che è pronto.\n\nLa gente posa le forche. Le appoggia al muro per bene, perché non cadano. Poi si avvia verso l'abbeveratoio, in fila, e quelli dietro non spingono.\n\n«{nome}» dice la voce. «Si fredda.»",
      "scelte": ["Ti tappi le orecchie con la cera", "A te ci vuole altro", "La canti anche tu, più forte, e stonata", "Ti aggrappi al palo dei cavalli"]
    },
    "160": {
      "text": "D'inverno i rospi stanno sotto terra. Questi stanno sulla strada, seduti, girati tutti dalla stessa parte, e sono molti di più di quelli che hai voglia di contare.\n\nIn mezzo ai rospi c'è una montagnola grande come un carro di fieno rovesciato. Ce ne sono seduti anche lì sopra. È calda, il calore si sente da qui. Poi la montagnola apre un occhio; l'altro lo apre dopo, con comodo.\n\nOccupa l'argine da una parte all'altra, e non ha l'aria di uno che deve andare da qualche parte.",
      "scelte": ["«Permesso»", "Gli chiedi come si chiama", "Provi a passare di lato, sulla scarpata", "Metti mano al gancio"]
    },
    "161": {
      "text": "«Bella nottata» dici alla porta. La porta non ti interrompe, e allora vai avanti.\n\nRacconti di Hask, di quanto chiedono i Brack per una pecora morta. Racconti che una volta avevi un cane, o ti pare, e che il nome non ti viene. Che l'anello d'inverno stringe. Che la gente dice che parli da solo, e tu lo sai che lo dicono, però da solo, a te, non è mai sembrato.\n\nDall'altra parte non risponde nessuno.\n\n(A volte uno vorrebbe. Ci prova anche, e viene fuori un verso che poi spaventa tutti.)",
      "scelte": ["A forza di parlare ti addormenti"]
    },
    "162": {
      "text": "Toppa si siede.\n\nSi siede storto, con l'acqua che gli esce da sotto il collare, e alza una zampa. Bram gli dice che è bravo e gli si rompe la voce a metà. L'altro cane guarda come si fa, e si siede anche lui.\n\nQuello grosso no. Quello un padrone non ce l'ha mai avuto.",
      "scelte": ["Ti metti fra lui e Bram"]
    },
    "163": {
      "text": "È vuoto. Non mandava giù niente da mesi, a occhio. C'è solo un dado d'osso con un angolo limato.\n\n«Ingoiano quello che hanno paura di perdere» dici. L'hai detto ad alta voce, seduto sull'argine, con la roba di un altro in mano. Poi ti sei guardato l'anello.",
      "scelte": ["Ti rimetti in strada"]
    },
    "164": {
      "text": "[#135] Lui esce dalla finestra, e siccome non lo lasci esci anche tu, nel modo in cui esce un armadio.\n\nPesa quanto un agnello, e ti trascina. Dall'acqua gli parlano, e Pell risponde di sì con la testa.",
      "tieni": ["«Pell. È pronto.»", "«Hai i piedi nudi. Te l'ho detto mille volte, dei piedi.»", "«Vieni a darmi una mano, su. Da sola mi vengono storte.»", "«Chi è che ti tiene?»", "«Signore? Quello è mio fratello. Per piacere.»"]
    },
    "165": {
      "text": "La pietra si volta per vedere chi sei.\n\nVai sotto. Ti tira fuori una radice, o meglio, ti ci aggrappi tu, e quando sei di nuovo all'aria hai perso la strada che avevi fatto e ne hai guadagnata un po' di quella che mancava. Hai le gambe piene di sanguisughe, grosse come pollici.",
      "scelte": ["Te le strappi e salti sulla prossima pietra", "Te le strappi e salti sulla prossima pietra", "Te le strappi e nuoti fino ai pali", "Le lasci fare"]
    },
    "166": {
      "text": "Gli prendi la mano, ci metti dentro il chiodo e gliela chiudi con la tua.\n\nAll'inizio niente. Poi Wim ride, come ride uno a cui hanno appena messo in braccio una cosa che strilla. «Guarda quanto pesa!» dice. Dice che ha imparato a contare sui sacchi, che a sei anni gli ha corretto un conto davanti a un cliente, e che lui si è arrabbiato e poi è andato di là a ridere.\n\n«Linne» dice.\n\nLe cose però gli tornano in ordine, e dopo l'estate viene l'autunno. Lo vedi che ci arriva. Smette di ridere.\n\n[!primo-a] «L'ho detta io» dice. «Toccava a Pell. Ho detto lei.»\n\n[primo-a] Guarda il gradino del canale. «Allora Pell» dice. «Allora l'ho detta per niente.»\n\n(Qui preferisco non dire la mia.)",
      "scelte": ["«Stasera, all'albero. La chiami tu»", "«È lì sotto che dorme. Vai»", "«Chiamala. E vieni con me all'albero»", "«Portala via di qui»"]
    },
    "167": {
      "text": "La pelle la annusa, la tira, ci soffia contropelo. È un bel lavoro: nemmeno un taglio di troppo. «Ci rimetto» dice il vecchio, e allunga già la mano, che è il suo modo di dire che ci guadagna.\n\nQuando si sfila lo spago dal collo, sotto ha la pelle rossa a forma di anello. Non ne parla, e tu nemmeno.",
      "scelte": ["Te lo metti in tasca"]
    },
    "169": {
      "text": "«È una di voi» dici. «È di Hask. Sta tornando a casa.»\n\nCome discorso finisce lì. Adesso conta chi si muove, e da che parte."
    },
    "170": {
      "text": "Da dietro le lenzuola si vede tutto. Arriva, si inginocchia, si tira su i capelli. Lava. Con i lenzuoli ci parla: a uno dice che è stato bravo, a un altro dice che con quella macchia bisognava pensarci prima. Per strizzare gira verso sinistra, da sola, e l'altro capo lo tiene coi denti.\n\n[secchi] «Ecco fatto, signora Tove» dice al più grande, e gli passa sopra la mano.\n\nIl grembiule se l'è tolto per non bagnarlo. È appeso a un chiodo, a un passo da te.",
      "scelte": ["Vieni fuori, piano, con le mani in vista", "Aspetti che si addormenti e tagli un pezzo di grembiule"]
    },
    "171": {
      "text": "Prima di andare Wim è tornato in casa. Ha preso due coperte, il sapone e tre piatti.\n\nVanno per la strada dell'Argine. Lui parla del tempo, della ruota, di quanto costa l'orzo. Lei gli cammina accanto piegata in due, per sentirlo meglio, e gli tiene un lembo della manica. Il chiodo ce l'ha lui, nel taschino. Nessuno dei due si volta.\n\n[!primo-a] Uno dei tre piatti l'ha ridato. Pell sta sulla porta e ce l'ha in mano. Suo padre gli ha detto che torna presto, e Pell gli ha detto di no. «Vai» gli ha detto. Dodici anni, e quella voce lì non gliel'avevo mai sentita.\n\n[primo-a] Tre piatti. Li ho contati anch'io.",
      "scelte": ["Li guardi finché si vedono", "Gli gridi dietro da dove si passa asciutti"]
    },
    "172": {
      "text": "«Te l'avevo detto» fa il vecchio. Sverre insiste: mentre loro arrivavano l'ha vista ingoiare una cosa che luccicava. Si prende una sberla sull'altra guancia, così fanno pari, e se ne vanno litigando su chi dei due deve portare la lanterna.\n\nResti con la fronte contro il paletto finché non li senti più.",
      "scelte": ["Vai ad accendere il fuoco", "Esci dal retro e gli vai dietro"]
    },
    "173": {
      "text": "Abbracci il palo. È ghiacciato e puzza di cavallo, e ci premi la faccia contro per sentire quello e basta.",
      "tieni": ["«È pronto.»", "«Ti ho messo da parte la focaccia.»", "«Quella di sotto.»", "«Dai, che poi diventa dura.»"]
    },
    "174": {
      "text": "Risali che hai le mani sbucciate. La piazza è piena di gente in camicia, e guardano tutti dalla stessa parte.\n\nIl fuoco del Passo era alto come una casa. Non c'è più. C'è un fumo bianco, dritto, e dentro al fumo una voce che sta finendo la canzone con calma, perché ormai la strada la sa.\n\nNe resta uno. È in fondo alla via del mulino, e davanti, con un forcone, c'è Wim.",
      "scelte": ["Corri verso il Passo"]
    },
    "175": {
      "text": "Passate in mezzo ai canneti con la campana che dondola. Ogni tanto Ebbe alza una mano e saluta qualcuno a riva. A riva non c'è nessuno.\n\n«La piccola come sta?» chiede.\n\n[grettebimba] «Affetta formaggio» dici.\n\n[grettebimba] «Fino o grosso?»\n\n[grettebimba] «Fino.» Lui non dice più niente per un pezzo, ma guida con una mano sola.\n\n[!grettebimba] Non sai di chi parla. «Bene» dici, ed è quello che voleva sentire.\n\nAl lavatoio accosta così piano che non te ne accorgi. «Un ramo» dice. Glielo dai. Lui te ne rende mezzo, perché è bassa stagione.",
      "scelte": ["Scendi"]
    },
    "176": {
      "text": "Lavori bene, come al solito. La pelle viene via tutta intera e la tendi sul telaio; il grasso riempie due secchi. È mentre raschi la testa che trovi un buco nell'orecchio. Piccolo, tondo, coi bordi guariti da un pezzo, proprio in mezzo al lobo.\n\n«Una zecca» dici.\n\nDa solo dici parecchie cose ad alta voce, ma quella l'hai detta due volte.",
      "scelte": ["Porti fuori i secchi"]
    },
    "177": {
      "text": "Il piolo numero undici era di bellezza. Scendi gli altri tutti insieme.\n\nQuando riesci di nuovo a respirare sei seduto su uno sgabellino. Lo era, uno sgabellino. Accanto, intatta, c'è una cesta da lavoro con dentro una sciarpa lunga nove braccia.",
      "scelte": ["Vai avanti"]
    },
    "178": {
      "text": "Ci pensa. Annuisce. È una rotta che conosce.\n\n«Si tenga» dice, e gira il timone che non c'è. Tu ti siedi sulla panca col coltello in mano. Per un bel pezzo non succede niente, e cominci a sentirti ridicolo.\n\nPoi il fango fa un rumore lungo, come uno stivale quando finalmente viene via, e il traghetto si stacca.",
      "scelte": ["Ti tieni"]
    },
    "179": {
      "text": "«Mio padre era un mercante di passaggio» dice Grette.\n\n«Tuo padre aveva una barca. C'è inciso nel legno: Grette, tre anni.»\n\n[!fermo] «E adesso dove sarebbe?»\n\n[!fermo] «Al relitto. Fa ancora servizio. Un ramo a testa.»\n\n[!fermo] Grette ride. Si gira verso il muro e continua a ridere, e dura un po' troppo. Poi si soffia il naso nello strofinaccio. «Un ramo» dice. «Ladro.»\n\n[fermo] «E adesso dove sarebbe?»\n\n[fermo] Potresti dire che è annegato trent'anni fa, e sarebbe quasi vero. Le dici che l'hai conosciuto l'altro ieri. Lei guarda il gancio che hai alla cintura. Prende il bicchiere che ti aveva messo davanti, lo vuota nel secchio e lo lava.",
      "scelte": ["E già che ci sei le racconti dei bottoni", "«Stasera non ammazzatela subito»", "Te ne vai"]
    },
    "180": {
      "text": "[!ca*>=3] Il cane ha finito col palo e adesso ringhia al mulo. Il mulo mastica una corda, e nessuno dei due Brack se n'è ancora accorto.\n\n[ca*>=3] Hanno caricato il mulo. Il vecchio si siede sull'ultimo fagotto a braccia conserte, e da lì non ti toglie più gli occhi di dosso. Per lui la visita è finita.",
      "scelte": ["Rivuoi l'anello", "Parli con il vecchio", "Parli con Sverre", "Dai un'occhiata nella tenda, quando si girano", "Torni in piazza"]
    },
    "181": {
      "text": "A Hask arrugginisce tutto in una settimana: i cardini, le pentole, la gente. Questo catenaccio è lucido, e il buco della chiave è unto di fresco.\n\n[ferri] Con due ferretti e mezz'ora sapresti aprirlo. È un pensiero, e i pensieri così, di giorno, in mezzo alla piazza, si tengono in tasca.\n\n«Ci tengo le mele» dice Ulla, alle tue spalle. Non l'hai sentita arrivare. Ha il cucchiaio in mano, e lo tiene come tu tieni il gancio.",
      "scelte": ["Dici che le mele stanno bene al fresco"]
    },
    "182": {
      "text": "Spinge contro i palmi come la testa di un vitello che vuole nascere. Tu pianti i piedi. Lei intanto parla, e la voce le cambia a ogni frase, sempre più in alto.",
      "tieni": ["«Fa freddo, qui.»", "«Chi è che mi chiama?»", "«Piano, che mi fate male.»", "«Ho le mani piccole.»", "«Papà?»"]
    },
    "183": {
      "text": "Lo chiedi gentile, come se parlassi di uova. E Sverre, che è un ragazzo educato e a domanda risponde, dice che al passo c'è un capitano, e che il ferro con quella riga lo paga quaranta.\n\nIl vecchio chiude gli occhi. Quando li riapre il numero è ancora lì, in mezzo alla stanza; rimetterlo dentro non si può.\n\n«Trentacinque» dice, e si capisce che gli fa male.",
      "scelte": ["Glielo vendi a trentacinque", "Chiudi la mano"]
    },
    "184": {
      "text": "Toppa esce dall'acqua dieci passi avanti a te, sale su una pietra e si siede. Quando arrivi si tuffa, e ricompare sulla pietra dopo. Una volta ne sceglie una che si muove: le mostra i denti, le butta addosso un po' d'acqua e cambia strada.\n\nDall'altra parte gli gratti la testa. Il pelo ti resta in mano. Lui si siede storto, e aspetta che tu gli dica che è bravo.",
      "scelte": ["Glielo dici"]
    },
    "185": {
      "text": "Dopo mangiato il vecchio dorme seduto, con la bocca aperta e le mani incrociate sopra il bozzo. Ci metti un'eternità: prima un dito, poi l'altro, poi il coltello sullo spago.\n\nIl cane guarda tutto. Gli hai dato la cotenna del lardo, e per la prima volta in vita sua ha qualcosa da fare con la bocca che non sia ringhiare.\n\nSul petto del vecchio resta un segno rosso, tondo. Nel sonno ci si gratta, e sorride.",
      "scelte": ["Te ne vai in punta di piedi"]
    },
    "186": {
      "text": "Due pezze di cuoio grosso, un ago da sella, un gomitolo di spago cerato. Le posi sulla pietra, ci metti sopra un sasso e ti incammini senza voltarti. (Ti sei voltato. Una volta sola, e hai fatto finta di guardare un uccello.)\n\nDopo un po' si sente uno che si siede, uno che dice ahi, e per mezz'ora buona il cic ciac si ferma del tutto.\n\nErano le pezze per il tuo giaccone.",
      "scelte": ["Scegli la strada"]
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
    "190": {
      "text": "«È avanzato» dici al buio, e richiudi subito, che esce il caldo.\n\nPer un pezzo non succede niente. Poi la scodella si sposta sulla pietra, piano, per non fare rumore.\n\n(Era bruciato da una parte. Te lo dico perché qualcuno, prima o poi, te lo deve dire.)",
      "scelte": ["Sali sul tetto a contare i fuochi"]
    },
    "191": {
      "text": "«E quello dove va?» dice qualcuno.\n\nTi ci trovano in mezzo, e la prima cosa che arriva è una rapa. Le altre le tirano più vicino. Quando hanno finito la verdura, Jorn ti prende per il giaccone e ti spiega che se uno non ha niente da nascondere passa dalla piazza.\n\nIntanto a tirare giù Odo ci ha pensato Dorran, con una mano sola.",
      "scelte": ["Ti portano dentro"]
    },
    "192": {
      "text": "Di solito ci vuole mezz'ora. Questo qui però è stato aperto e chiuso ogni sera per trent'anni, e ormai basta chiederglielo.",
      "dopo": "Scatta con un rumore grasso, da cucina. Sollevi la prima asse. Sotto c'è buio, tanto, e in fondo al buio una cosa che respira con molta calma.",
      "scelte": ["Scendi"]
    },
    "193": {
      "text": "L'unica cosa asciutta è il ceppo su cui stava seduto Bram. Tagli i trucioli, li ungi col fondo del barile e tiri fuori l'acciarino. Dalle canne viene un rumore d'acqua, come quando un cane esce dal fosso e si scrolla. Poi un altro uguale, più a destra.",
      "dopo": "[secchi] Prende al primo truciolo. È il grasso della tua bestia, e fa una fiamma alta che in punta diventa verde: per dieci passi intorno ci si potrebbe leggere.\n\n[sepolta] Prende, ma di grasso buono non ce n'è, e viene un focherello da pastori. Fa luce fino alle prime canne e lì si stanca.\n\nIn mezzo alle canne ci sono degli occhi.",
      "scelte": ["Li conti"]
    },
    "194": {
      "text": "«Uno» dice. «Uno che pensa a te.»\n\nTe lo spiega a pezzi. Lì sotto si dimentica. Lui tiene chiuso, e per tenere chiuso ci vuole qualcosa da tenere in mente; i suoi li ha finiti, e quelli di Ulla arrivano freddi. Gli serve qualcuno di vivo. Una faccia, e il bene che ti vuole.\n\nQuella persona di sopra non si accorgerà di niente. Ti vedrà passare, e penserà: un macellaio.",
      "scelte": ["Gli dai Grette", "Gli dai Dorran", "Gli dai Pell", "Gli dai Bram", "Gli dai Sverre", "Gli dai Odo", "Gli dai il ragazzo degli stivali", "Gli dai quella che ti rimette a posto la legna", "Non hai niente da dargli, o non vuoi"]
    },
    "195": {
      "text": "Bram va a fuoco fino alle orecchie. Poi dice tutto d'un fiato che lui è vivo perché il macellaio gli ha dato la cera, che lui la cera non la voleva mettere, perché la voce gli piaceva, e che Till invece non ce l'aveva, e doveva dargliene metà, e non ci ha pensato.\n\nAdesso ci pensa. Si vede che ci penserà per un bel po'.\n\nJorn Vesk apre la bocca e la richiude. Si siede. Da qui in avanti non dice più niente a nessuno.\n\nGrette fa la tacca dalla tua parte.",
      "scelte": ["«Avete finito?»"]
    },
    "196": {
      "text": "Lo dici per fare lo spiritoso. Ti viene così, quando hai paura.\n\nNon ride nessuno, e Grette segna contro.\n\n(Prego.)",
      "scelte": ["«Avete finito?»"]
    },
    "197": {
      "text": "[anello2] Lo appoggi sul banco e ci tieni un dito sopra, che coi Vesk non si sa mai.\n\n[!anello2] Di anello ti è rimasto il tuo, e fai vedere quello: la mano aperta sul banco, come quando te la leggono.\n\nRispondono in quattro e parlano tutti di altro: il gelo; il prezzo del sale; la gamba di Till, che quando cambia il tempo lo sa prima lei. Poi uno (il mugnaio, che è venuto a portare la farina; ha la voce di chi dorme poco) dice che a lui, in casa, è capitata una cosa ancora più strana. C'è un vestito da ragazza. Sua moglie è morta da dieci anni, e lui un vestito così non l'ha mai comprato.\n\nRidono. Lui no, o se ride io non l'ho sentito.\n\n«Sarà di Pell» dice Jorn Vesk, e ridono di nuovo.",
      "scelte": ["Chiedi a Wim com'è fatto, questo vestito", "Torni da Grette"]
    },
    "198": {
      "text": "La pelle viene via facile. È morbida, senza un difetto, il lavoro più pulito che hai fatto da quando fai questo mestiere. Saranno dodici rami.\n\nI rospi non se ne vanno. Stanno seduti intorno al posto dov'era lui, e il posto si sta raffreddando.",
      "scelte": ["Guardi cos'ha nello stomaco", "Ti rimetti in strada"]
    },
    "199": {
      "text": "[anello2] In tasca hai un bottone d'osso e un anello che non è tuo.\n\n[!anello2] In tasca hai un bottone d'osso, e il posto dove c'era un anello.\n\nIn testa hai tre storie su come ti è arrivato al dito quell'altro, e in nessuna delle tre chi te lo infila ha una faccia.\n\nHask di giorno è brutta uguale (anzi), ma almeno ci si vede. Qualcuno, là in mezzo, quel ferro l'ha già avuto per le mani.\n\nTi chiudi la porta alle spalle e ti avvii. È la prima volta che ci vai senza che ti abbiano chiamato."
    },
    "200": {
      "text": "Ci va. Si siede nella cenere bagnata, con le mani in grembo, e ti guarda per sapere se va bene così.\n\nIl resto lo fanno gli altri. A te tocca solo tenere chiuso il pugno.\n\nBrucia alta e verde, fino a giorno. Hask un fuoco così non l'aveva mai avuto. Lei ha cantato fin quasi in fondo, e all'ultima strofa la seguivano in parecchi, senza accorgersene.\n\nQuando apri la mano il chiodo è nero. È così leggero che lo porta via il vento.",
      "scelte": ["Vai a casa"]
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
    "204": {
      "text": "Manca un salto. Sulla pietra più comoda di tutte c'è un airone.\n\nÈ un pezzo che lo guardi, e non ha ancora mosso una piuma.",
      "scelte": ["Quella con l'airone", "Quella in mezzo, storta, sporca di bianco", "Quella a destra, che luccica", "Annusi l'aria: quell'airone di penna bagnata non sa"]
    },
    "205": {
      "text": "Il primo arriva senza abbaiare. Gli annegati non abbaiano: aprono la bocca, e viene fuori acqua. Bram tiene lontano il secondo con la forcella e intanto gli parla, gli dice buono, buono."
    },
    "206": {
      "text": "Aspetti tu e aspetta la nebbia. Poi vedi una canna che non pende dalla parte delle altre. Dietro alla canna, largo tre volte tanto, c'è un ragazzo con un taccuino che trattiene il respiro per non farsi vedere.\n\nAvrà diciannove anni. Gli stivali li tiene insieme con lo spago. Dal destro esce un dito, e il dito è blu.",
      "scelte": ["Gli lasci due pezze di cuoio su una pietra, e te ne vai", "«Torna a casa!»", "Fai finta di guardare il tempo"]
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
    "209": {
      "text": "«La notte della fiera, alla locanda. Uno per fuoco. Cinque.»\n\nMettono in un cappello i nomi delle case e ne tirano fuori uno. Poi escono tutti, e resta dentro solo chi abita lì. E quello dice chi.\n\n«Ci vuole meno di quanto credi» dice Ulla. «C'è chi lo dice subito, perché ci pensa dall'anno prima. Uno una volta ha detto il suo. Ebbe. Aveva una bambina di tre anni, e ha detto: io.»\n\nGuarda le ciotoline.\n\n«La mattina dopo fanno colazione insieme e non si ricordano perché sono lì. Grette porta il conto.»",
      "scelte": ["Non dici niente"]
    },
    "210": {
      "text": "Glielo mostri sul palmo. Il vecchio dice che è ferraccio, e che di ferraccio così ne trovi quanto ne vuoi in qualunque fosso; Sverre, che stava guardando i secchi, smette di guardare i secchi.\n\n«Venti rami» dice.\n\nPer del ferraccio. Suo fratello gli tira una gomitata e Sverre si corregge: diciotto.",
      "scelte": ["Glielo vendi, ma a venti", "Chiudi la mano", "Chiedi a Sverre chi glielo paga, a loro"]
    },
    "211": {
      "text": "Lo prende con le pinze, lo guarda contro il fuoco e lo lascia cadere sull'incudine. L'anello suona. A te sembra un suono come un altro; Dorran lo ascolta fino in fondo, con la testa piegata dalla parte buona.\n\n«Chiodo» dice. «Quando ne fai uno ti avanza un pezzetto. Il pezzetto si ributta nel fuoco, sempre, che a tenerlo porta male. Però c'è un posto dove li tengono. Prendono l'avanzo di un chiodo e l'avanzo di un altro, e ci fanno due anelli. Così.»\n\n«Due chiodi sono due persone.»\n\n«Eh» dice Dorran. «Cosa se ne facciano, non lo so. È una cosa di Nerrin. E chi ha fatto questo aveva l'incudine crepata: senti? Dà due note.»\n\nTu racconti a tutti che sei di Nerrin. Lo racconti anche adesso.\n\n«Allora lo sai meglio di me» dice Dorran, e aspetta.",
      "scelte": ["Dici che è passato tanto tempo"]
    },
    "212": {
      "text": "Non dice niente. Si fa avanti in mezzo alla gente, e la gente si sposta, perché ha in mano un ferro e la faccia di chi ha finito la pazienza.\n\nIl tuo peso fa il resto: vieni giù come un quarto di bue, e sei il primo a saperlo.\n\n«Basta così» dice poi, a tutti. «Per oggi basta.» Nessuno ribatte. Si guardano le scarpe. Però quello che ha fatto per te l'ha fatto una volta, e dopo non ti guarda più in faccia. È come se avesse pagato un conto.",
      "scelte": ["Ti tiri su"]
    },
    "213": {
      "text": "Fa di più lui. Allunga una zampa, e con un dito ti indica la scarpata, e poi l'acqua.\n\nUn debito è un debito. Il giro lo fai a mollo, fino alla cintura, e i rospi ti accompagnano lungo il bordo. Quando risali, dall'altra parte, ti batte la zampa sulla schiena. Credo che volesse consolarti. Finisci in ginocchio.",
      "scelte": ["Vai, finché c'è luce"]
    },
    "214": {
      "text": "Pell si sveglia con la faccia sul tavolo. Ha sognato che lo chiamavano per cena, racconta, e che c'era uno che non lo lasciava andare. Intanto ti guarda storto.\n\nWim ha messo via le lenzuola pulite. Per farci stare anche quelle ha dovuto aprire il magazzino, e c'è rimasto dentro un po'; poi è uscito e ha messo su l'acqua. Per quattro.\n\nSiete a metà del pane quando si sente gridare dall'Argine.",
      "scelte": ["Posi il pane"]
    },
    "215": {
      "text": "Ci sono sette rami vecchi, di quelli col bordo grosso, e un foglietto. È una lista: farina, corda, un nastro per la piccola, chiedere a Tove che colore.\n\nI rami li prendi. Il foglietto lo rimetti dentro e richiudi il lucchetto, che non serviva.",
      "scelte": ["Lo svegli, con le buone", "Scendi da dove sei salito"]
    },
    "216": {
      "text": "Dorran sta chiudendo. Ti vede guardare il muro, stacca le tenaglie che non sono di nessuno e te le mette in mano.\n\n[#246] Le dita vanno a posto da sole, come l'altra volta. Una qui, una là, il pollice sotto.\n\n[!#246] Sono lunghe, sottili, con la bocca foderata di cuoio. Le dita vanno a posto da sole: una qui, una là, il pollice sotto. Erano davanti alla sua porta una mattina di dodici anni fa.\n\n«Dodici anni che aspetto che torni il padrone» dice. Ti guarda la mano, e la guarda parecchio. «Portatele via, va'. Che mi sono stancato.»\n\n[appeso] Poi spegne. Di Odo non ti dice niente. Lo aveva tirato giù lui, dopo, con una mano sola.",
      "scelte": ["Le infili nella cintura"]
    },
    "217": {
      "text": "La scarpata è ripida e l'erba è ghiacciata. Fra la sua pancia e l'acqua ci sarà mezzo braccio, e quel mezzo braccio è pieno di rospi."
    },
    "218": {
      "text": "Non si alza, perché non può. Non ne ha neanche bisogno: si alza la stanza."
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
    "223": {
      "text": "Chi ha le gambe è in fondo alla via del mulino, intorno all'unico fuoco, con una cosa lunga in mano. I bambini li hanno messi nel mezzo.\n\n[grettesa&!sepolta] Il secchio del grasso Grette non l'ha portato. Bruciano le sedie della locanda, e viene un fuoco basso, giallo, da gente normale.\n\n[!wimsa] Davanti a tutti, con la forcella, c'è Wim. Non sa perché proprio lui.\n\n[wimsa&!wimmorto] Wim sta accanto a te e tiene il pugno in tasca. Nell'altra tasca ha qualcosa di ingombrante. Gli chiedi cos'è e ti dice: «Niente».\n\n[wimmorto] La ruota del mulino gira di nuovo, e cigola.\n\nTu mangi in piedi. A un certo punto la ruota si ferma un'altra volta, e comincia la canzone.",
      "scelte": ["Ascolti"]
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
    "227": {
      "text": "Il lenzuolo si ferma.\n\n«No» dice lei. «Così no.» E gira dalla sua.\n\nLa tela ti si arrotola intorno ai polsi, prima uno e poi l'altro, e senti le ossa che cominciano a cambiare posto. Se apri le mani sei ancora in tempo. Se tieni duro, be': sei grosso, e hai retto buoi.",
      "scelte": ["Apri le mani", "La fermi a forza di braccia, e poi torni indietro piano insieme a lei", "Tieni duro"]
    },
    "228": {
      "text": "Dieci braccia. Con la corda intorno alla vita puoi permetterti di sbagliare, e infatti sbagli quattro volte. Ogni volta torni su dal capo asciutto, dici una parola diversa e riparti.\n\nArrivi dall'altra parte senza corda (è rimasta sotto, se la tiene qualcuno) e con il giaccone che pesa il doppio. Intero, però.",
      "scelte": ["Vai verso i pali"]
    },
    "229": {
      "text": "Il nome gli arriva da molto lontano. Glielo vedi risalire la faccia, ruga per ruga.\n\n«Parla troppo svelta» dice. «Viene, si siede, racconta. Io le rispondo, e quando ho finito di rispondere è già andata via.» Si guarda le sciarpe. «Dille che la grigia pizzica.»\n\nPoi si sposta. Le radici tirano, lui tira di più, e fra la sua spalla e la cassa si apre lo spazio per un uomo magro. Tu ti fai bastare quello.",
      "scelte": ["Ti infili"]
    },
    "230": {
      "text": "Lo dici. Due parole e un nome, e ti escono bene, perché la voce da contrattazione ce l'hai sempre pronta.\n\nOdo ti guarda. Non è arrabbiato. Sta cercando di ricordarsi se è vero.\n\n«Può darsi» dice alla fine, che è un uomo onesto.\n\nLo sgabello lo tira via Jorn. Io in quel momento guardavo le galline.",
      "scelte": ["Resti finché se ne vanno"]
    },
    "231": {
      "text": "Dietro il tronco non arriva la luce di nessuno dei due fuochi. Dalle assi sale un'aria tiepida, e sa di ferro.\n\nIl catenaccio è grosso come un pugno, e a Hask è la cosa tenuta meglio.",
      "scelte": ["Apri con la chiave di Ulla", "Due ferretti e mezz'ora", "Lo prendi con le tenaglie e giri", "Lo spacchi col gancio, più zitto che puoi"]
    },
    "232": {
      "text": "Il collo ce l'hai grosso. Se resta duro, la corda stringe i muscoli e non il fiato. Quanto può durare non lo so. Tu intanto tieni.",
      "tieni": ["«Guardate altrove, voi.»", "«Quanto ci vuole?»", "«Il vecchio Harke diceva cento.»", "«Ma è verde, quella fiamma?»", "«Chi c'è, là, sul tetto?»"]
    },
    "233": {
      "text": "Di là si chiude. Le tenaglie scappano, tu ci lasci un pezzo di nocca e tutti i chiodi, sopra la tua testa, fanno tic insieme.\n\nPoi le dita girano dall'altra parte per conto loro, senza chiederti niente, e il ferro viene fuori dal ferro.",
      "scelte": ["Scendi"]
    },
    "234": {
      "text": "Lo dici. Ti esce di bocca, e quando provi a ridirlo trovi il posto ancora caldo, e basta.\n\nIl legno si chiude intorno al chiodo con il rumore di una cassapanca. Quelli sopra smettono di ticchettare tutti insieme, ed è un silenzio che a Hask non si sentiva da quest'autunno.",
      "scelte": ["Ti giri"]
    },
    "235": {
      "text": "Non ha fatto domande. Te lo porge, lo tende, e aspetta che cominci tu.\n\n[sinistra] La volta scorsa girava verso sinistra.\n\n[!sinistra] Di lenzuola ne ha già appese sei, lungo la piazza, alle corde del bucato. Le pieghe vanno tutte verso sinistra.",
      "scelte": ["Giri verso sinistra", "Giri verso destra"]
    },
    "236": {
      "text": "[chiodo] Dorran guarda il chiodo e non lo tocca. Prima si pulisce le dita nel grembiule, una per una.\n\n[!chiodo] Gli dici che ti serve un martello, e per che chiodo.\n\n«L'ho battuto io» dice. «Quattro colpi, e uno per chiudere. Di chi è?»\n\n«Di Linne.»\n\n«Linne» ripete, e aspetta che il nome gli dica qualcosa. Non gli dice niente. Si vede che gli dispiace.\n\nTi dà il martello delle nascite, che è piccolo e ha il manico lucido. Già che ci sei ti ripassa il gancio sulla mola. «Non picchiare forte» dice. «Il legno la strada la sa.»\n\n[dorran] Sei già in mezzo alla piazza quando si affaccia. «Stasera vengo anch'io» grida. «Una mano ce l'ho.»",
      "scelte": ["Torni in piazza"]
    },
    "237": {
      "text": "[sverre] Sverre Brack ti ha fatto sapere che dal passo parte una carovana, la porta suo fratello, e che per te un posto c'è.\n\n[!sverre] Dal passo, fra due giorni, parte una carovana per Nerrin. Te l'ha detto Grette, che sa gli orari di tutti.\n\n[anellotornato] La scodella sulla porta non è vuota. C'è un anello di ferro, quello che si erano portati via i Brack, con sopra dei segni di denti. (Come è tornato indietro te lo racconto un'altra volta.)\n\n[cedutavoce] L'anello dei Brack, da quella notte, è un anello e basta. Ti viene da lasciarlo lì. (Portalo lo stesso.)\n\n[torba] Ieri sera hanno acceso il primo fuoco con la torba. Fa un fumo schifoso. I bambini ci hanno tossito intorno fino a tardi, contenti.\n\n[grassovenduto] I cinque secchi li hanno ritirati ieri. Signe Harke li ha contati due volte, e non ti ha ringraziato.\n\n[grette&processo] Grette ti dà da portare via una forma di formaggio. È quella con le tacche.\n\n[cassa-tua] Lo zaino non pesa quasi niente, e a ogni passo fa un rumore di stoviglie.\n\nChiudi casa. La legna la lasci lì, in ordine.\n\nNevica. Sulla strada del passo restano le tue orme; un centinaio di passi più indietro quelle di un paio di stivali; e parecchio più indietro delle altre, grandi, con quattro dita, che stanno attente a non cancellare le prime due.\n\nVai pure avanti. Ti sto dietro.",
      "scelte": ["L'ultima pagina"]
    },
    "238": {
      "text": "Il coniglio lo cucini come sai fare tu, cioè troppo. A un certo punto nella pentola ce n'è ancora metà e tu sei pieno.\n\nFuori, dalla parte dove il vento non ti porta l'odore, qualcosa si è seduto. Pesa. Il pavimento del capanno l'ha sentito prima di te.\n\nTi conosco. Stai pensando che domattina, freddo, sarà buono lo stesso.",
      "scelte": ["Ne metti una scodella fuori dalla porta", "Te lo finisci"]
    },
    "239": {
      "text": "Lo tieni chiuso nel pugno, vicino al fuoco, finché si scalda. E a un certo punto c'è qualcuno che parla. Cosa dice non si capisce: viene da un'altra stanza, va avanti da un pezzo, si ferma per darsi ragione da solo e ricomincia. E tu ridi. Nel ricordo, voglio dire.\n\nPoi apri gli occhi e stai ridendo anche lì, davanti al camino, con un anello non tuo in mano e la faccia bagnata.\n\nDa fuori, quella risata non si sentiva da dodici anni.\n\n[testa] Rimetti l'anello in tasca e la voce smette quando lo decidi tu. Ci metti un po' a deciderlo.",
      "scelte": ["Vai a dormire"]
    },
    "240": {
      "text": "Racconti le impronte. Di una che voleva arrivare alle case e di un'altra, grossa, senza un dito, che per dieci volte le si è messa davanti. Lo racconti come lo leggevi nel fango, col gesso sul banco, e alla fine sul banco c'è tutta la lite.\n\n«Quindi la Zitta» dice la donna degli Harke, piano, «quella notte faceva la guardia.»\n\n«Non ho detto questo» dici tu.\n\n(No. L'ha detto lei. Si chiama Signe, ha una bambina di una settimana, e se un giorno ha bisogno di legna io so dove abita.)\n\nGrette fa la tacca dalla tua parte.",
      "scelte": ["«Avete finito?»"]
    },
    "241": {
      "text": "Fin qui ci sei. Adesso di aironi non se ne vede neanche uno.\n\nPerò ci sono stati: dalle pietre si capisce benissimo, se uno non si vergogna di guardare da vicino.",
      "scelte": ["Quella larga a sinistra, bella pulita", "Quella tonda in mezzo, col muschio", "Quella a destra, sporca di bianco"]
    },
    "242": {
      "text": "La legna è già dentro, accanto al camino, e tu stamattina l'avevi lasciata fuori. Te lo fai bastare. (Faceva freddo. Qualcuno ci avrà pensato.)\n\nAccendi e racconti al fuoco la giornata. Racconti bene, quando vuoi; ti salti le parti in cui hai fatto brutta figura, ma quelle si capiscono lo stesso. Della mano sinistra non dici niente. Te la tieni nell'altra, però, tutto il tempo.\n\nPoi, a un certo punto, il cane della locanda ulula. È un cane che abbaia: ululare non sapevo che sapesse.",
      "scelte": ["Vai alla finestra"]
    },
    "243": {
      "text": "[!#322] Pff. Non fa altro rumore. Un lenzuolo bagnato, piegato in quattro, e a Hask diventa buio dappertutto.\n\n[!#322] Poi la neve fa un po' di luce. Lei è in mezzo alla piazza. Arriva ai davanzali del primo piano e ha le maniche tirate su. Guarda le porte, una dopo l'altra, e su ognuna ci pensa.\n\n[#322] Si è rimessa a guardare le porte.\n\n«Qual è la mia?» dice.\n\nDietro di te la gente si è svegliata, e sta riprendendo le forche.",
      "scelte": ["Vai all'albero, col chiodo", "Vai all'albero. Wim la chiama", "Dai il chiodo a Wim", "Prendi l'altro capo del lenzuolo che ha in mano", "Stringi il chiodo, e le dici di stare ferma", "Tiri fuori il gancio"]
    },
    "244": {
      "text": "Qui è più caldo. C'è un altro bivio, e davanti al bivio qualcuno ha lasciato, in fila sopra una radice, trenta ciotoline. Una per sera, si direbbe, e poi da capo.\n\nA sinistra si sente respirare. A destra si sente respirare molto più forte.",
      "scelte": ["A sinistra", "A destra", "Annusi: da una parte c'è lana, dall'altra c'è ferro"]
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
    "248": {
      "text": "Lo dici piano, e lo dici com'è: che cosa c'è nei secchi, chi era prima, chi strilla là dentro la sera.\n\nÈ la cosa più vera che si sia sentita in quella stanza da quando hanno messo il tetto. Non gli serve a niente. Un uomo ride, e poi smette. Una donna si pulisce le mani sul grembiule, le guarda, se le pulisce ancora.\n\n«Vai avanti» dice Grette a Jorn. La tacca non l'ha fatta. Però il coltello l'ha posato, e per un bel pezzo non lo riprende.",
      "scelte": ["«La seconda»"]
    },
    "249": {
      "text": "Fai portare il secchio peggiore, quello che puzzava. Ci bagni un dito, lo passi sulla candela, e il dito ti resta acceso davanti alla faccia con una fiamma alta un palmo, dritta, verde in punta. Conti fino a dieci ad alta voce. Poi la spegni in bocca.\n\n«Questo brucia anche sott'acqua» dici. «Se un fuoco si spegne è perché qualcuno lo spegne.»\n\nGrette fa una tacca sul formaggio, dalla tua parte. Quello del secchio chiede se glielo rifai.",
      "scelte": ["«La seconda»"]
    },
    "250": {
      "text": "All'indietro portano alla legnaia, poi al fosso, poi in mezzo a due fuochi. Qui ti fermi, perché le bestie i fuochi li girano alla larga da sempre, ed è l'unico motivo per cui Hask esiste. Questa ci è passata in mezzo, e poi di nuovo al ritorno, senza allungare il passo. Sul bordo della cenere c'è il segno di dove si è seduta un momento: a scaldarsi, si direbbe.",
      "scelte": ["Torni a casa e metti su l'acqua", "Torni a casa e le cancelli con la scopa"]
    },
    "251": {
      "text": "L'argine vecchio l'hanno fatto i nonni dei nonni, con le carriole. È dritto e alto: da lassù vedi tutto, e tutto vede te. Ogni cento passi c'è un cippo con il nome della famiglia che doveva tenerlo pulito. Sui primi si legge. Più avanti il muschio ha mangiato le lettere, e più avanti ancora si è mangiato il cippo.\n\n[sentieri] Su uno c'è scritto VESK. Sotto, scolpite da tre mani diverse, tre iniziali: una J, una T, una A. Tu di Vesk ne conosci due, e ti sembravano già abbastanza.\n\nDopo un'ora cominciano i rospi.",
      "scelte": ["Cammini guardando dove metti i piedi"]
    },
    "252": {
      "text": "Niente. Aspetta ancora un po', per educazione, e poi richiude gli occhi: prima uno, e l'altro con comodo. Dev'essere una delusione che conosce.",
      "scelte": ["«Permesso», allora", "Provi a passare di lato", "Metti mano al gancio"]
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
    "256": {
      "text": "Il chiodo smette di essere tiepido. Brucia. Tu stringi lo stesso, e pensi una parola sola, e la pensi verso di lei.",
      "dopo": "Si ferma con una mano a mezz'aria e guarda il tuo pugno.\n\nFarebbe qualunque cosa. Lo senti come si sente il peso di un secchio pieno quando lo reggi per il manico. Le dita ti stanno comode. Sembra che questa cosa, loro, la sappiano già.",
      "scelte": ["«Vieni all'albero»", "«Torna in palude»", "«Siediti lì, dove c'era il fuoco»"]
    },
    "257": {
      "text": "In mezzo all'acqua c'è un bosco di pali, di quelli dove una volta legavano le barche. Fra l'uno e l'altro qualcuno ha tirato delle corde, e sulle corde ci sono lenzuola: il bucato di Hask dell'ultimo mese, e altro più vecchio, che a Hask nessuno ha mai cercato.",
      "cerca": [["Uno rimasto attorcigliato", "Non l'ha ancora sciolto. Le pieghe scendono tutte dalla stessa parte: chi l'ha strizzato girava verso sinistra."], ["Uno strappato", "Questo l'hanno strizzato in due, e i due non andavano d'accordo. Da un capo è rimasta l'impronta di due mani, coi pollici girati male."], ["Una camicia da bambino", "È l'unica cosa che non sia un lenzuolo. Sul gomito ha una toppa nuova, con dei punti piccolissimi."]],
      "scelte": ["Cominci a cercarti un posto per la notte"]
    },
    "258": {
      "text": "Il grasso cola giù per la scarpata, e il tizzone gli va dietro. Viene su una riga di fuoco alta fino alla cintura, dall'argine all'acqua. I cani si fermano lì davanti con gli occhi pieni di luce. Aspettano che finisca, per un bel pezzo, e quando hanno capito che non finisce si girano e rientrano in acqua.\n\nTi sei bruciato un sopracciglio. Quello buono.",
      "scelte": ["Controlli che se ne siano andati tutti"]
    },
    "259": {
      "text": "Gli dici della legna, del coniglio, della scodella che si è spostata da sola. Glielo dici per scherzo, e a metà smetti di scherzare.\n\nHolm ascolta. Poi scuote la testa, e vengono giù due manciate di terra.\n\n«Quella no» dice. «Quella non si può prendere. Ci hanno già provato.»\n\nTi guarda con una pena che non capisci. (Io sì. Andiamo avanti.) Poi si sposta, senza chiederti altro, e ti fa posto.",
      "scelte": ["Ti infili"]
    },
    "260": {
      "text": "Stai ancora scegliendo quando ti accorgi che ha già scelto lui. Ha preso quello che c'era davanti, a manciate.\n\n(Te l'avevano detto. Svelto.)",
      "scelte": ["Ti giri"]
    },
    "261": {
      "text": "Da qui partono tre gallerie, e le ha scavate l'albero per conto suo.\n\n[fiasco] Versi un po' d'olio nella scodella di Ulla e accendi. Si vede meglio: le radici tirano tutte, piano, come mani che tengono giù un coperchio.\n\n[!fiasco] La lanterna di Ulla è quasi secca. Fa giusto la luce che serve per capire che le radici si muovono.\n\nIl coperchio dov'è, lo sanno loro. Io seguirei quelle tese.",
      "scelte": ["La galleria di sinistra: le radici pendono molli", "Quella in mezzo: le radici sono tese come corde", "Quella di destra, più larga, che sale"]
    },
    "262": {
      "text": "«Quest'autunno è uscito il mulino» dice Ulla.\n\nWim ha due figli. Ci è rimasto dentro un'ora, e gli altri fuori, al freddo, a pestare i piedi. Grette a un certo punto ha parlato dalla porta. Ha detto quello che pensavano tutti: una ragazza prima o poi se ne va di casa, e un maschio al mulino serve.\n\nQuando è uscito aveva il cappello in mano. Ha detto: Linne.\n\n«L'ha detto perché se no toccava a Pell» dice Ulla. «E vuoi sapere una cosa? Dopo ha chiesto se poteva andare a casa a svegliarla. Per dirle di mettersi le scarpe.»\n\n(Su questo non ho niente da dire. Guarda avanti.)",
      "scelte": ["Non dici niente"]
    },
    "263": {
      "text": "Ci ho provato. Ero sul tetto, e la corda l'avevo anche presa. Ma c'era un sacco di gente sotto, e uno ha alzato gli occhi, e ci ho messo un momento di troppo.\n\nTi hanno lasciato lì fino a notte. A Hask si fa così. Poi, quando hanno chiuso le porte, ti ho tirato giù e ti ho tolto la paglia dal giaccone.\n\nAvevi la faccia viola e l'aria offesa. Grette ha lasciato sulla porta una fetta di formaggio spessa due dita. Non so per chi. L'ho messa vicino a te."
    },
    "264": {
      "text": "[#300] Sverre finisce seduto nella pozzanghera con una mano sul naso. Il vecchio lo tira su per il colletto e gli dà del cretino, che in quella famiglia vale quasi un abbraccio.\n\n[!#300] Il gancio lo appoggi piano, all'altezza dei loro occhi. In paese lo conoscono tutti: ha retto buoi. Al vecchio viene in mente che a casa hanno lasciato il fuoco acceso.\n\n«Te lo verranno a chiedere con meno educazione» dice, quando è già sulla strada. Chi, non lo dice.",
      "scelte": ["Rientri e accendi il fuoco", "Gli vai dietro, senza lanterna"]
    },
    "265": {
      "text": "Basso, sulla soglia, col nodo che usi per i tassi. Poi dormi, e nella notte non scatta niente.\n\nAl mattino il laccio è scattato eccome: c'è appeso un fagiano, per i piedi, già spennato. Il tuo nodo invece l'hanno disfatto e rifatto, e adesso tiene meglio.",
      "scelte": ["Ci pensi su mentre lo arrotoli nella carta"]
    },
    "266": {
      "text": "A sinistra c'è odore di lana, di minestra di rape e di un vecchio che non si lava da tanto e che qualcuno tiene pulito lo stesso.\n\nA destra c'è odore di una bottega da fabbro dove il fuoco non si è mai spento. Ti piace. È un odore che ti piace moltissimo, e questa, da sola, sarebbe una buona ragione per andare a sinistra.",
      "scelte": ["A sinistra", "A destra"]
    },
    "267": {
      "text": "«Un picchio» dice Ulla.\n\n«Un picchio che si porta via il ferro.»\n\n«Qui i picchi sono grossi.» Gratta. Il pezzo di corteccia che ha sotto il cucchiaio è pulito già da un po'. «Vengono una volta all'anno» dice poi, più piano, e si capisce che le è scappato. «D'autunno. Quando la gente dorme.»\n\n[registro] Una volta all'anno, d'autunno. È la stessa riga che hai letto sul registro della locanda, trenta volte.\n\n[veglia&!registro] Anche quelli della Veglia vengono una volta all'anno, d'autunno, e stanno una notte sola.",
      "scelte": ["Non ti dice altro"]
    },
    "268": {
      "text": "[!#170] Arriva camminando nell'acqua, con la cesta appoggiata al fianco, e si inginocchia al suo posto.\n\n[#55] «Ah» dice, quando ti vede. «Quello di no.»\n\n[!#55] Ti ha visto subito. Prima però finisce di insaponare: le cose si fanno una alla volta.\n\nPoi tira su il lenzuolo dalla vasca, ne cerca un capo e te lo porge. «Ci vogliono in due» dice.",
      "scelte": ["Prendi il capo del lenzuolo", "La chiami per nome", "Le fai vedere il vestito azzurro", "Tiri fuori il gancio"]
    },
    "269": {
      "text": "Sta appeso dietro la porta della cucina, dove lo appende chi esce tutte le mattine. Lana grossa, marrone, foderato da una che sapeva cucire. Grette se lo misura addosso: le arriva ai piedi, e le maniche le coprono le dita.\n\n«L'avrò preso usato» dice.\n\n«E tua madre?»\n\n«Mai conosciuta. È morta che nascevo.» Lo dice subito, come si dice il prezzo del formaggio. Intanto passa il pollice sul bordo, dove manca il bottone. «Questo lo perdeva sempre. La sera li contava, e li faceva contare a me, e il sesto dovevo...»\n\nSi ferma. Guarda il cappotto, poi guarda te, e dei due non sa chi l'ha imbrogliata.\n\n[secchi] Nel rimetterlo al gancio, dalla tasca le rotola fuori un orecchino: un cerchietto, piccolo, da lobo. Tu ieri sera hai detto «una zecca», due volte.",
      "scelte": ["Le dai il bottone", "Il bottone glielo vendi: cinque rami", "Te lo tieni"]
    },
    "270": {
      "text": "Da vicino l'albero è tiepido. I chiodi cominciano all'altezza delle ginocchia e salgono; quelli in basso sono così vecchi che la corteccia se li è mezzi mangiati, con calma.\n\nUlla sta seduta su una radice e gratta via il muschio con un cucchiaio. È la custode. È piccola, storta, e così vecchia che i bambini pensano sia nata in quel modo. Porta i guanti di lana anche d'estate.\n\n«Se cerchi lavoro» dice, «il muschio non morde.»",
      "scelte": ["Le chiedi del tuo chiodo", "Le fai vedere l'anello della bestia", "Guardi i chiodi da vicino", "Fai il giro dietro al tronco", "Appoggi l'orecchio alla corteccia"]
    },
    "271": {
      "text": "È seduta nella neve ed è una ragazza. Trema.\n\n[wimchiama&!wimmorto] Wim tira fuori dalla tasca quella cosa ingombrante. Sono le scarpe. Si inginocchia e gliele mette, prima la destra, e fa il fiocco doppio.\n\n[vestita] Tu le dai il vestito azzurro. Se lo infila sopra tutto il resto, e le maniche le arrivano giuste.\n\n[!vestita] Tu le metti addosso il giaccone. Ci sparisce dentro.\n\n[sceltolui] Ti ringrazia. Ti dà del voi, e si vede che cerca di ricordarsi se siete parenti di qualcuno.\n\nIntorno Hask si è fermata. Se la ricordano tutti, nello stesso momento. Poi si ricordano anche la notte della fiera, e il cappello, e nessuno sa più dove guardare.\n\n[!wimsa&!wimmorto] A Wim cade la forcella. Non la raccoglie.\n\n[wimmorto] Lei cerca una faccia in mezzo alle altre. Continua a cercarla.\n\nPoi si guarda le mani. «Quanti?» dice.",
      "scelte": ["Glieli dici, uno per uno", "«Dormivano»"]
    },
    "272": {
      "text": "Grette ha messo i tavoli contro le finestre. Uno l'ha lasciato in mezzo, apparecchiato, perché a pranzo qualcuno viene sempre.\n\n[grette] Ti versa da bere prima che ti siedi. Paghi lo stesso, si intende.\n\n[!grette] «Mangi o guardi?» ti dice, come si dice a uno di passaggio.\n\n[processo] Sul banco c'è ancora il formaggio di ieri. L'ha girato dalla parte sana.",
      "scelte": ["Le racconti dei bottoni", "«Sul traghetto c'è inciso il tuo nome»", "«Stasera non ammazzatela subito»", "Finisci di bere e te ne vai"]
    },
    "273": {
      "text": "L'Argine esce da Hask e va dritto per un'ora, alto sull'acqua da tutte e due le parti, finché l'acqua se lo riprende. Al posto di guardia stanno accatastando legna nuova. Stasera proveranno ad accenderne cinque.\n\n[primo-b] Sul ceppo, accanto alla cenere, qualcuno ha lasciato una mela.\n\n[primo-c] Bram ti saluta con tutte e due le braccia finché non sei piccolo. La cera non se l'è ancora tolta, e secondo me se la tiene fino a primavera.\n\nDove finiscono le tracce dei carri ti fermi a mangiare, seduto su una pietra. C'è nebbia. In mezzo alla nebbia, a un tiro di sasso dietro di te, due stivali fanno cic ciac, e quando smetti di masticare smettono anche loro."
    },
    "274": {
      "text": "Le parli di niente: del tempo, del prezzo del sale, di quel cane della locanda che ti odia. È la voce che usi coi vitelli, e a quanto pare funziona anche con una che ha i denti lunghi un dito. La zampa si apre. Il muso ti va sulla mano sinistra, proprio sull'anello, e da lì non si sposta più.\n\nPoi la parola la ripete, più piano. Acqua, capisci di nuovo tu, e guardi la brocca.",
      "scelte": ["Le dai da bere", "Stringi finché smette"]
    },
    "275": {
      "text": "«Meno male» dice. «La prima notte, in un letto nuovo, si dorme sempre male.»\n\nTu ti guardi le mani. Sono bianche e piene di grinze, e non erano mai state così pulite.",
      "scelte": ["Il cielo comincia a diventare grigio"]
    },
    "276": {
      "text": "«Torna a casa!» gridi.\n\nLa nebbia ci pensa. «Magari» risponde.\n\nPoi si sente correre, un tonfo, e per un bel pezzo uno che ripesca delle pagine e le conta.",
      "scelte": ["Scegli la strada"]
    },
    "277": {
      "text": "Il chiodo si ferma. E l'albero fa pari.\n\nNon parla. È come al mercato, quando uno ha già pesato la roba e ti tiene la mano aperta sotto il naso. Vuole qualcuno che si ricorda di te. Domani quella persona ti guarderà e vedrà un macellaio.\n\nSvelto.",
      "scelte": ["Grette", "Dorran", "Pell", "Bram", "Odo", "Ulla", "Il ragazzo del fienile", "Quella che ride dentro l'altro anello", "Il tuo nome"]
    },
    "278": {
      "text": "«È grasso di bestia» dici. Lo dici piano, e a metà della frase rallenti, perché l'hai sentita anche tu.\n\nA Hask lo sanno tutti che il grasso di quelle bestie lì dura il doppio dell'altro, e che le altre bestie ci girano al largo. Nessuno ha mai chiesto perché. Nemmeno tu, che lo coli, lo filtri e lo vendi a secchi.\n\nLei ti guarda le mani. Poi, siccome è educata, si mette a guardare da un'altra parte.",
      "scelte": ["«E quelli che trovano la mattina?»"]
    },
    "279": {
      "text": "Ti ho trovato seduto sulla panca dei passeggeri, dritto, con le mani sulle ginocchia. Ti aveva legato con una cima perché non cadessi alla prima onda.\n\nLui era al timone. «Manca poco» mi ha detto, quando ho messo piede a bordo.\n\nHo pagato io, per tutti e due. Un ramo a testa."
    },
    "280": {
      "text": "«Rauk» dice il vecchio, e guarda storto suo fratello. «Va bene. Quaranta per l'anello con la riga, è vero. Li paga sull'unghia.»\n\nPoi si accorge della tua mano sinistra. L'avrà vista cento volte, quella mano, ma oggi ci mette più tempo. Si vede che sta facendo un conto, e che il conto gli piace.\n\n«E per chi ce l'ha al dito?» chiedi tu.\n\n«Ottanta» dice, piano. «Vivo, però. C'è scritto vivo.»",
      "scelte": ["Ti metti la mano in tasca"]
    },
    "281": {
      "text": "Da lassù Hask è una riga, e i fuochi sono quattro puntini. Quello dell'Argine non l'hanno riacceso, o non ha voluto.\n\nLa voce stanotte è laggiù. Qui ne arriva un filo, e a così tanta strada è solo una canzone. Poi il puntino del Sale si abbassa e se ne va. Tre.\n\nTu resti a guardare finché non senti più le mani. Da quella distanza non si può fare altro, e si vede che ti dà fastidio.",
      "scelte": ["Ti chiudi dentro a dormire", "Prima tendi un laccio sulla soglia", "Hai sete: bevi dalla pozza nera davanti alla porta"]
    },
    "282": {
      "text": "Vai giù come un sacco di sale.\n\nPoi ti prendono per il collo del giaccone. Uno strattone solo, e sei fuori dall'acqua; un altro, e sei sulla riva a pancia sotto, sbattuto abbastanza forte da farti uscire tutto, cena compresa.\n\nQualcuno, diciamo. Andiamo avanti.\n\nQuando tiri su la testa ci sono le canne piegate, e nel fango l'impronta di una mano grande. La voce non ha smesso. «Ci vogliono in due» ripete, con pazienza.",
      "scelte": ["Torni dentro", "Ti riempi le orecchie di fango e vai dove battono i panni", "Torni verso le case, al mulino"]
    },
    "283": {
      "text": "[martello] Hai il martello delle nascite. Pesa poco.\n\n[!martello] Un martello non ce l'hai. Giri il gancio e picchi col dorso.\n\n[wimchiama&!#23] Wim dice il nome, e tu batti.\n\n[!wimchiama&!#23] Un colpo, un nome. Il nome lo dici tu.\n\n[#23] Da capo. La resina adesso cola meno.",
      "dopo": "Al quarto il chiodo è dentro fino alla testa, e tutti gli altri, sopra, cominciano a ticchettare. Vento non ce n'è.\n\nLei è in ginocchio e si tiene la spalla.\n\nPoi il chiodo comincia a tornare fuori.",
      "scelte": ["Ci metti sopra le mani, e spingi"]
    },
    "284": {
      "text": "Metti il piede su un rospo, e il rospo aveva altri programmi. Vai giù di schiena fino all'acqua, e in fondo alla scarpata ti aspettano le pietre dei nonni dei nonni, che erano gente precisa e le ha messe con la punta in su.\n\nRisali dall'altra parte. Dall'argine ti guardano in mille.",
      "scelte": ["Vai, finché c'è luce"]
    },
    "285": {
      "text": "Pell lo prende, ci guarda attraverso e prova a morderlo. «Ferro da chiodo» dice, serio. L'ha imparato da Dorran, il fabbro, che lo lascia stare a guardare purché non tocchi. «Però Dorran dice che col ferro da chiodo si fanno i chiodi e basta; se lo usi per altro porta male.»\n\nPoi gli cade l'occhio sulla tua mano sinistra, e da lì lo sposta sul cielo, che di solito è un posto tranquillo.",
      "scelte": ["Riprendi l'anello e prendi il giaccone"]
    },
    "286": {
      "text": "«Ci andava mia madre, al lavatoio, quando c'era la strada. Adesso ci va solo lei.»\n\nPoi abbassa la voce, e per lui è uno sforzo. «A me il lenzuolo l'ha offerto due volte. Ho fatto finta di essere sordo. Cioè, sono sordo, ma ho fatto finta di esserlo di più.»\n\nTi indica una fila di pali che si perde nella nebbia. Ci si arriva verso sera.",
      "scelte": ["«Mi ci porti?»", "Lo ringrazi"]
    },
    "287": {
      "text": "[!#206] Fin qui ci si viene a pescare. Più avanti ci si veniva, una volta. La strada va sotto l'acqua senza avvisare e torna su molto dopo, dove non serve più a nessuno.\n\n[#206] Le due strade sono sempre quelle, e nel frattempo non è migliorata né l'una né l'altra.\n\nA sinistra c'è l'argine vecchio, che fa il giro largo e sta all'asciutto. A destra c'è l'acqua nera, che è più corta e si passa sulle pietre, se le pietre sono ancora quelle.\n\n[!#206] Dietro di te i due stivali si sono fermati. Uno ha appena fatto una bolla.",
      "scelte": ["Prendi l'argine vecchio", "Vai per l'acqua nera", "Cerchi la strada dei cavatori di torba", "Ti volti e aspetti quello degli stivali"]
    },
    "288": {
      "text": "È una goccia, ma a testa in giù, e le tacche stanno sopra.\n\nÈ nero. Lo prendi lo stesso, e in bocca ti viene il sapore delle prugne, e c'è uno che fischia per strada, di mattina presto, tutto stonato. Poi finisce. Finisce nel modo in cui finiva quello che fischiava, e quello l'hai sentito anche tu, perché l'hai fatto tu. Due inverni fa. Era grande, con le corna.",
      "scelte": ["Lo rimetti a posto"]
    },
    "289": {
      "text": "Wim gioca a carte da solo, e bara. I tre piatti sono lì, già lavati, per domattina. La canzone la sentite tutti e due: prima oltre gli orti; poi sul ponte; poi proprio sotto la finestra. Lui la fischietta dietro senza pensarci, una nota in ritardo.\n\n«Dove l'hai imparata?» chiedi.\n\n«Cosa?» dice Wim.\n\nPoi bussano.",
      "scelte": ["Vai alla porta con lui"]
    },
    "290": {
      "text": "Beve alla salute di Linne, chiunque sia. Ti offre un sorso, e tu ci senti dentro il fondo di tre barili diversi.\n\nPoi guarda la scritta. «Domani lo raschio» dice. «Che poi la gente legge.»",
      "scelte": ["Gli ridai la bottiglia"]
    },
    "291": {
      "text": "La goccia c'è, dritta. Di tacche sotto ce n'è una sola.\n\nÈ nero e minuscolo, un chiodo da bambini. Appena lo tocchi hai sei anni, ti dondola un dente davanti, e se lo spingi con la lingua fa un male bellissimo.\n\nNella tua bottega, sopra il banco, c'è un barattolo. I denti piccoli li vendi a parte, perché li comprano i giocatori di dadi.",
      "scelte": ["Lo rimetti a posto"]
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
    "295": {
      "text": "Dopo venti passi la galleria si stringe. Dopo trenta ti ci trovi dentro fino alle spalle, e una radice che prima era dietro adesso ti sta davanti. Non vuole farti male, credo. Ti sta provando, come si prova una scarpa.\n\nTorni indietro a forza di gomiti, e ci lasci un po' di pelle.",
      "scelte": ["La galleria di mezzo", "Segui il segno lasciato dalla coperta di Ulla sulla terra"]
    },
    "296": {
      "text": "Ulla si guarda intorno. C'è solo una gallina.\n\n«Era autunno. Erano in tre, coi mantelli. Due li ho serviti da bere. Il terzo non beveva. È venuto qui da solo, ha messo la mano sulla corteccia, piatta, e ce l'ha tenuta. Sembrava che le chiedesse il permesso.»\n\n«Ed ero io?»\n\n«Aveva la barba fatta» dice Ulla. «E un anello, qui.»\n\nRicomincia a grattare. Ci sono radici più chiacchierone di Ulla quando gratta in quel modo.",
      "scelte": ["Torni in piazza"]
    },
    "297": {
      "text": "Odo sobrio parla piano e mette le parole in fila come i vasetti.\n\nEra la notte dopo la fiera. Tre mantelli, una scala. Chi saliva aveva una tenaglia. Chi teneva la scala era piccola, e aveva i guanti. Il macellaio non c'era: il macellaio era a casa sua, con la finestra accesa, e parlava da solo.\n\n«E poi?» dice Grette.\n\n«Poi ho scritto sulla barca, se no me lo dimenticavo.» Si guarda le mani, che tremano un po'. «Infatti.»\n\nNella stanza c'è una sola persona che porta i guanti anche al chiuso. Nessuno ha il coraggio di girarsi, e questo è un modo come un altro per indicarla.\n\nGrette fa la tacca dalla tua parte.",
      "scelte": ["«Avete finito?»"]
    },
    "298": {
      "text": "Glielo dici. Con parole corte, da macellaio, perché non ne hai altre.\n\nLei non smette di lavare. Strofina lo stesso punto finché la tela si buca, e poi continua intorno al buco. Dopo un po' tira fuori le mani e se le guarda davanti e dietro.\n\n«Dormivano» dice.\n\nTu non dici niente, e il lavatoio per un pezzo è solo acqua che gocciola.",
      "scelte": ["Il cielo comincia a diventare grigio"]
    },
    "299": {
      "text": "Dietro la stalla, lungo il muro, oltre il letamaio. Nessuno si volta.\n\n[sobrio] In piazza Odo ha ricominciato a parlare della scala. Da sobrio è un testimone terribile: dice tutto, in ordine, e con le misure. A metà pomeriggio litigano ancora sulla scala, e siccome nessuno ha pranzato lo rimettono giù e rimandano a domani.\n\n[!sobrio] Sei già dietro la fucina quando senti lo sgabello. Fa un rumore piccolo, da sgabello. Poi la gente torna a casa, e cammina tutta come se avesse fretta.",
      "scelte": ["Aspetti la sera"]
    },
    "300": {
      "text": "Si fa avanti Sverre, perché il vecchio certe cose le lascia fare agli altri. Ha vent'anni meno di te e il doppio dei gomiti. Chiude il pugno col pollice dentro, e questo ti dice quasi tutto su chi gli ha insegnato a menare le mani.\n\nVi mettete d'accordo senza parlarne: niente ferri, e chi va a terra ha torto."
    },
    "301": {
      "text": "La fucina la trovi a orecchio. Dorran batte due colpi sul ferro e uno sull'incudine, sempre, e quando ne batte due sull'incudine vuol dire che sta pensando. È largo come la sua porta, ha la barba bruciata da una parte sola, e da quella parte non sente: ci lavora di profilo da trent'anni.\n\n«Cos'hai rotto?» dice.\n\nÈ il suo modo di dire buongiorno.",
      "scelte": ["Gli fai vedere l'anello della bestia", "Gli fai vedere la mano, e l'anello che non viene via", "Ti metti al mantice, che è solo", "Gli chiedi dei segni sui chiodi", "Gli dai il gancio da affilare", "Guardi gli attrezzi appesi al muro"]
    },
    "302": {
      "text": "È così freddo che brucia. Lei tiene l'altro capo, lo tende, e aspetta che cominci tu.\n\n[destra] Ti vengono in mente due polsi viola, sopra un lenzuolo rimboccato bene. Quelli tiravano verso destra.\n\n[canzone] «Gira il lino dove giro io.» Lo dice la canzone, e per una volta una canzone vuol dire quello che dice.\n\n[conciata] Una pelle bagnata la strizzi nel verso in cui ha già preso la piega, altrimenti si strappa. E questa tela una piega ce l'ha.\n\nIntorno ci sono cinquanta lenzuola già strizzate, e stanno lì a farti vedere come si fa.",
      "scelte": ["Giri verso sinistra", "Giri verso destra"]
    },
    "303": {
      "text": "[!visita*>=1] In una giornata d'inverno c'è tempo per tre posti, a starci come si deve. Per cinque no: qui un discorso, prima di cominciare, gira intorno al tempo, alle galline e a chi ha la tosse.\n\n[!visita*>=1] La locanda fuma. Alla fucina Dorran sta già battendo. Il mulino si sente da qui, e Ulla è ai piedi dell'albero con il suo cucchiaio. I Brack hanno le tende oltre l'ultima casa, sulla strada del Passo, e a quanto pare stanno legando i fagotti.\n\n[visita*>=1&!visita*>=2] Mezzogiorno è passato da poco. Prima che faccia buio hai tempo per altri due posti: d'inverno, qui, il pomeriggio è una specie di scusa.\n\n[visita*>=2&!visita*>=3] Il sole è già sopra i tetti del Passo e non ha intenzione di fermarsi. Ancora un posto, e poi accendono i fuochi.\n\n[visita*>=3] La luce se ne va tutta insieme, come l'acqua da un secchio. Dalle strade arrivano quelli di turno, con la legna in braccio e il collo tirato dentro il bavero. Per oggi hai chiesto abbastanza; qualcuno, a vedere come ti guarda, direbbe di più.",
      "scelte": ["Alla locanda, da Grette", "Alla fucina, da Dorran", "Al mulino, da Wim", "Sotto l'albero, da Ulla", "Al campo dei Brack", "Resti a vedere che accendano i fuochi"]
    },
    "304": {
      "text": "«Il grasso» dice Jorn. «Tre sere, tre fuochi. Il grasso è tuo. Te lo paghiamo a secchi, da dodici anni, e proprio adesso si spegne?»\n\nQualcuno dietro dice che il suo secchio puzzava. Grette alza gli occhi dal banco e quello, se ci pensa bene, il suo secchio era a posto.\n\nTocca a te.",
      "scelte": ["«Li spegne qualcuno, con un lenzuolo bagnato»", "«Li spegne qualcuno. L'ho visto fare»", "«Avete presente il bucato del mulino?»", "Ti fai portare un secchio e una candela", "«Nei fuochi c'è la vostra gente»", "«Il grasso è buono»"]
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
    "309": {
      "text": "In coperta, seduto al suo posto, ce n'è uno che dorme. È alto quanto l'albero, gonfio d'acqua, con la barba di alghe e le spalle che sembrano fasciame. Sulle ginocchia ha un remo. Dev'essere tanto che non lo posa, perché ci sono cresciute sopra le cozze.",
      "scelte": ["Guardi in giro, già che ci sei", "Lo svegli", "Lo colpisci mentre dorme"]
    },
    "310": {
      "text": "«Il tuo non l'ho fatto io. Tu sei arrivato già fatto.»\n\nI forestieri il chiodo se lo portano dietro, oppure se ne fanno fare uno quando si fermano. I conti li tiene Ulla, lui fa il ferro e basta. Poi ci pensa: due colpi sull'incudine.\n\n«A dire la verità» dice, «non è mai venuto nessuno a chiedermi di fartelo.»",
      "scelte": ["Dici che chiederai a Ulla"]
    },
    "311": {
      "text": "Chiudi gli occhi, tanto quella luce serve più a lei. E la senti: l'acqua che le cola dalla pancia; le unghie che cercano il legno; un colpetto di ferro, là dentro, contro qualcosa di molle, ogni volta che respira. Senti anche che sta per buttarsi a sinistra.\n\nÈ una cosa che sai fare da dodici anni e non l'hai mai detta a nessuno, nemmeno al fuoco. (Io l'ho capito da come giri la testa.) In bocca ti viene un sapore di chiodo, e stavolta ci resta."
    },
    "312": {
      "text": "Te l'hanno detto tutti, di non bere l'acqua nera. A Hask lo dicono ai bambini prima ancora di insegnargli a non mettere le dita nel fuoco.\n\nÈ dolce. Sa di ferro.\n\nPoi sei in un posto caldo. C'è un martello, e l'incudine risponde con due note, una un po' più bassa dell'altra. Qualcuno ride e ha la tua voce, però più giovane. Dall'altra parte del vapore uno sta parlando, e parla, e tu non riesci a capire una parola perché stai ridendo tu.\n\nQuando riapri gli occhi sei in ginocchio nella pozza, con la faccia bagnata. Sarà l'acqua.",
      "scelte": ["Rientri"]
    },
    "313": {
      "text": "Ti resta in mano la cintura.\n\nL'ha lavato benissimo. Lo mette a sedere sul bordo, gli raddrizza il colletto, gli abbottona la camicia, che lui da solo abbottonava sempre storta. Poi si guarda intorno per farlo vedere a qualcuno, e ci sei tu.\n\nTorna sotto. È giorno, e ha sonno.\n\nIl chiodo Wim lo tiene nel pugno. Gli apri un dito alla volta.\n\n[!primo-a] Pell, sul muretto, ha smesso di canticchiare. Scende, si mette di fianco a suo padre e gli prende l'altra mano.",
      "scelte": ["Te ne vai"]
    },
    "314": {
      "text": "Mandi Wim a cercare una leva, e gli dici di cercarla bene.\n\nL'acqua ti arriva alla cintura. Lei dorme con la guancia contro la ruota, e nel sonno muove le mani, a piccoli giri, come quando strizza.\n\nÈ un lavoro che fai da dodici anni. C'è un punto fra due costole, e lì non sentono niente. Ai clienti lo dici sempre.\n\nGli occhi li ha aperti dopo. Ti ha guardato, e ti ha tolto una foglia dalla barba.\n\n(Ero sull'altra riva. Potevo fare rumore, e ci penso.)\n\nNella tua tasca c'è un chiodo nero. Lo butti nell'acqua e va giù come una piuma.",
      "scelte": ["Il coltello piccolo. Venti rami sono venti rami", "La copri con il suo lenzuolo"]
    },
    "315": {
      "text": "Raccoglie le sue cose. Poi si strappa una striscia dall'orlo del grembiule, quella col ricamo, e te la annoda al polso. Con quelle dita potrebbe staccartelo, il polso. Ci sta attentissima. È una goccia rossa, con due tacche sotto.\n\n«Gliela fai vedere a papà» dice. «Se no non ci crede.»\n\n[!verita] «Domani c'è il fuoco del Passo, e dopo quello del Mulino. Poi sono a casa.» Lo dice come si dice che mancano due rampe di scale.\n\n[verita] Guarda dalla parte di Hask, dove restano due luci. «Io però ci devo andare lo stesso» dice. «Mi tira.»",
      "scelte": ["Ti siedi un momento, solo un momento"]
    },
    "316": {
      "text": "Ti ha messo a dormire in mezzo alla piazza, perché il letto non l'ha trovato. Ti ha lavato la faccia e il collo, e anche le unghie, che non era facile.\n\nPoi è andata di porta in porta. La sua l'ha trovata che era quasi giorno, ha bussato, e Wim le ha detto che erano al completo. Allora ha bussato alla porta accanto.\n\nA Hask quest'inverno non c'è più un fuoco, ma i letti sono fatti benissimo, tutti.\n\nIo ti ho portato via la notte dopo. Ti avevo avvisato di guardarle le mani. Quella paglia nel collo te l'ho tolta, finalmente, e non hai detto niente."
    },
    "317": {
      "text": "Jorn ti rovescia lo zaino sul banco. Cadono le solite cose di uno che dorme fuori, e la gente guarda soprattutto il lardo.\n\n[azzurro] Poi viene giù un vestito da ragazza, azzurro.\n\nPoi Jorn ti gira il polso. «E questa?» C'è una striscia di tela, con una goccia rossa e due tacche. «Roba di donna. Roba di una morta, dico io. Chi è che hai messo in palude, macellaio?»",
      "scelte": ["«Wim. Apri il magazzino»", "«Dorran. Vai a prendere il libro»", "«È di Linne»", "«L'ho trovata»"]
    },
    "318": {
      "text": "Fuori fa un freddo che si sente nei denti. I cinque fuochi sono accesi, uno per strada, e di solito ti basta vederli per tornare a letto. (Contali, finché ci sono.) Il cane della locanda, che abbaia anche alla luna, stanotte sta zitto.\n\nL'odore viene dalla legnaia: ferro, pelo bagnato, sangue, e una cosa che conosci e a cui non trovi il nome. Saranno venti passi.",
      "scelte": ["Alzi la lampada e vai dritto", "Rientri e metti il paletto", "Fai il giro largo, da dietro"]
    },
    "319": {
      "text": "Il lenzuolo le cade nella vasca. Non si gira. Resta con le mani in acqua, e quella schiena larga non si muove più.\n\n«Un'altra volta» dice.",
      "dopo": "Alla terza si siede nell'acqua, così com'è, con le gambe distese davanti. Per asciugarsi la faccia deve spostare tutti quei capelli, e sotto c'è una ragazza di diciassette anni con un gran bisogno di dormire.\n\n«È da quest'autunno» dice, «che non mi chiama nessuno. Papà mi dà del lei.»",
      "scelte": ["«Ti do una mano»", "Le fai vedere il vestito azzurro"]
    },
    "320": {
      "text": "Il mulino sta in fondo alla strada che porta il suo nome, con l'acqua da una parte e il fienile dall'altra. La ruota gira e la macina tace. Sul filo ci sono quattro lenzuola, stese coi bordi che combaciano: in tutta Hask non c'è un bucato steso così, e qui vivono due maschi.\n\nWim ti apre con la farina nelle sopracciglia. «Il grasso lo prende Pell» dice, perché di solito vieni per quello. Intanto sposta una sedia per farti sedere. Poi ne sposta un'altra.",
      "scelte": ["Ti siedi a tavola", "Chiedi chi stende così bene", "Vai a cercare Pell", "Vai a vedere cos'ha la ruota"]
    },
    "321": {
      "text": "L'acqua comincia prima di quanto credevi, ed è tiepida. In questa stagione dovrebbe esserci già il ghiaccio.\n\nLa voce ha finito la strofa. «Per strizzare ci vogliono in due» dice, e lo dice a te.",
      "scelte": ["Un passo", "Te la scrolli di dosso e segui i colpi sulla pietra", "Ti tappi le orecchie e torni indietro"]
    },
    "322": {
      "text": "La tela ti si chiude sui polsi e continua. Senti qualcosa che cede, dentro, con un rumore da sedano.\n\n«Così no» dice lei. Ti dà uno schiaffo sulle mani, come ai bambini. Solo che i bambini, di solito, non volano fino al muro della fucina.",
      "scelte": ["Ti rialzi"]
    },
    "323": {
      "text": "Dorran ti prende la mano come se fosse un attrezzo, la rigira, la scalda vicino al fuoco. Prova con la pinza piccola; poi con l'olio; poi ti guarda in faccia per vedere se fa male, e siccome fa male smette.\n\n«Si può tagliare» dice. «L'anello, dico.»\n\nLa mano te la riprendi così in fretta che gli porti via la pinza. (Dodici anni che racconti in giro di volertelo togliere. Io tengo il conto.)\n\n«O anche no» dice Dorran, e si riprende la pinza.",
      "scelte": ["Ti metti la mano in tasca"]
    },
    "324": {
      "text": "«A casa» dice Grette. «E il formaggio lo paga Jorn.»\n\nLa gente si alza. Qualcuno ti passa vicino e ti tocca una spalla, svelto, come si tocca un cavallo che poteva scalciare e non l'ha fatto. Odo chiede se c'è da bere.\n\n[sobrio] Grette gli dà del latte. Lui lo guarda a lungo, e lo beve.\n\nA te resta davanti una scodella di zuppa. È sempre la peggiore del Drevast. Però stavolta c'è dentro della carne, e mentre mangi Grette sta in piedi lì accanto e fa finta di pulire il tavolo.",
      "scelte": ["Esci in piazza"]
    },
    "325": {
      "text": "Cominci dall'Argine.\n\n[primo-a] «Pell» dici. Poi per un bel pezzo non si può dire altro.\n\n[primo-b] «Bram.» «Cantava anche lui» dice lei. «Stonato.»\n\n[primo-c] «Till Vesk.»\n\nIl vecchio Harke. Sigge il carraio. Jorn.\n\n[wimmorto] L'ultimo è suo padre, e tu lo dici guardando l'abbeveratoio.\n\nLei li ripete piano, come si ripete la spesa per strada. Poi si mette a lavarsi le mani con la neve. Non smette. Dopo un'ora la porta via Ulla, e le mani gliele deve fasciare.",
      "scelte": ["Vai a casa"]
    },
    "326": {
      "text": "[!sorpresa] «Dove la porto?» ripete, più forte. La risposta non gli è piaciuta, e ti mette addosso tutte e due le mani per farti sedere.\n\n[sorpresa] Il primo colpo lo prende nel sonno. Si alza tutto insieme, con il remo in mano, e cerca chi è che non vuole pagare."
    },
    "327": {
      "text": "Fai di più tu. Lui guarda il dado, guarda te e abbassa la testa; a perdere ci è abituato, e lo fa bene. Poi si sposta.\n\nCi mette un'eternità. I rospi scendono, aspettano, risalgono. Dal posto dov'era seduto sale un caldo di letto appena lasciato, e ci passi in mezzo con un po' di vergogna, perché uno così grosso si è alzato per te.",
      "scelte": ["Vai, finché c'è luce"]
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
    "331": {
      "text": "Da Ulla ci vai con le mani in tasca.\n\n[pellelinne] Nella tasca ci sono i rami, e fanno rumore. Lei guarda la tasca, poi guarda altrove.\n\n«Contiamoli» dici, e lei non chiede che cosa. Si alza. Comincia dal basso, battendo col cucchiaio su ogni testa, e le sue labbra vanno più svelte del cucchiaio.",
      "dopo": "Centoquarantuno chiodi, e centoquarantuno persone che stamattina si sono alzate dal letto. Li ha detti tutti per nome, anche il pentolaio. Il tuo non l'ha detto.\n\n[senzanome] L'altra notte l'albero l'aveva cercato da cima a fondo. Adesso sai perché non l'ha trovato.\n\n«Non l'hanno cavato» dice Ulla. «Tu credi quello. Qui un buco tuo non c'è mai stato.»",
      "scelte": ["«E allora dov'è?»"]
    },
    "332": {
      "text": "Comincia dalle mani. Il gancio ti cade perché non ti ricordi più come si tiene, e poco dopo non ti ricordi nemmeno che cos'è.\n\nTi metti a quattro zampe per stare più comodo. Il tuo nome ce l'hai ancora; lo dici due o tre volte, per sicurezza, e ogni volta ne viene fuori un po' di meno.\n\nTi ho seguito per un bel pezzo. Sei grosso, sei goffo, e il fuoco ti piace ancora, però non ti avvicini. A Hask adesso dicono che ce ne sono due. Anche al secondo hanno dato un nome, e l'hanno scelto male come l'altro."
    },
    "333": {
      "text": "La finestra c'è. Dà sulla palude, è spalancata, e il davanzale è bagnato.\n\nIl difficile è che le finestre dei mulini le fanno strette, e te no. Ti ci incastri una prima volta con le spalle e una seconda con l'orgoglio. Dal fienile, te lo posso assicurare, qualcuno ha riso.",
      "scelte": ["Spingi", "Ti sfili il giaccone e passi di fianco, senza un rumore", "Torni in cucina"]
    },
    "334": {
      "text": "[grette] Grette ti si mette davanti, di traverso, col coltello da formaggio. «Quattro» dice a tutti. «Le conto io.»\n\n[dorran] Dorran viene alla tua sinistra e si tira su la manica del braccio buono.\n\n[bram] Bram arriva di corsa con una forcella più lunga di lui. Si gira dalla parte sbagliata, cioè verso i suoi. Se ne accorge, e ci resta.\n\n[sobrio&!appeso] Odo spiega a chi ha vicino che lui, della scala, l'aveva detto.\n\n[condiviso] Sul tetto della stalla si è seduta una cosa grande. Guarda, e non fa niente. Le forche si abbassano tutte. (Da lassù si vedeva meglio.)\n\n[!grette&!dorran&!bram&!condiviso] Non viene nessuno dalla tua parte. Però nessuno vuole essere il primo a venire da quell'altra, e così stanno fermi.",
      "scelte": ["Il martello"]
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
    "338": {
      "text": "L'ultimo piolo ti resta in mano, però a quel punto mancava poco. In fondo è terra battuta, spazzata di fresco. C'è uno sgabellino col cuscino, e una cesta da lavoro con dentro una sciarpa lunga nove braccia.",
      "scelte": ["Vai avanti"]
    },
    "339": {
      "text": "Come si chiama non te lo può dire. Però ti guarda e aspetta, e adesso aspettano anche i rospi.\n\nUlla ne diceva cinque, di nomi: Tove. Arn. Ebbe, che aveva la barca. La piccola Sunnive, coi suoi denti. Linne. Questo di denti non ne ha, e su una barca non ci starebbe. E due di quei cinque, a sentire come li diceva, erano una donna e una ragazza.\n\n[fiuto] Sotto l'odore di palude ce n'è un altro, piccolo: birra, segatura, il tavolo d'angolo della locanda.",
      "risposte": ["arn", "arn vesk", "vesk"],
      "scelte": ["Lasci perdere i nomi"]
    },
    "340": {
      "text": "Gira lei e giri tu. L'acqua viene fuori nera, poi grigia, e dopo un bel po' pulita. È un lavoro come gli altri: all'inizio ci pensi, dopo ci pensano le mani.\n\n«Adesso si piega» dice.",
      "dopo": "Viene bene. Ne fate sette, e vengono bene tutti. Ogni volta che ne mette uno in pila ci passa sopra il palmo per togliere l'aria.\n\n[!primo-a] «Con Pell finiva sempre che si litigava» dice.\n\n[primo-a] «Pell adesso dorme» dice. «Era stanchissimo.»\n\nPoi, senza guardarti: «Quanti piatti mettono?»",
      "scelte": ["«Tre»", "«Due»"]
    },
    "341": {
      "text": "[!#18&!#11] Il lavatoio vecchio sta là in mezzo, da qualche parte. Il fumo sarà Odo che cucina le sue cose. L'albero di nave è il traghetto: portava la gente dall'altra parte, quando dall'altra parte c'era gente.\n\n[#18&!#11] Dietro di te il fumo di Odo è già storto. L'albero di nave è sempre al suo posto, e la luce per arrivarci c'è ancora.\n\n[#11&!#18] Dietro di te il traghetto scricchiola. Il fumo di Odo è sempre al suo posto, e la luce per arrivarci c'è ancora.\n\n[#18&#11] Sei stato da tutti e due, e il sole è già dalla parte sbagliata.",
      "scelte": ["Verso il fumo", "Verso l'albero di nave", "Segui i pali, e le corde tirate fra i pali, fino al lavatoio"]
    },
    "342": {
      "text": "«Nella sua barca c'era scritto» dice Jorn Vesk. «Grande così. Hanno cavato qualcuna, non bere. Lo sapeva! Lo sapeva e beveva!»\n\n[sobrio] Odo è pallido e sta in piedi da solo, che non succedeva da anni. «Glielo sto spiegando» ti dice. «C'era una scala. Ma non mi fanno finire.»\n\n[!sobrio] Odo dondola un po' e cerca di ricordarsi perché tutti lo guardano. Quando ti vede ti saluta.\n\nPoi vedono te. Torni dalla palude vivo, riposato, col bavero tirato su come quelli che hanno qualcuno a casa. Jorn ti guarda il bavero. Si vede che gli è venuta un'idea, e che ne ha avute poche e si affeziona.",
      "scelte": ["«È stato Odo»", "«Tiratelo giù. Di quella barca so più io di lui»", "Ti abbassi il cappuccio e giri al largo, verso l'albero"]
    },
    "343": {
      "text": "La corda si rompe.\n\nEra marcia. Le corde marciscono, con questa umidità. Che il taglio fosse netto e stesse a un'altezza dove non arriva nessuno, lo ha notato solo Dorran. Ci ha passato un dito e non ha detto niente.\n\nSi è rotta la corda, e a Hask questo vuol dire che per stasera è finita. È una regola vecchia. Non l'ha mai verificata nessuno, perché non era mai successo.",
      "scelte": ["Ti tiri su e nessuno ti ferma"]
    },
    "344": {
      "text": "Viene via intera. A cercarci un difetto col lume non lo trovi, e tu non hai mai lavorato così bene.\n\nSul gomito, sotto, c'è una cicatrice vecchia. Un braccio rotto, aggiustato come si deve. Ti ricordi una ragazza con il braccio al collo, e la focaccia la portava coi denti.\n\n[#399] Alla locanda ti danno gli altri dieci.\n\n[!#399] Alla locanda ti danno i venti rami.\n\nLa appendono sopra al camino, come avevano detto. Dopo due giorni qualcuno l'ha voltata dalla parte del muro.",
      "scelte": ["Vai a casa"]
    },
    "345": {
      "text": "Un piolo sì e uno no. Pesi quanto Ulla e il mulo dei Brack, e i pioli erano abituati solo a Ulla."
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
    "349": {
      "text": "Un'onda, anzi due. Sa di acqua di fiume e di corda bagnata.\n\n[fermo] È nero. La lana sotto è ancora grigia: fino all'altro ieri era grigio anche lui. Qualcuno ti chiede, con molta educazione, dove ti deve portare.\n\n[!fermo] È grigio, e quasi caldo. «Dove la porto?» dice una voce dentro la tua testa, e la tua testa risponde: a casa.\n\n[grettebimba] Grette ha trentadue anni, e racconta a tutti che suo padre era un mercante di passaggio.",
      "scelte": ["Lo rimetti a posto"]
    },
    "350": {
      "text": "Stamattina Dorran batte solo sull'incudine. Quando vede il gancio si sposta alla mola senza dire niente, e comincia a girare col piede.",
      "dopo": "Ci passi il pollice, e il pollice se ne accorge dopo. Dorran non vuole i rami. Poi li prende, perché se no domani a Hask non si sa più che giorno è.",
      "scelte": ["Lo rimetti alla cintura"]
    },
    "351": {
      "text": "La campana ha smesso quando sei ancora sull'argine. Vuol dire che hanno già deciso cosa fare e stanno discutendo come.\n\nNelle notti che sei stato via sono morti in due: il vecchio degli Harke, al Sale, e Sigge il carraio, al Guado. Li hanno trovati a letto, lavati, con la riga in mezzo. Dei cinque fuochi ne restano due. La gente è tutta in piazza e parla poco, perché ha paura e perché non dorme.\n\nAll'albero, a Hask, non si appende niente. La corda l'hanno legata all'insegna della locanda. Sotto la corda, in piedi su uno sgabello da mungere, c'è Odo.",
      "scelte": ["Ti fai largo"]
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
    "356": {
      "text": "«Se è grigio, sì» dice. «Nel buco suo. Di notte, con un martello, e lei vicina. La chiami per nome a ogni colpo. E la deve chiamare uno che se la ricorda.»\n\nTi guarda il pugno chiuso.\n\n«L'albero però fa pari. Se ne torna dentro uno, se ne prende un altro: un nome che hai in testa tu. Non scegli bene, in quel momento. Scegli svelto.»\n\n«L'hai mai fatto?»\n\n«Una volta ho preso il martello.» Riavvolge la sciarpa. «Sunnive aveva già ammazzato due persone, e io ho pensato: adesso si sveglia e lo sa. Ha sei anni. Ho rimesso giù il martello.»\n\nSopra, lontanissima, comincia a suonare la campana.",
      "scelte": ["Vi guardate"]
    },
    "357": {
      "text": "Un po' di pelle resta attaccata alla tela. Lei raccoglie il lenzuolo, lo sciacqua dal sangue e te lo porge un'altra volta. «Dall'altra parte» dice, con la voce che si usa coi fratelli piccoli.",
      "scelte": ["Giri dall'altra parte"]
    },
    "358": {
      "text": "Viene buio. Dalla parte di Hask ci sono tre puntini, e tu li tieni d'occhio come si tiene d'occhio il latte. Non serve. Quello del Guado si abbassa, resta un po' lì, e se ne va. Due.\n\nPoi non succede niente, per il tempo che ci vuole dal Guado a qui, con le gambe lunghe.",
      "scelte": ["Resti seduto dove ti si vede", "Ti metti dietro alle lenzuola, e non respiri"]
    },
    "359": {
      "text": "Si toglie il cappello, e insieme al cappello viene via un po' di alga. Se lo rimette. Poi va al timone. Il timone non c'è più da un pezzo, e lui lo prende lo stesso, con tutte e due le mani, alla distanza giusta.\n\n«Dove la porto?» dice.",
      "risposte": ["casa", "a casa", "hask", "a hask", "tove", "da tove", "lavatoio", "al lavatoio", "grette", "da grette"],
      "scelte": ["Tiri fuori il gancio"]
    },
    "360": {
      "text": "«Quali?» dice. Poi capisce. «Ah. Vengono a darmi una mano. Sono gentili, ma non sono capaci, e si stancano. Allora li metto a letto.»\n\n[primo-b] «Quello con le orecchie grandi è stato bravissimo, fino a metà.»\n\n[primo-c] «Quello che zoppicava mi ha detto che era venuto per la coperta. Gliel'ho rimboccata io.»\n\nStrizza un fazzoletto, da sola. «Secondo te dormono ancora?»",
      "scelte": ["«Sì»", "Le dici la verità"]
    },
    "361": {
      "text": "«Io?» dice Sverre, e si gira a vedere se c'è qualcun altro. A quanto pare non glielo avevano mai chiesto.\n\nGli piacerebbe un mestiere fermo. Con una porta, e lui dietro la porta. Ci ha pensato anche bene: dove, quanto costa, il colore. Poi guarda verso le tende, dove il vecchio sta prendendo a calci un fagotto che non si chiude.\n\n«Ma lui, poi» dice, «la mattina chi lo sveglia?»",
      "scelte": ["Non hai una risposta"]
    },
    "362": {
      "text": "Ti è bastato il vento: fieno, cuoio bagnato, pane di tre giorni. C'è un ragazzo nel fienile del mulino, convinto che non lo sappia nessuno. Riempi la scodella, la posi sullo steccato e dici ad alta voce, alla strada, che stanotte gela.\n\nPoi rientri senza voltarti. La scodella l'hai ritrovata lavata. Male, ma lavata.\n\nDi tutto quello che ti ho visto fare in dodici anni, questa sta fra le prime tre. Le altre due te le dico quando te le meriti.",
      "scelte": ["Vai a dormire"]
    },
    "363": {
      "text": "Non sai chi è. Dare via una che non conosci ti sembra perfino un affare.\n\nL'anello che hai in tasca diventa un anello. È ferro, è freddo. Dentro non ride più nessuno.\n\n(…)\n\n(Andiamo avanti.)",
      "scelte": ["Ti giri"]
    },
    "364": {
      "text": "La corda è marcia, ma tiene.",
      "dopo": "Suona benissimo. Si alzano in volo tutti gli uccelli da qui al mare. Poi, sotto coperta, qualcosa di pesante si mette in piedi; fa un passo, ne fa un altro, e il traghetto si inclina dalla tua parte.\n\n«Arrivo» dice una voce.",
      "scelte": ["Sali a bordo"]
    },
    "365": {
      "text": "«Perché bruciano» dice.\n\n«Brucia cosa?»\n\nTi guarda come si guarda uno che non è del posto. «Loro. Li sento da casa, tutte le sere. C'è uno che suonava alle feste. C'è la nonna degli Harke.»\n\n[secchi] «L'altra sera c'era la mamma di Grette. Rideva sempre, lei. Adesso strilla.»\n\n«Allora li copro» dice. «E poi li lavo, che sono pieni di fumo.»\n\nIl grasso dei fuochi lo vendi tu, da dodici anni. Un ramo al secchio.",
      "scelte": ["«E quelli che trovano la mattina?»", "Ripensi a che cosa c'è, in quei secchi"]
    },
    "366": {
      "text": "Un piede, l'altro, la mano sull'erba. Non ne schiacci nemmeno uno. Lui ti segue con l'occhio da quella parte, finché non può più, e poi comincia a girarsi per seguirti con l'altro. Quando ha finito di girarsi tu sei già lontano.",
      "scelte": ["Vai, finché c'è luce"]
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
    "372": {
      "text": "La leghi a una radice, dai due strattoni, e la radice si lascia strattonare.",
      "dopo": "Tocchi terra. È terra battuta, spazzata di fresco. Accanto all'ultimo piolo c'è uno sgabellino, con un cuscino, e accanto allo sgabellino una cesta da lavoro con dentro una sciarpa lunga nove braccia.",
      "scelte": ["Vai avanti"]
    },
    "373": {
      "text": "Hai la voce di una carrucola. Stanotte però basta che sia forte.",
      "dopo": "Pell si ferma con una gamba di là e una di qua. Cantate in due, tu e lei, e non andate a tempo; lui gira la testa da una parte e dall'altra. Al quarto verso tira dentro la gamba. Sbadiglia, si sdraia sul pavimento e si addormenta sul serio, con la bocca aperta.\n\nFuori la voce si è fermata a metà di una parola. Credo che nessuno, finora, gliel'avesse cantata indietro.\n\nDopo un po' bussano alla porta.",
      "scelte": ["Vai a vedere"]
    },
    "374": {
      "text": "«Tre» ripete. Si conta le dita, per controllare, e ci arriva. «Allora mi aspettano.»\n\nAttacca un'altra federa. La canzone stavolta la canta piano, per conto suo, e a te non tira da nessuna parte. È una canzone, e basta.",
      "scelte": ["«Perché spegni i fuochi?»"]
    },
    "375": {
      "text": "Di morire così sull'argine vecchio non era mai capitato a nessuno. Ti si è seduto sopra per stare comodo, credo, e quando si è accorto che non spingevi più si è spostato.\n\nTi ho tirato fuori per gli stivali. Lui guardava, e ogni tanto allungava una zampa per dare una mano. Intorno avevamo tutti quei rospi seduti, che era quasi una cerimonia.\n\nTi ho messo sotto un cippo che non ha più il nome. Uno dei Vesk, mi pare."
    },
    "376": {
      "text": "Grette gira il formaggio da una parte e dall'altra e conta le tacche. Poi le riconta, perché sul conto del formaggio non ha mai sbagliato e stasera ha paura di sbagliare.\n\nFuori comincia a fare scuro. Ci sono due fuochi da accendere, e vanno accesi adesso.\n\n[difesa*>=2] «È più lungo da questa parte» dice.\n\n[!difesa*>=2] «È più corto da questa parte» dice. Non ti guarda. «Mi dispiace.»",
      "scelte": ["Aspetti che lo dica", "Aspetti che lo dica"]
    },
    "377": {
      "text": "Fa plof. Odo la guarda andare giù finché si vede, e anche dopo.\n\nNon grida. Ti spiega, con molta calma, che così stanotte si ricorderà di tutto quello che vede. E che domani sera tu non sarai qui ad ascoltarlo.\n\nPoi bagna un dito, lo passa nel carbone e ricalca la scritta lettera per lettera, che si stava cancellando.",
      "scelte": ["Lo lasci lavorare"]
    },
    "378": {
      "text": "In piazza si sta bene finché qualcuno ha voglia di raccontare. Jorn Vesk racconta di un inverno così freddo che le parole gelavano per aria, e in primavera si sentivano tutte insieme. Till dice che l'ha raccontata meglio suo padre.\n\nTu guardi l'albero. Ulla, che a quest'ora dovrebbe dormire, passa rasente al tronco con una lanterna e una coperta, e gira dietro. Il catenaccio si sente appena.\n\n«Va a vedere le mele» dice Jorn, e nessuno ci trova niente di strano. Quando finisce la storia dopo, Ulla non è ancora tornata su.",
      "scelte": ["Ti scaldi le mani"]
    },
    "379": {
      "text": "[#254] Odo ti ha scaricato sul gradino ed è già lontano, all'indietro.\n\nDietro al mulino il canale è largo sei passi, e il fondo non si vede nemmeno d'estate. Ti metti contro il muro, sotto la grondaia. Gocciola. La finestra di Pell è lì a due braccia, chiusa.\n\nLei arriva lungo la riva con le lenzuola in braccio e ti passa davanti. Se ti ha visto, non lo dà a vedere.",
      "scelte": ["Ti metti in mezzo, davanti alla porta", "La lasci passare", "Non togli gli occhi dalla finestra di Pell"]
    },
    "380": {
      "text": "Una goccia, due tacche. È grigio. È tiepido come un uovo preso adesso da sotto la gallina.\n\nLo tieni sul palmo. Vuole che tu chiuda la mano.",
      "dopo": "È mattina, e bussano.",
      "scelte": ["Vai ad aprire"]
    },
    "381": {
      "text": "Sverre ti aiuta a metterti seduto, il che è quasi peggio, e intanto il vecchio ti apre la mano un dito alla volta. Con l'altra mano ci prova anche, già che c'è: tira, gira, ci sputa sopra. Quello non viene.\n\nTi lasciano cinque rami sulla soglia. «Siamo gente onesta» dice il vecchio.",
      "scelte": ["Rientri e accendi il fuoco"]
    },
    "382": {
      "text": "Giù non ci volevo venire. Te l'avevo detto.\n\nTi ho trovato seduto accanto a lui, con una radice nella manica e una nel colletto. Holm ti aveva messo addosso una delle sciarpe, la grigia. «È giovane» mi ha detto. «Così tiene anche lui.»\n\nHo tirato. Ho tirato finché l'albero, sopra, si è messo a gridare con tutti i chiodi. Non sei venuto via.\n\nAdesso siete in due, là sotto. Ulla porta due minestre. Io la sera mi siedo vicino al pozzo e ti racconto la giornata, e parlo piano, perché so che a rispondere ci metti un po'."
    },
    "383": {
      "text": "[primo-a] È sul gradino del canale, dove le donne lavano. C'è già mezza Hask, in cerchio, e nessuno si è portato il bucato. Sulla pietra hanno messo un fagotto bianco, lungo, dritto.\n\n[primo-a] È Pell. Wim è arrivato prima di te, senza scarpe, e gli sta rimboccando il lenzuolo intorno ai piedi. «Se no si scopre» dice.\n\n[primo-b] È all'Argine. C'è già mezza Hask, in cerchio. Dove ieri c'era il fuoco adesso c'è un fagotto bianco, lungo, dritto; accanto hanno appoggiato una forcella, e la forcella è pulita.\n\n[primo-b] È Bram. Lo sai prima di scostare la tela, perché sotto la tela si vedono le orecchie. Quando la voce non ha avuto Pell, ha chiamato lui. Finalmente, avrà pensato.\n\n[primo-c] È all'Argine. C'è già mezza Hask, in cerchio. Dove ieri c'era il fuoco adesso c'è un fagotto bianco, lungo, dritto. Bram gli sta seduto vicino e piange. Ha ancora la cera nelle orecchie, e chiede a tutti cosa hanno detto.\n\n[primo-c] È Till Vesk. Era andato a portargli una coperta. Jorn gli sta dicendo di alzarsi, che va bene, che ha controllato, che il punto era suo.",
      "scelte": ["Ti fanno passare"]
    },
    "384": {
      "text": "«Subito quanto?» dice Grette.\n\n«Quattro martellate.»\n\nTi annusa il fiato, per capire da quanto bevi.\n\n«È una di qui» dici. «È la figlia di Wim.»\n\nGrette apre la bocca per dirti che Wim ha solo Pell. La richiude. Dalla sera della fiera ha in testa una cosa che non le torna, e ogni tanto la guarda, come si guarda un conto sbagliato.\n\n«Quattro» dice. «Le conto io.»",
      "scelte": ["Ci stai"]
    },
    "385": {
      "text": "Dici il tuo.\n\nL'albero lo cerca. Lo senti salire lungo il tronco, chiodo per chiodo, e ridiscendere dietro, dalla parte dei forestieri. Cerca bene. Poi torna da te, e il tuo non c'è.\n\nCon uno che non ha niente da dargli, per fare pari, gli tocca dare lui. Ti apre la mano e ti ci lascia del suo. Sa di ferro.",
      "scelte": ["Ti giri"]
    },
    "386": {
      "text": "Sono in quattro. Parla Signe Harke, che ha la bambina in braccio. Dice che stasera i cinque fuochi vanno riaccesi, perché l'inverno è lungo e in palude c'è dell'altro. E che ci vogliono cinque secchi.\n\n[gente] Tu sai cosa c'è, in quei secchi. Da come tiene gli occhi bassi comincia a saperlo anche lei.\n\n[!gente] Intorno alla cenere dell'Argine la neve non si è posata. Tu ti chini, e ti sembra di sentire qualcuno che tossisce.",
      "scelte": ["Gliene vendi cinque, al solito prezzo", "«Di grasso non ne faccio più»", "Le insegni a farlo con la torba e la resina"]
    },
    "387": {
      "text": "[!al*>=3] Ulla gratta. Ogni tanto pulisce il cucchiaio nello scialle e ti guarda come si guarda una pentola che ci mette troppo.\n\n[al*>=3] «Basta così» dice Ulla. «L'albero è stanco.» L'albero, a vederlo, sta benissimo.",
      "scelte": ["Le chiedi del tuo chiodo", "Le fai vedere l'anello della bestia", "Guardi i chiodi da vicino", "Fai il giro dietro al tronco", "Appoggi l'orecchio alla corteccia", "Torni in mezzo alla piazza"]
    },
    "388": {
      "text": "Vai a casa e non ti togli neanche gli stivali. La legna è dentro, e il fuoco è già acceso.\n\nApri la mano. Il chiodo ti ha lasciato sul palmo una goccia rossa, con due tacche, e non fa male.\n\nFai i tuoi conti. C'è un fuoco solo, e c'è una ragazza che vuole tornare a casa. C'è un padre che non la conosce. Ci sono venti rami per la sua pelle, e tu sei l'unico a Hask che sappia come si fa.\n\nTi ho sentito pensarci tutta la notte. A voce alta, come sempre."
    },
    "389": {
      "text": "Ti metti in ginocchio e ci infili il naso, con mezza Hask che si sta alzando dal letto. Arriva tutto insieme: fango, sangue di stanotte, cenere di quercia, resina. E sotto, molto sotto, ferro caldo e un sapone che in paese non vende nessuno.\n\nTi viene fame. Quella di quando si rientra a casa, hai presente?\n\nSul resto di quell'odore preferirei che non ti pronunciassi.",
      "scelte": ["Ti rialzi e metti su l'acqua", "Ti rialzi e le cancelli con la scopa"]
    },
    "390": {
      "text": "I cavatori di torba una strada ce l'avevano, di tronchi, e siccome non volevano pagare il traghetto non ne parlavano con nessuno. Tu la riconosci da tre pali tagliati alla stessa altezza.\n\nI tronchi stanno un palmo sotto l'acqua, uno accanto all'altro. Ci metti sopra un piede, poi l'altro, e vai. Chi ti vede da lontano vede un uomo grosso che cammina sull'acqua, abbastanza seccato.",
      "scelte": ["Vai dritto fino ai pali alti"]
    },
    "391": {
      "text": "Te ne attacca nove, e a ognuna dice una parola gentile. Quando sono piene le guarda contro luce e gli cambia la faccia.\n\n«Le mie diventano rosse» dice. «Queste si sono arrugginite.»\n\n[conciata] «Hai la pelle come una suola» dice. «Due si sono rotte i denti.»\n\nNe apre una con l'unghia. Si sbriciola come un chiodo vecchio. Ti ridà un ramo, perché dice che di malattie nuove non si fa pagare il prezzo pieno.",
      "scelte": ["Ti tiri giù i pantaloni e ringrazi"]
    },
    "392": {
      "text": "Jorn Vesk in vita sua ha legato barche. Il nodo da barche scorre finché tiri, e se smetti di tirare si riapre. Tutto sta a smettere di tirare mentre sei appeso.\n\nPieghi le ginocchia, agganci un piede all'insegna, ti tiri su con la pancia. Da fuori devi sembrare un prosciutto che ci ripensa. Il nodo si allarga di un dito, poi di due.\n\nCadi in piedi, quasi. Nella piazza non fiata nessuno, e tu ne approfitti per andartene camminando.",
      "scelte": ["Giri dietro la fucina"]
    },
    "393": {
      "text": "Cade dalla parte del timone, e il traghetto, per la prima volta dopo tanti anni, si sposta: mezzo palmo.\n\nPelle da vendere non ce n'è, è tutto legno e acqua. Nella cassetta trovi sei rami. Sulla panca dei passeggeri, inciso col coltello, trovi una bambina con le trecce, e sotto c'è scritto GRETTE, 3 ANNI.\n\nIl cappello glielo rimetti tu.",
      "scelte": ["Scendi"]
    },
    "394": {
      "text": "Le radici si afflosciano tutte insieme e lui ci resta in mezzo, piccolo, con le sue sciarpe. Respira ancora. Dal basso il caldo aumenta, e qualcosa di grande cambia posizione.\n\n«Adesso chi tiene?» dice Holm.\n\nCi mette un po', ma le radici ricominciano a tirare: una, poi due, poi le altre. Tengono meno di prima. Questo lo sa lui e lo sai tu, e la cassa adesso si può aprire.",
      "scelte": ["Ti infili"]
    },
    "395": {
      "text": "Sono tanti che a guardarli insieme non se ne vede nessuno. Allora li guardi uno alla volta, come quando cerchi le pulci.",
      "cerca": [["Un buco", "Largo un dito, all'altezza della tua spalla. Il bordo è fresco e cola resina, ancora chiara. Qui un chiodo c'era fino a quest'autunno."], ["Altri buchi, chiusi", "Vecchi, gonfi, guariti. Stanno tutti alla stessa altezza, che è quella comoda per uno che lavora in piedi. Ne conti ventinove."], ["Un chiodo storto", "Piantato da un padre, di fretta. Sotto, inciso col coltello, c'è scritto MASCHIO. Poi una riga sopra. Poi FEMMINA."]],
      "scelte": ["«E questo buco chi l'ha fatto?»", "Non chiedi niente"]
    },
    "396": {
      "text": "Pell si alza in piedi. Ha dodici anni, e a Hask prima dei quattordici non si parla neanche del tempo.\n\n«Mi teneva» dice. «Io volevo andare in acqua e lui mi teneva. Gli ho dato anche un morso.»\n\nTu ti tiri su la manica, e il morso c'è.\n\n«E la legna?» dice Jorn.\n\n«La legna anche a me piacerebbe che me la portassero» dice Pell. Ride qualcuno in fondo. In un processo, quando ridono, di solito è fatta.\n\nGrette fa la tacca, e già che c'è ne taglia una fetta per Pell.",
      "scelte": ["«Avete finito?»"]
    },
    "397": {
      "text": "Lo spago cede al primo colpo. Il vecchio resta con la bocca aperta e il collo storto, e quello che fa più impressione è che non urla: tira il fiato, come chi si è tolto uno stivale stretto.\n\nSverre si mette in mezzo a braccia larghe, girato dalla parte sbagliata. Ci puoi giurare che l'ha fatto apposta.",
      "scelte": ["Te ne vai senza correre"]
    },
    "398": {
      "text": "Ulla è tornata sulla sua radice. Ha il cucchiaio in mano e non lo usa.\n\n[holmgiu] «Di sotto tira meno» dice. «Lo sento coi piedi.»\n\n[holm-sa&!holmgiu] «Stanotte mi ha chiesto se avevo mangiato» dice. «Non me lo chiedeva da vent'anni.»\n\n[#356] «Il buco cola ancora» dice. «Fino a stanotte sì. Domani non lo so.»\n\n[!#356] Ti fa vedere il buco, all'altezza della tua spalla. «Finché cola, si può rimettere. Di notte, e lei qui vicino. La si chiama per nome, un nome a colpo.»\n\n«E l'albero poi fa pari. Vuole qualcuno che si ricorda di te. Quando te lo chiede non stare lì a pensarci. Se ci pensi sceglie lui, e sceglie largo.»",
      "scelte": ["«Cosa facevo, quella notte, qui sotto?»", "Torni in piazza"]
    },
    "399": {
      "text": "«Se non torno» spieghi, «almeno mi sono comprato un paio di stivali nuovi.»\n\nNon ride quasi nessuno, però Grette conta dieci rami e te li mette in mano. Dal tetto del fienile, alla parola stivali, è venuta giù una tegola.",
      "scelte": ["Ringrazi e ti prepari"]
    },
    "400": {
      "text": "Si è seduta contro l'abbeveratoio. Prova a coprirsi la macchia con un angolo del grembiule, e la macchia è più grande dell'angolo.\n\n«Siamo in tre» dice. Lo dice a te, perché ci sei tu.\n\n[!wimsa&!wimmorto] Wim guarda da dietro la sua forcella, insieme agli altri. «È finita?» chiede. Poi si toglie il cappello. Se lo rigira, non capisce cosa ci fa col cappello in mano, e se lo rimette.\n\n[wimsa&!wimmorto] Wim ti passa davanti. Si siede nella neve e le prende la testa sulle ginocchia, per quanto ce ne sta. «Le scarpe te le ho portate» le dice.\n\n[!wimsa] Il chiodo, in tasca, è diventato nero e leggero come uno stecco. Glielo metti in mano e le chiudi le dita.\n\n[wimmorto] Il chiodo, in tasca, è diventato nero e leggero come uno stecco. Glielo metti in mano e le chiudi le dita.\n\nPoi la piazza è solo una piazza con la neve per terra.",
      "scelte": ["Il coltello piccolo. Venti rami sono venti rami", "La copri con il suo lenzuolo"]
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
    },
    "rospo": {
      "forte": ["Il gancio entra come nel burro. Lui ti guarda.", "Fa un verso basso, e i rospi si girano tutti verso di te."],
      "bene": ["Alza una zampa, e tu colpisci la zampa.", "La pelle è morbida. Si rovina poco, purtroppo."],
      "pari": ["Per sbaglio ti cade addosso.", "Ti spinge via con la pancia, e sulla pancia gli resta il taglio."],
      "male": ["Si appoggia. Pesa quanto un carro.", "Ti siede su un piede. Non credo che l'abbia fatto apposta."],
      "nulla": ["Chiude gli occhi e aspetta che tu abbia finito.", "Un rospo ti salta sul gancio. Devi scrollarlo."]
    },
    "ebbe": {
      "forte": ["Salta via una tavola. Era una costola, o viceversa.", "Il gancio si pianta nel legno e viene via col legno."],
      "bene": ["Scricchiola tutto, fino alle ginocchia.", "Perde un po' d'acqua dal fianco. Ci mette sopra la mano."],
      "pari": ["Ti siede sulla panca a forza, e tu gli porti via due dita di fasciame.", "Il remo prende te, il gancio prende lui, e la barca prende acqua."],
      "male": ["«Seduti!» urla, e ti ci manda col remo.", "Ha le mani come due ancore."],
      "nulla": ["La barca si inclina e scivolate tutti e due dalla stessa parte.", "Si toglie il cappello per colpirti meglio, e così ti manca."]
    },
    "holm": {
      "forte": ["Si spacca qualcosa, e non sai se era un braccio o un ramo.", "Il gancio trova un nodo e il nodo cede. Dal soffitto piove terra."],
      "bene": ["Una radice ti lascia andare la caviglia.", "Scricchiola. Da qualche parte, molto in alto, ticchettano i chiodi."],
      "pari": ["Ti sbatte contro il muro. Il muro è lui anche quello.", "Tu tagli una radice e un'altra ti prende per il collo."],
      "male": ["Ti chiude la mano intorno, e le dita sono più di cinque.", "«Piano» dice. «Svegli tutti.»"],
      "nulla": ["Il gancio entra nel legno e ci resta. Lo tiri fuori coi piedi.", "Per un momento si distrae. Sta ascoltando qualcosa di sotto."]
    },
    "lavandaia": {
      "forte": ["Il gancio le apre la manica, e dalla manica esce acqua.", "Fa un passo indietro e guarda la macchia. «Questa non viene via» dice."],
      "bene": ["Le prendi il grembiule. Lo tira indietro, offesa.", "Cede un ginocchio. Si rialza appoggiandosi a una casa."],
      "pari": ["Ti strofina la faccia contro la sua, e tutti e due sanguinate sul pulito.", "Tu le strappi una treccia e lei ti strizza un braccio."],
      "male": ["Ti solleva per il collo e ti scuote, come si scuote una tovaglia.", "Ti ficca la testa nell'abbeveratoio. Conta fino a dieci, ad alta voce."],
      "nulla": ["Si ferma a raccogliere una forcella e la appoggia al muro, in ordine.", "Si volta verso la porta del mulino. Le era sembrato di sentirsi chiamare."]
    },
    "quarto": {
      "forte": ["Le pelli appese si muovono tutte.", "Se fosse stato vivo, adesso non lo sarebbe più."],
      "bene": ["Lo prendi sulla costa, e la costa suona.", "Gli resta un buco. Domani lo spieghi a chi lo compra."],
      "pari": ["Tu colpisci lui, e lui tornando colpisce te.", "Vi date una spallata a testa."],
      "male": ["Torna indietro e ti prende in piena faccia. Pesa più di te.", "È morto da tre giorni e ti ha battuto. Non lo racconto a nessuno."],
      "nulla": ["Gli passi accanto. Dondola.", "Tu da una parte e lui dall'altra."]
    }
  },
  "finali": {
    "fine-torna": "Linne è tornata a casa, e si ricorda tutto.",
    "fine-morta": "Linne è morta.",
    "fine-palude": "Linne è tornata in palude, e suo padre con lei.",
    "fine-sola": "Linne è in palude, da sola. La sera la sentono cantare."
  },
  "spiega": {
    "scelte": "Ogni chiodo è una scelta. Lo tocchi, lo pianti, e indietro non si torna. Il numero a destra è la pagina dove finisci.",
    "talento": "Una scelta spenta chiede un talento che non hai. Resta scritta lo stesso, per la prossima volta.",
    "rami": "I rami sono i soldi di qui. Quelli che hai sono in alto.",
    "bestia": "Un chiodo arrugginito è una cosa che una persona non dovrebbe saper fare. Funziona, e alza la Ruggine: a dieci non torni più indietro.",
    "ruggine": "La Ruggine è salita. A dieci non torni più indietro. Per farla scendere si pensa a qualcuno che si ricorda di te, dalla scheda.",
    "prova": "Qui decide il dado. Al tiro si sommano i vantaggi scritti sotto: se arrivi al numero, ti va bene.",
    "scontro": "Ogni giro guardi cosa sta per fare l'altro, scegli come rispondere e lanci il dado. Più è alto, meglio è per te; lo zero vale dieci. Se sta in guardia picchi, se prende slancio ti copri, se si scopre rischi.",
    "zuffa": "Una zuffa si fa a mani nude. Perdi Fiato al posto della Vita, e alla fine un terzo di quello che hai perso diventa male vero.",
    "tieni": "Premi e non staccare il dito finché la barra è piena. Se molli la barra torna indietro, e a zero hai mollato davvero.",
    "svelto": "Qui il tempo passa sul serio. Quando la barra finisce, qualcun altro sceglie per te.",
    "cerca": "Nel disegno c'è qualcosa da toccare. Se non lo trovi, in fondo alla pagina c'è un aiuto.",
    "gira": "Appoggia il dito sul disegno e fallo girare in tondo. Il verso conta.",
    "zaino": "Quello che prendi lo ritrovi in basso, toccando lo zaino. Lì c'è scritto anche a cosa serve.",
    "pieno": "Lo zaino ha otto posti. Aprilo in basso, lascia qualcosa, e raccogli quello che è per terra prima di voltare pagina.",
    "ricorda": "Qualcuno si ricorderà di te. Dalla scheda puoi pensarci, una volta sola, e la Ruggine scende di due.",
    "segno": "Quello che capisci finisce nel taccuino, in basso a destra. Rileggilo quando hai perso il filo."
  },
  "regole": {
    "Andare avanti": "Leggi, poi scegli un chiodo e piantalo. Il numero accanto è la pagina dove finisci. Indietro non si torna. La partita si salva da sola a ogni passo: puoi chiudere tutto e riprendere da lì.",
    "Il disegno": "Spesso si tocca anche quello. Un cerchio verde che si muove è una scelta. Altre volte c'è da cercare, da martellare a tempo, da tenere premuto o da girare col dito, e la pagina te lo dice.",
    "Il dado": "Ha dieci facce, da zero a nove. Lo zero vale dieci ed è il tiro migliore. Lo tocchi, lo trascini, oppure lo tieni premuto per scuoterlo e poi lo lasci andare.",
    "Lo scontro": "Ogni giro l'altro ti fa vedere cosa sta per fare. Tu scegli come rispondere e lanci. Al dado si aggiunge metà della differenza fra il tuo Attacco e il suo: più è alto il totale, più gliene dai e meno ne prendi. Con lo zero non prendi niente.\n\nEcco cosa succede di solito, ad Attacco pari:\n\nTAVOLA\n\nAl buio non si vede cosa sta per fare, a meno di avere il Fiuto.",
    "Le zuffe": "Con la gente capita di battersi a mani nude. Si perde Fiato al posto della Vita, e alla fine un terzo di quello che hai perso diventa male vero.",
    "Le prove": "Un tiro solo. Si sommano i vantaggi scritti sotto, e se arrivi al numero richiesto ti va bene.",
    "I talenti": "Ne scegli cinque su dieci. Una scelta che ne chiede uno che non hai resta scritta, spenta. Alla fine del libro ne prendi un altro.",
    "Lo zaino": "Ha otto posti, e quello che trovi ci finisce da solo. Le armi stanno in mano e le cose piccole addosso: non occupano posto. Quando il libro dice che mangi se ne va una razione. Se non ne hai, perdi tre Vita.",
    "La Ruggine": "I chiodi arrugginiti sono cose che una persona non dovrebbe saper fare. Funzionano bene, e alzano la Ruggine. A dieci il libro finisce lì. Scende quando pensi a qualcuno che si ricorda di te: si fa dalla scheda, una volta sola per ciascuno.",
    "I cinque fuochi": "In alto vedi quanti ne restano accesi.",
    "Morire": "Se la Vita arriva a zero ricominci il libro dall'inizio, con lo stesso personaggio e senza rifare il prologo."
  },
  "prologo": {
    "p1": { "titolo": "Dove sei", "text": "Hask sta in fondo al Drevast, dove la strada finisce e comincia la palude. Ha una trentina di case, un mulino e una locanda. Della zuppa parliamo un'altra volta.\n\nIn mezzo al paese c'è un albero pieno di chiodi. Quando nasce qualcuno, il fabbro gli fa il suo, con un segno diverso da quello di tutti gli altri, e lo pianta nel tronco. Da quel giorno sei di Hask, e se esci dalla locanda senza pagare sanno dove cercarti.\n\nIn palude ci stanno le bestie. Per questo ogni strada che esce dal paese ha un fuoco in fondo, e la sera si accendono tutti e cinque. Stasera li accendi tu.", "nota": "Tocca le cataste di legna nel disegno.", "cerca": [["L'Argine", "È quello verso la palude. Ci mettono di guardia il più giovane, così impara."], ["Il Sale", "Sta sulla strada dei carri del sale. Chi è di turno lì ha sempre sete."], ["Il Guado", "In fondo alla strada vecchia, dove l'acqua ti arriva al ginocchio. I cacciatori tornano da lì, quando tornano."], ["Il Passo", "Guarda la montagna. Da lì vengono i mercanti, e ogni autunno i soldati della Veglia. Preferisco i mercanti."], ["Il Mulino", "È sempre l'ultimo. Lo accende Wim, il mugnaio, e mentre aspetta che prenda spazza per terra."]], "scelte": ["«E io chi sono?»"] },
    "p2": { "titolo": "Chi sei", "text": "{nome}, quarantadue anni. Grosso, un po' curvo, con un naso che ti hanno rotto una volta e che ti sei rimesso a posto da solo, senza specchio.\n\nScuoi bestie. I cacciatori te le portano morte e tu le paghi in rami, che sono i soldi di qui. Vendi la pelle a chi passa e il grasso al paese, per i fuochi. Qualcuno ti saluta. Gli altri fanno il giro largo, per via dell'odore.\n\nAbiti a Hask da dodici anni. Sei arrivato con un carretto e hai detto a tutti che venivi da Nerrin.", "nota": "Guardati bene: tocca la faccia e le due mani.", "cerca": [["La faccia", "Se ti chiedono com'eri da ragazzo rispondi subito, e subito dopo cambi discorso."], ["La mano sinistra", "Porti un anello di ferro nero. Non viene via. Da dove arriva lo racconti ogni volta in un modo diverso."], ["La destra", "Il gancio da macello. Ha retto buoi. La gente, quando lo vede, si ricorda le buone maniere."]], "scelte": ["«E cosa devo fare?»"] },
    "p3": { "titolo": "Cosa devi fare", "text": "Fino a stasera niente. Vivere, e non è poco.\n\nTra poco però bussano i fratelli Brack con una bestia da vendere, e nella pancia di quella bestia c'è una cosa che ti riguarda. Cosa, non te lo dico. Ti dico che da domani i fuochi di Hask cominciano a spegnersi, uno per notte, e che la mattina dopo si trova sempre qualcuno morto.", "dopo": "Ne resta uno.\n\nHai sei giorni. Devi scoprire da dove viene quella cosa e chi spegne i fuochi, e devi riuscirci prima che si spenga l'ultimo. Quanti ne restano lo vedi sempre in alto, nelle cinque fiammelle.\n\nSe muori ricominci il libro da capo. È già successo a gente più sveglia di te.", "scelte": ["Si comincia dai dadi"] },
    "p4": { "titolo": "Quanto picchi", "text": "Si gioca con un dado d'osso a dieci facce, da zero a nove. Lo zero vale dieci, come in tutte le osterie oneste.\n\nIl primo tiro è il tuo Attacco: dieci, più quello che esce. Quando ti batti si confronta con quello di chi hai davanti.", "scelte": ["Avanti"] },
    "p5": { "titolo": "Quanto reggi", "text": "Il secondo tiro è la Vita: venti, più quello che esce. La perdi quando ti battono e quando fai sciocchezze. A zero si ricomincia.", "scelte": ["Avanti"] },
    "p6": { "titolo": "Cosa sai fare", "text": "Scegli cinque talenti.", "scelte": ["Avanti"] },
    "p7": { "titolo": "Come ci si batte", "text": "In bottega c'è un quarto di bue appeso al trave, e non ti guarda nessuno. (Io sì, ma di me non ti devi preoccupare.) Dagli qualche colpo per scaldarti. Il quarto di bue dondola, e quando torna indietro picchia anche lui.\n\nQui è per finta: la Vita che perdi ti torna tutta.", "scelte": ["Sai già come si fa: lasci stare"] },
    "p8": { "titolo": "Cosa ti porti", "text": "Prima che bussino, la roba. Gancio e coltello si tengono in mano. Il resto va nello zaino, che ha otto posti e non uno di più.\n\nMetti via quello che c'è sul banco: poi lo ritrovi sempre qui in basso.", "nota": "Tocca le cose nel disegno, e guarda dove finiscono.", "cerca": [["Il gancio", "In mano, sempre. Con un ferro in mano la gente discute meno."], ["Il coltello", "Il manico l'hai rifatto tre volte. La lama è ancora la sua."], ["Due razioni", "Pane nero e lardo. Quando il libro dice che mangi ne va via una. Se non ne hai, perdi tre Vita."], ["Il grasso di tasso", "Questo lo usi tu quando vuoi: apri lo zaino, premi Usa, e riprendi cinque Vita. Puzza parecchio."]], "scelte": ["Bussano. Vai ad aprire"] }
  },
  "mosse": {
    "fosso": { "guardia": ["Ti gira intorno piano e ti guarda le mani.", "Soffia, ma resta dov'è."], "slancio": ["Si raccoglie sulle zampe di dietro. Sta per saltarti addosso.", "Abbassa la testa e raschia il pavimento con le unghie."], "scoperto": ["Scivola nella sua stessa acqua e ti mostra la pancia.", "Si volta verso la porta, e il collo resta lì."] },
    "sverre": { "guardia": ["Tiene i pugni alti, come gli hanno insegnato.", "Saltella. Il fango non lo aiuta."], "slancio": ["Tira indietro il braccio fin dietro la schiena. Lo vedrebbe anche suo fratello.", "Abbassa la testa come un caprone."], "scoperto": ["Si volta a vedere se il fratello guarda.", "Si asciuga il naso con la manica."] },
    "cane": { "guardia": ["Ti gira largo, coi denti fuori.", "Ti annusa gli stivali da lontano."], "slancio": ["Si acquatta, e smette di gocciolare.", "Ringhia basso, con l'acqua in gola."], "scoperto": ["Si scrolla, e intanto non vede niente.", "Tossisce acqua."] },
    "capo": { "guardia": ["Cammina avanti e indietro e ti pesa con gli occhi.", "Aspetta che cominci tu."], "slancio": ["Drizza il pelo e pianta le zampe. Questo farà male.", "Gli altri si scostano per fargli posto."], "scoperto": ["Alza il muso per chiamare gli altri, e la gola è tutta lì.", "Una zampa gli sprofonda nel fango."] },
    "rospo": { "guardia": ["Ti guarda. Non capisce cosa vuoi.", "Resta dov'è, largo come un carro."], "slancio": ["Gonfia la gola. Quando la gola è piena, si muove.", "Si tira su sulle zampe, e ti fa ombra."], "scoperto": ["Si volta a contare i rospi piccoli.", "Chiude gli occhi, prima uno e poi l'altro."] },
    "ebbe": { "guardia": ["Tiene il remo di traverso e aspetta che tu ti sieda.", "Allunga la mano, per farsi pagare."], "slancio": ["Alza il remo sopra la testa.", "Punta i piedi contro la panca."], "scoperto": ["Si gira a guardare l'acqua che entra.", "Si ferma a contare i passeggeri."] },
    "holm": { "guardia": ["Le radici si muovono piano, tutte insieme.", "Strizza gli occhi, come davanti a una lanterna."], "slancio": ["Tutta la galleria si tira indietro, come quando si prende fiato.", "Stringe i pugni, e dentro i muri qualcosa si tende."], "scoperto": ["Con una spalla tiene su il soffitto, e l'altro fianco è scoperto.", "Si è messo a contare qualcosa sottovoce."] },
    "lavandaia": { "guardia": ["Si rimbocca le maniche.", "Ti guarda il colletto. È sporco."], "slancio": ["Prende il lenzuolo per i due capi e comincia a girarlo.", "Alza il braccio, come si fa col battipanni."], "scoperto": ["Si volta a vedere se il fuoco fuma ancora.", "Si sistema una treccia con tutte e due le mani."] },
    "quarto": { "guardia": ["Pende, e gira un po' su se stesso.", "Sta fermo. È carne."], "slancio": ["È tornato indietro fino al muro, e adesso arriva.", "Ha preso la rincorsa, per quello che può."], "scoperto": ["Si è girato, e ti dà la schiena.", "Dondola storto, con le coste al vento."] },
    "buio": ["Non si vede niente. Vai a orecchio.", "Senti che si muove. Da che parte, è un'altra faccenda."]
  }
};
