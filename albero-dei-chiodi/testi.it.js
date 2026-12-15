// Tutti i testi. Per un'altra lingua basta un file uguale con i testi tradotti. Un paragrafo che comincia con [condizione] si vede solo se è vera.
window.TESTI = {
  "interfaccia": {
    "titolo": "L'Albero dei Chiodi", "sottotitolo": "Libro primo. Cinque fuochi", "capitolo": "Capitolo primo. Il banco",
    "inizia": "Comincia", "riprendi": "Riprendi con {nome}", "sostituisce": "Se cominci con un altro personaggio, la partita di {nome} va persa.",
    "nome": "Come ti chiami?", "nomeAiuto": "Al massimo 12 lettere. L'aspetto non si sceglie: il naso è quello che è.", "avanti": "Avanti",
    "attacco": "Attacco", "vita": "Vita", "rami": "Rami", "ruggine": "Ruggine", "suoniOn": "Suoni: sì", "suoniOff": "Suoni: no",
    "tiraAttacco": "Quanto picchi", "tiraAttaccoTesto": "Un tiro di dado, più dieci. Lo zero vale dieci, come in tutte le osterie oneste.",
    "tiraVita": "Quanto reggi", "tiraVitaTesto": "Un altro tiro, più venti. È la Vita: quando finisce si ricomincia il libro da capo.",
    "talenti": "Cosa sai fare", "talentiTesto": "Dodici anni di mestiere insegnano parecchio. Scegline cinque: gli altri arrivano con i prossimi libri, se ci arrivi tu.", "talentiMancano": "Ne mancano {n}", "talentiFatto": "Questi cinque",
    "dado": "Lancia il dado: trascinalo o toccalo", "aLeggere": "Apri il libro", "toccaImmagine": "Puoi anche toccare il disegno.",
    "vinto": "È a terra.", "perso": "Non ti rialzi.", "persoZuffa": "A terra ci finisci tu.", "continua": "Volta pagina", "ricomincia": "Ricomincia il libro", "daCapo": "Un altro personaggio", "fretta": "Tocca la scena per fare prima",
    "contro": "{nome}: Attacco {a}, Vita {v}", "controZuffa": "{nome}: Attacco {a}. Niente ferri: si perde il fiato, e solo un terzo diventa Vita", "fiato": "Fiato", "tuoAttacco": "Il tuo Attacco: {tot}", "combatti": "Combatti",
    "prova": "Serve almeno {n}", "provaRiuscita": "{tot}: ti è andata bene", "provaFallita": "{tot}: non basta", "lampadaSpenta": "La lampada si spegne.",
    "scheda": "Scheda", "chiudi": "Chiudi", "armi": "In mano", "zaino": "Zaino ({n} su 8)", "cimeli": "Addosso", "ricordano": "Chi si ricorda di te", "nessuno": "Per ora nessuno.", "usa": "Usa", "pensaci": "Pensaci: Ruggine −2", "pensatoGia": "Ci hai già pensato", "ruggineAiuto": "A dieci non torni più indietro.",
    "bestia": "da bestia", "serve": "serve {nome}", "costa": "{n} rami, ne hai {ho}",
    "fineCapitolo": "Fine del primo capitolo", "fineCapitoloTesto": "Il secondo capitolo è ancora sul banco. La partita resta salvata qui: quando esce riparti da questa mattina, con la stessa scheda.", "rapportoDopo": "Intanto, in un fienile",
    "avvisi": { "vita": "Vita {n}", "rami": "Rami {n}", "ruggine": "Ruggine {n}", "prendi": "Prendi: {x}", "lascia": "Non hai più: {x}", "pieno": "Lo zaino è pieno: {x} resta lì", "mangia": "Mangi una razione", "coniglio": "Nei lacci c'era un coniglio: la razione resta nello zaino", "ricorda": "Si ricorderà di te: {x}" }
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
    "bottone": ["Bottone d'osso", "Quattro buchi, uno scheggiato."]
  },
  "persone": { "fienile": ["Il ragazzo del fienile", "Non sai come si chiama. Ha lavato la scodella."] },
  "altro": { "orecchie": "A occhi chiusi", "bottiglia": "Sverre ha bevuto da te" },
  "nemici": { "fosso": "Bestia di fosso", "sverre": "Sverre Brack" },
  "gesti": {
    "lava": ["Lava l'anello", "Strofina ancora", "Ancora un po'"],
    "tira": ["Tira", "Tira più forte", "Ancora"],
    "passi": ["Fai il primo passo", "Il secondo", "Il terzo", "Il quarto"]
  },
  "rapporto": {
    "intestazione": "Al capitano Rauk, dalla vedetta Joss. Primo giorno a Hask.",
    "text": "Ho trovato il soggetto. Abita in fondo al paese, dove finisce la strada e comincia l'odore. In giornata ha comprato due pecore malate (il venditore le dava per sane), ha litigato con un cane e ha perso. La sera parla da solo davanti al fuoco; stavolta di stivali.\n\nA questo proposito: i miei fanno acqua dal secondo giorno di marcia. Ne chiedo un paio.\n\nDormo in un fienile. Ho l'impressione che qualcun altro, qui fuori, lo stia guardando."
  },
  "rapportoDopo": {
    "intestazione": "Al capitano Rauk, dalla vedetta Joss. Secondo giorno, prima di colazione.",
    "text": "Il soggetto ha comprato una bestia dai fratelli Brack. La bestia non era morta. Secondo me non lo sapeva nessuno dei tre, e certamente non lo sapevo io, che ero sul tetto.\n\n[#22] Si sono uditi colpi, un banco rovesciato (il suo) e una parola che non riporto.\n\n[acqua] Dalla finestra, a testa in giù, ho visto che le dava da bere. Sul modulo non c'è la casella.\n\n[sepolta] Più tardi l'ha sepolta dietro casa, con uno straccio sul muso. Mi avevate detto di aspettarmi un macellaio.\n\n[secchi] Più tardi ha finito il lavoro. Cantava, credo. Oppure era la raspa.\n\n[#300&!rubato&!venduto] Ha avuto uno scambio di opinioni con Sverre Brack, che adesso respira dalla bocca.\n\n[rubato] Ha avuto uno scambio di opinioni con Sverre Brack e se l'è cavata con un livido. I Brack sono ripartiti di corsa con una cosa piccola in tasca.\n\n[venduto] Ai Brack ha poi venduto una cosa piccola. Sono ripartiti di corsa.\n\n[fienile] Stanotte sullo steccato è comparsa una scodella di zuppa. L'ho trattata come materiale d'indagine e l'ho finita.\n\nConfermo che lo sorveglia anche qualcun altro. È molto grosso e gli ha messo in ordine la legna. Volevo seguirlo, poi ho guardato il prato, che era bagnato, e i miei stivali, dei quali ho già scritto."
  },
  "sezioni": {
    "1": {
      "text": "I Brack ti scaricano la bestia sul banco che è già buio e vogliono dodici rami. Ne vale sette, forse otto se il grasso è pulito, e lo sanno anche loro, perché il più giovane guarda il soffitto mentre l'altro parla. È una bestia di fosso, una femmina, lunga quanto una barca da anguille e con lo stesso odore (di legno marcio, dico, e di corda bagnata). Ha un taglio sul collo che i Brack giurano di aver fatto con lo spiedo. Uno spiedo con i denti, a guardare il taglio.\n\nPoi stanno lì. Il vecchio si scalda le mani sulla tua lampada, Sverre chiede se per caso c'è qualcosa da bere, e nessuno dei due ti guarda in faccia.",
      "scelte": ["Gliene dai otto, e da bere l'acqua", "Gliene dai dieci e tiri fuori la bottiglia buona", "Ti fai raccontare com'è andata, con calma", "Prima di pagare infili due dita nel taglio"]
    },
    "88": {
      "text": "Chiedi com'è andata e lo chiedi a Sverre, che un colpo così vuole braccio. Sverre dice che l'ha presa dal basso; il vecchio, che ha cominciato a parlare insieme a lui, dice dall'alto. Per un po' si sente solo gocciolare la bestia.\n\n«Sei» dici tu.\n\nIl vecchio prende i sei rami e li morde uno per uno, per dispetto. Sverre si è messo a studiare una pelle di volpe come se dovesse comprarla.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "140": {
      "text": "Due dita, poi tre, poi ci sta la mano. I bordi sono schiacciati, e dall'altra parte del collo c'è un secondo taglio che fa il paio col primo: una bocca, cioè, e larga quanto il tuo avambraccio. Di bocche così, nelle paludi di Hask, tu non ne hai mai viste.\n\nLo dici ai Brack. Il vecchio risponde che lo spiedo era vecchio.\n\nHa stretto una volta sola e poi ha lasciato andare. Un lavoro pulito, se vuoi il mio parere (che è di parte, ma lasciamo stare). Paghi sette rami e il vecchio, per una volta, non ha niente da aggiungere.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "203": {
      "text": "La bottiglia buona sta dietro le pelli, e i Brack la guardano arrivare con più affetto di quanto ne abbiano avuto per i dieci rami. Il vecchio ne beve due e ne chiede una terza, per il freddo. Sverre si bagna appena le labbra; poi, visto che il fratello è occupato a versarsi la quarta, te lo dice sottovoce: loro non hanno fatto niente. Era già lì, al guado vecchio, distesa, col muso girato verso le case.\n\n«E respirava?»\n\n«Poco» dice Sverre. «Però guardava.»\n\nIl vecchio vuole sapere di cosa state parlando. Del tempo, rispondete, tutti e due insieme.",
      "scelte": ["Chiudi la porta e torni al banco"]
    },
    "26": {
      "text": "[!#88&!#140&!#203] I Brack bevono la tua acqua con la faccia di chi sperava in altro, contano gli otto rami e se ne vanno.\n\nMetti il grembiule, affili il coltello col manico rifatto e cominci dalla pancia, come fai sempre. Una bestia di fosso è più dura sotto che sopra, e per il primo palmo pensi solo a quello.\n\n[fiuto] Poi c'è l'odore. Un morto di due ore sa già di qualcosa; questa sa ancora di fiato.\n\nAl secondo palmo la bestia tira su la testa e ti guarda.",
      "scelte": ["Prendi il gancio e la inchiodi al banco", "Le tieni ferma la testa con le mani", "Le passi un laccio al collo prima che si giri"]
    },
    "22": {
      "text": "Il gancio sta dove sta sempre, appeso al trave, e lo trovi senza guardare. La bestia però è più svelta di te. (Quasi tutti sono più svelti di te, ma pochi hanno quei denti.) Rotola giù dal banco con la pancia aperta e si porta dietro lo sgabello, la lampada e una serata di lavoro.\n\nLa lampada finisce in un angolo e continua a fare luce da sotto, poca, tutta storta. Non durerà.",
      "scelte": ["Le rompi addosso la lampada", "Chiudi gli occhi e ascolti dov'è"]
    },
    "245": {
      "text": "Una bestia di fosso è fradicia per mestiere e non prende fuoco neanche a pregarla. L'olio sì. Le scoppia sulla schiena, lei fa il verso di una porta vecchia e di colpo si vede tutto: lei, te, i secchi, e la pelle di volpe che tenevi da parte per l'inverno, che brucia benissimo."
    },
    "311": {
      "text": "Chiudi gli occhi, tanto quella luce serve più a lei. E la senti: l'acqua che le cola dalla pancia; le unghie che cercano il legno; un colpetto di ferro, là dentro, contro qualcosa di molle, ogni volta che respira. Senti anche che sta per buttarsi a sinistra.\n\nÈ una cosa che sai fare da dodici anni e non l'hai mai detta a nessuno, nemmeno al fuoco. (Io l'ho capito da come giri la testa.) In bocca ti viene un sapore di chiodo, e stavolta ci resta."
    },
    "118": {
      "text": "Finisce contro la parete di fondo, sotto le pelli, con te seduto per terra che tieni ancora il gancio e non sai bene chi dei due abbia smesso per primo.\n\n[!#245] La lampada la ritrovi a tentoni. Si riaccende al terzo colpo di acciarino, e forse si stava meglio al buio.\n\nLei respira altre quattro volte. La tua sinistra è appoggiata sul pavimento, a un palmo dal suo muso, e lei guarda quella: la mano. La guarda come si guarda uno che ti deve dei soldi.\n\nPoi non guarda più niente.\n\n[#245] Della pelle di volpe resta la coda, e della lampada il manico. Ne hai un'altra, più brutta.\n\nRimettere in piedi il banco ti costa mezz'ora, e rimetterci sopra lei un'altra mezza.",
      "scelte": ["Riprendi il coltello"]
    },
    "66": {
      "text": "[!#245] Da fuori non è stata una bella cosa da sentire: la lampada si è spenta quasi subito, il resto è durato poco.\n\n[#245] Da fuori si è visto fin troppo, con tutta quella luce. È durato poco.\n\nLa porta era chiusa col paletto, e il paletto l'ho rotto io (domani qualcuno si chiederà come, visto che era di quercia).\n\nLei se n'era già andata dalla finestra. Ti ho messo addosso il giaccone, quello con le toppe, e ho aspettato che facesse chiaro. Hask avrà un altro scuoiatore entro la settimana, più bravo di te a trattare, immagino; con le bestie, vedremo."
    },
    "9": {
      "text": "Le metti una mano sotto la mandibola e l'altra dietro il collo, come si fa coi vitelli quando ormai c'è solo da aspettare. Potrebbe staccarti tre dita. Ci pensa, anche: senti i denti che si appoggiano sul guanto e restano lì.\n\nPoi dice una parola.\n\nLa dice male, con una bocca che per le parole va malissimo, e tu dopo giurerai di aver capito «acqua». Da fuori si è sentito altro, ma di questo ti parlo un'altra volta.",
      "scelte": ["Le dai da bere", "Stringi finché smette", "Le parli"]
    },
    "274": {
      "text": "Le parli di niente: del tempo, del prezzo del sale, di quel cane della locanda che ti odia. È la voce che usi coi vitelli, e a quanto pare funziona anche con una che ha i denti lunghi un dito. La zampa si apre. Il muso ti va sulla mano sinistra, proprio sull'anello, e da lì non si sposta più.\n\nPoi la parola la ripete, più piano. Acqua, capisci di nuovo tu, e guardi la brocca.",
      "scelte": ["Le dai da bere", "Stringi finché smette"]
    },
    "157": {
      "text": "Un giro al collo, un giro al trave, un nodo da anguille, e sei già lontano quando lei tira. Tira una volta sola. Poi si ferma e fa una cosa che in dodici anni non hai visto fare a nessuna: mette la zampa sul nodo e comincia a scioglierlo. Dalla parte giusta, anche. Le mancano i pollici, se no era già fuori.\n\nQuando si accorge che la guardi dice una parola, storta, con tutti quei denti in mezzo. Acqua, hai capito tu. Da fuori si è sentito altro, e prima o poi ne parliamo.",
      "scelte": ["Le dai da bere", "Accorci il laccio finché smette"]
    },
    "17": {
      "text": "La brocca sta sullo scaffale. Gliene versi un po' sulla lingua e il resto finisce sul pavimento. Beve come beve la gente: a sorsi, con gli occhi chiusi. Le sue mani (zampe, tu hai sempre detto zampe) smettono di grattare il legno.\n\nCi mette poco. La brocca la lasci lì per terra tutta la notte, e tu di solito sei uno che rimette le cose a posto.",
      "scelte": ["Riprendi il coltello"]
    },
    "31": {
      "text": "[!#157] Stringi. È il tuo mestiere e lo fai in fretta, che è l'unica gentilezza che si può fare a quel punto. Quando lasci andare hai i segni dei suoi denti sul guanto, tutti in fila, e nessuno che abbia passato il cuoio.\n\n[!#157] Lo guardi un bel po', quel guanto.\n\n[#157] Accorci, mezzo palmo alla volta. È il tuo mestiere e lo fai in fretta, che è l'unica gentilezza che si può fare a quel punto. Quando vai a riprenderti la corda il nodo è quasi sciolto: le mancava un giro.\n\n[#157] La butti nel camino. Tu, che le corde di solito le lavi.",
      "scelte": ["Riprendi il coltello"]
    },
    "40": {
      "text": "Torni alla pancia, perché i rami ormai li hai spesi. Nello stomaco trovi del fango; due rane intere; mezza tavola di barca (di che barca, non chiederlo a me); un bottone d'osso, che ti metti in tasca perché un bottone è un bottone. E un dito.\n\nÈ grosso come il tuo polso, pelo grigio, un'unghia larga da scavarci. Un bel dito, se posso dirlo. Una bestia ne ha morsa un'altra: capita. Quello che nessuno ha mai visto, in dodici anni di pance aperte, è una bestia con l'anello. Un anello da persona, poi. Per farlo uscire hai dovuto tagliare.",
      "dopo": "Ferro nero, pesante. Una riga sottile gira tutto intorno e in un punto salta, come se chi la incideva avesse starnutito.\n\nPoi ti guardi la mano sinistra: stessa riga, stesso starnuto.",
      "scelte": ["Lo metti in tasca e torni al lavoro", "Segui la riga con l'unghia", "Dai un'altra occhiata al dito"]
    },
    "292": {
      "text": "La segui con l'unghia e all'inizio non ci credi. È una scritta: di quelle vecchie, da stipite, che in paese non legge più nessuno e tu sì, anche se non ti ricordi chi ti ha insegnato. Solo che sull'anello ce n'è mezza. Comincia, arriva allo starnuto e si pianta.\n\nSul tuo c'è l'altra metà. A prima vista sembrano uguali, ma dove quello sale il tuo scende. Li avvicini per leggerla intera, e a un'unghia di distanza la mano ti si ferma da sola. Riprovi; si ferma di nuovo, nello stesso punto, e il tuo scotta.\n\nMetti via, per stasera.",
      "scelte": ["Torni al lavoro", "Dai un'altra occhiata al dito"]
    },
    "95": {
      "text": "È saltato alla seconda nocca, di netto, sotto una bocca che ha chiuso una volta sola: quella che hai sul banco, perché i denti combaciano. Roba fresca, due giorni, tre al massimo. Quindi da qualche parte, in palude, c'è una bestia grossa il doppio di questa, con quattro dita alla zampa sinistra e un umore che ti lascio immaginare.\n\nLa carne attorno all'anello invece è vecchia. Ci è cresciuta sopra con gli anni, come fa la corteccia col filo di ferro. Quando gliel'hanno infilato, quel dito era molto più piccolo.\n\nPoi vai a lavarti le mani, con tutto il lavoro ancora da fare.",
      "scelte": ["Torni al lavoro", "Segui la riga dell'anello con l'unghia"]
    },
    "130": {
      "text": "Resta lei. Adesso che non si muove è un lavoro come un altro: la pelle vale dodici rami, e il grasso serve al paese. Hask ha cinque fuochi, uno per ogni strada che esce, e li accende ogni sera da prima che ci fossero le case. La palude non li passa, o così si è sempre detto. Da dodici anni il grasso ce lo metti tu.\n\nLe bestie ingoiano quello che hanno paura di perdere, visto che non hanno tasche. Questa è tua: la racconti al fuoco almeno una volta al mese e ridi sempre nello stesso punto. Stasera giri il bottone fra le dita e non ridi.\n\n[acqua] Sul pavimento c'è ancora la brocca.",
      "scelte": ["Finisci il lavoro: la pelle e il grasso", "La porti fuori e scavi una fossa"]
    },
    "176": {
      "text": "Lavori bene, come al solito. La pelle viene via tutta intera e la tendi sul telaio; il grasso riempie due secchi. È mentre raschi la testa che trovi un buco nell'orecchio. Piccolo, tondo, coi bordi guariti da un pezzo, proprio in mezzo al lobo.\n\n«Una zecca» dici.\n\nDa solo dici parecchie cose ad alta voce, ma quella l'hai detta due volte.",
      "scelte": ["Porti fuori i secchi"]
    },
    "219": {
      "text": "La terra dietro casa è piena di radici, e la pala è quella corta. Scavi un'ora. Distesa non ci sta: la metti di fianco, con le zampe raccolte, e a quel punto ti viene da coprirle il muso con uno straccio prima di buttarci sopra la terra. Uno straccio ancora buono, oltretutto.\n\nSopra ci metti un sasso, storto. La mattina dopo era dritto, e tu hai dato la colpa al gelo.",
      "scelte": ["Rientri"]
    },
    "53": {
      "text": "[secchi] Bussano che hai ancora le maniche tirate su.\n\n[sepolta] Bussano che hai ancora la terra sotto le unghie.\n\nSono i Brack, di nuovo, tutti e due. Dalla fessura vedi che il vecchio ha il fiatone e che Sverre ha un segno rosso sulla guancia, largo come una mano aperta. Non sono mai tornati indietro, che ti ricordi, nemmeno la volta che gli avevi dato un ramo di troppo (e se ne vantano ancora).\n\n«Scuoiatore. La bestia» dice il vecchio, attraverso il legno. «Dentro, hai trovato niente?»",
      "scelte": ["Apri e gli fai vedere l'anello", "Apri di un palmo e dici che c'erano due rane", "Soffi sulla lampada e non rispondi"]
    },
    "336": {
      "text": "Resti al buio con una mano sul paletto. Il vecchio bussa, poi bussa col piede, poi dice una cosa su tua madre che non può sapere. (Da dietro la legnaia si sente tutto.) Se ne va per primo lui.\n\n[bottiglia] Sverre resta. Parla piano, con la bocca contro il legno. «Se era un anello» dice, «non farlo vedere a nessuno. Neanche a noi.» Poi corre dietro al fratello e inciampa nello steccato.\n\n[!bottiglia] Sverre resta ancora un po'. Lo senti che prende fiato per dire qualcosa, e poi lo stesso fiato che esce senza niente dentro. Corre dietro al fratello e inciampa nello steccato.",
      "scelte": ["Aspetti un po', poi accendi il fuoco"]
    },
    "148": {
      "text": "«Due rane e del fango» dici. Del bottone non parli, che se no vogliono anche quello.\n\nIl vecchio guarda te, Sverre guarda il vecchio. La parte difficile delle bugie viene dopo: bisogna stare zitti, e tu da zitto hai una faccia che racconta tutto."
    },
    "172": {
      "text": "«Te l'avevo detto» fa il vecchio. Sverre insiste: mentre loro arrivavano l'ha vista ingoiare una cosa che luccicava. Si prende una sberla sull'altra guancia, così fanno pari, e se ne vanno litigando su chi dei due deve portare la lanterna.\n\nResti con la fronte contro il paletto finché non li senti più.",
      "scelte": ["Vai ad accendere il fuoco", "Esci dal retro e gli vai dietro"]
    },
    "210": {
      "text": "Glielo mostri sul palmo. Il vecchio dice che è ferraccio, e che di ferraccio così ne trovi quanto ne vuoi in qualunque fosso; Sverre, che stava guardando i secchi, smette di guardare i secchi.\n\n«Venti rami» dice.\n\nPer del ferraccio. Suo fratello gli tira una gomitata e Sverre si corregge: diciotto.",
      "scelte": ["Glielo vendi, ma a venti", "Chiudi la mano", "Chiedi a Sverre chi glielo paga, a loro"]
    },
    "183": {
      "text": "Lo chiedi gentile, come se parlassi di uova. E Sverre, che è un ragazzo educato e a domanda risponde, dice che al passo c'è un capitano, e che il ferro con quella riga lo paga quaranta.\n\nIl vecchio chiude gli occhi. Quando li riapre il numero è ancora lì, in mezzo alla stanza; rimetterlo dentro non si può.\n\n«Trentacinque» dice, e si capisce che gli fa male.",
      "scelte": ["Glielo vendi a trentacinque", "Chiudi la mano"]
    },
    "60": {
      "text": "Paga il vecchio, un ramo alla volta, e a ogni ramo si lecca il dito. Prende Sverre: si infila l'anello in tasca con due dita, svelto, come si fa con le castagne sulla brace. Poi ripartono col buio. Loro, che col buio non vanno neanche al pozzo.\n\nSul banco restano un mucchietto di rami e il dito. Quello non l'ha voluto nessuno.",
      "scelte": ["Vai ad accendere il fuoco"]
    },
    "221": {
      "text": "[#148] Il vecchio guarda oltre la tua spalla. Sul banco c'è la bacinella, e nella bacinella c'è un dito grosso come il tuo polso.\n\n[!#148] La mano la chiudi piano, ma la chiudi.\n\nIl vecchio mette un piede sulla soglia. È uno stivale grosso, ferrato, e ha l'aria di volerci passare la notte. «Senti, scuoiatore» dice. «Noi la bestia te l'abbiamo venduta; quello che c'era dentro no.»\n\nCome ragionamento sta in piedi, purtroppo.\n\nSverre si è messo di lato, dove la lampada non arriva, e si tira su le maniche sperando tanto che qualcuno lo fermi.",
      "scelte": ["Glielo vendi per venti, e che se ne vadano", "Esci e ti chiudi la porta alle spalle", "Appoggi il gancio allo stipite"]
    },
    "300": {
      "text": "Si fa avanti Sverre, perché il vecchio certe cose le lascia fare agli altri. Ha vent'anni meno di te e il doppio dei gomiti. Chiude il pugno col pollice dentro, e questo ti dice quasi tutto su chi gli ha insegnato a menare le mani.\n\nVi mettete d'accordo senza parlarne: niente ferri, e chi va a terra ha torto."
    },
    "381": {
      "text": "Sverre ti aiuta a metterti seduto, il che è quasi peggio, e intanto il vecchio ti apre la mano un dito alla volta. Con l'altra mano ci prova anche, già che c'è: tira, gira, ci sputa sopra. Quello non viene.\n\nTi lasciano cinque rami sulla soglia. «Siamo gente onesta» dice il vecchio.",
      "scelte": ["Rientri e accendi il fuoco"]
    },
    "264": {
      "text": "[#300] Sverre finisce seduto nella pozzanghera con una mano sul naso. Il vecchio lo tira su per il colletto e gli dà del cretino, che in quella famiglia vale quasi un abbraccio.\n\n[!#300] Il gancio lo appoggi piano, all'altezza dei loro occhi. In paese lo conoscono tutti: ha retto buoi. Al vecchio viene in mente che a casa hanno lasciato il fuoco acceso.\n\n«Te lo verranno a chiedere con meno educazione» dice, quando è già sulla strada. Chi, non lo dice.",
      "scelte": ["Rientri e accendi il fuoco", "Gli vai dietro, senza lanterna"]
    },
    "347": {
      "text": "Li segui dall'altra parte della siepe. Parlano forte, come tutti quelli che hanno paura del buio. Il vecchio fa il conto dei danni: al passo c'è un capitano che il ferro con quella riga lo paga quaranta rami, e quaranta rami li hanno appena persi, e lui sa benissimo di chi è la colpa. Sverre lo lascia finire.\n\n«Quella che l'ha morsa era grossa» dice poi. «E quando siamo arrivati noi se n'è andata. Poteva restare.»\n\n«E allora?»\n\n«Allora niente.»\n\n(Dei due il più sveglio è lui, e non glielo dice mai nessuno. Volevo dirlo io.)",
      "scelte": ["Torni a casa e accendi il fuoco"]
    },
    "58": {
      "text": "Accendi il fuoco e gli parli, come tutte le sere, con la scodella sulle ginocchia. Al fuoco racconti che sei di Nerrin e che l'anello l'hai comprato a una fiera. O te l'ha dato tua madre; l'anno scorso era ancora un'altra storia. Stasera ci provi tre volte, e tutte e tre le volte ti fermi nel punto in cui qualcuno te lo infila al dito.\n\n[venduto] Di quell'altro non parli. Però i rami dei Brack li hai messi sulla mensola, lontano dai tuoi.\n\n[rubato] Di quell'altro non parli. Ti tieni un panno bagnato sulla mascella e guardi la porta.\n\nFuori, dalla parte della palude, qualcosa di pesante cambia appoggio. Poi sta fermo.\n\nC'è legna per un'altra ora.",
      "scelte": ["Vai a dormire", "Provi a toglierti l'anello", "Esci a vedere cosa c'è", "Stringi in mano quell'altro", "Porti una scodella a chi dorme nel fienile"]
    },
    "104": {
      "text": "Ci provi col sapone. Poi col grasso, poi col sapone e il grasso insieme, coi piedi puntati contro il camino. È la prima volta, da quando ti conosco, che fai sul serio.",
      "dopo": "Viene via la pelle, un po' di sangue e mezza nocca. L'anello gira su sé stesso e resta dov'è. Nel punto in cui si è spostato la carne è bianca e liscia: una striscia larga così, della mano di uno di trent'anni.\n\nMentre tiravi hai detto una parola e non te ne sei accorto. Te la ripeterò, ma non stasera.",
      "scelte": ["Ti fasci la mano e vai a dormire"]
    },
    "239": {
      "text": "Lo tieni chiuso nel pugno, vicino al fuoco, finché si scalda. E a un certo punto c'è qualcuno che parla. Cosa dice non si capisce: viene da un'altra stanza, va avanti da un pezzo, si ferma per darsi ragione da solo e ricomincia. E tu ridi. Nel ricordo, voglio dire.\n\nPoi apri gli occhi e stai ridendo anche lì, davanti al camino, con un anello non tuo in mano e la faccia bagnata.\n\nDa fuori, quella risata non si sentiva da dodici anni.\n\n[testa] Rimetti l'anello in tasca e la voce smette quando lo decidi tu. Ci metti un po' a deciderlo.",
      "scelte": ["Vai a dormire"]
    },
    "318": {
      "text": "Fuori fa un freddo che si sente nei denti. I cinque fuochi sono accesi, uno per strada, e di solito ti basta vederli per tornare a letto. (Contali, finché ci sono.) Il cane della locanda, che abbaia anche alla luna, stanotte sta zitto.\n\nL'odore viene dalla legnaia: ferro, pelo bagnato, sangue, e una cosa che conosci e a cui non trovi il nome. Saranno venti passi.",
      "scelte": ["Alzi la lampada e vai dritto", "Rientri e metti il paletto", "Fai il giro largo, da dietro"]
    },
    "255": {
      "text": "Vai dritto, a lampada alta, e ti sentono fino alla locanda. Dietro la legnaia non c'è nessuno. C'è dell'erba schiacciata che si sta rialzando adesso, e una goccia scura sul ceppo.\n\nLa legna l'avevi buttata lì ieri, alla rinfusa. È tutta in fila: la grossa da una parte, la piccola dall'altra, con la corteccia in su perché non prenda acqua.\n\nResti a guardarla più di quanto di solito si guardi una catasta.",
      "scelte": ["Rientri e vai a dormire"]
    },
    "129": {
      "text": "Fai il giro dal fosso, scalzo, con le scarpe in mano. E la vedi, di spalle. Sta seduta contro la legnaia, grigia, grossa, e si tiene una zampa nell'altra come ci si tiene una mano che fa male. Davanti ha la tua finestra. Guarda quella.\n\nIn paese la chiamano la Zitta. Dicono che porta male e che non fa mai un verso: nome scelto malissimo, secondo me, ma a me non ha chiesto niente nessuno.\n\nSapeva che eri lì, te lo garantisco. Dopo un po' si è alzata, senza fretta, ed è passata in mezzo ai fuochi come se fossero spenti.",
      "scelte": ["Rientri e vai a dormire"]
    },
    "362": {
      "text": "Ti è bastato il vento: fieno, cuoio bagnato, pane di tre giorni. C'è un ragazzo nel fienile del mulino, convinto che non lo sappia nessuno. Riempi la scodella, la posi sullo steccato e dici ad alta voce, alla strada, che stanotte gela.\n\nPoi rientri senza voltarti. La scodella l'hai ritrovata lavata. Male, ma lavata.\n\nDi tutto quello che ti ho visto fare in dodici anni, questa sta fra le prime tre. Le altre due te le dico quando te le meriti.",
      "scelte": ["Vai a dormire"]
    },
    "77": {
      "text": "Dormi poco e male. Nel sogno c'è una porta, e fuori dalla porta un albero, e dalla porta all'albero ci sono cinque passi. Li fai uno alla volta, con una cosa pesante in mano che non riesci a guardare.",
      "dopo": "Al quarto ti svegli. Sempre al quarto: è un sogno che fai da anni, e la mattina al fuoco dici che hai dormito benissimo.\n\n[!testa] Stavolta hai un sapore di ferro in bocca e le unghie piantate nel materasso. La stoffa è tagliata, per il lungo, per più di un palmo.\n\n[testa] Stavolta ti giri dall'altra parte e dici no, ad alta voce, come a un cane. Il sogno va a cuccia.",
      "scelte": ["Ti alzi"]
    },
    "71": {
      "text": "Davanti alla porta ci sono delle orme: grandi, profonde, girate verso casa tua, di qualcuno che è rimasto lì parecchio e ha cambiato appoggio tre o quattro volte. Le misuri col coltello, che è il tuo modo di contare. Poi conti anche le dita, perché c'è qualcosa che non ti torna.\n\n[vista] (Di chi sono lo sai, stavolta. Le misuri lo stesso.)\n\nQuattro. E in mezzo, dove andrebbe il quinto, un buchetto tondo.\n\nManca pure l'altro, di dito. L'avevi messo nella bacinella, fuori sul davanzale, per via dell'odore. (L'odore. Va bene.)",
      "scelte": ["Le lasci lì e metti su l'acqua", "Le cancelli con la scopa", "Le segui all'indietro", "Ti chini e annusi"]
    },
    "250": {
      "text": "All'indietro portano alla legnaia, poi al fosso, poi in mezzo a due fuochi. Qui ti fermi, perché le bestie i fuochi li girano alla larga da sempre, ed è l'unico motivo per cui Hask esiste. Questa ci è passata in mezzo, e poi di nuovo al ritorno, senza allungare il passo. Sul bordo della cenere c'è il segno di dove si è seduta un momento: a scaldarsi, si direbbe.",
      "scelte": ["Torni a casa e metti su l'acqua", "Torni a casa e le cancelli con la scopa"]
    },
    "389": {
      "text": "Ti metti in ginocchio e ci infili il naso, con mezza Hask che si sta alzando dal letto. Arriva tutto insieme: fango, sangue di stanotte, cenere di quercia, resina. E sotto, molto sotto, ferro caldo e un sapone che in paese non vende nessuno.\n\nTi viene fame. Quella di quando si rientra a casa, hai presente?\n\nSul resto di quell'odore preferirei che non ti pronunciassi.",
      "scelte": ["Ti rialzi e metti su l'acqua", "Ti rialzi e le cancelli con la scopa"]
    },
    "346": {
      "text": "Pell arriva che il sole è appena su, con un secchio per mano e i capelli ancora schiacciati dalla parte del cuscino. È il figlio del mugnaio: dodici anni, tutto ginocchia, e ogni mattina viene a prenderti il grasso per i fuochi.\n\n[secchi] Glieli riempi fino all'orlo; lui prova a sollevarli tutti e due insieme e per poco non resta lì piegato.\n\n[sepolta] Gli dici che oggi grasso non ce n'è. Pell guarda i secchi, poi te. «Ne abbiamo per due notti» dice. «Tre, se non tira vento.»\n\n[!cancellate] Poi vede le orme. Ci mette dentro un piede e gliene avanza parecchio. «È stata la Zitta» dice, e prima di mezzogiorno lo saprà tutto il paese.\n\n[!cancellate&!vista] (La Zitta è una bestia grossa che gira qui intorno e non fa mai un verso. Nome scelto malissimo, secondo me, ma a me non ha chiesto niente nessuno.)\n\nDalla tasca tira fuori la colazione: due focacce, ancora calde. Una la morde. L'altra la tiene lì.\n\n«E quella?» dici.\n\n«Quella è per» dice Pell.\n\nE resta con la bocca aperta. Guarda la focaccia, guarda la strada del mulino, torna alla focaccia. Hai presente quando in fondo alla scala ti aspetti un altro gradino? Quella faccia lì.\n\nPoi la mangia, in fretta.",
      "scelte": ["Gli chiedi chi c'è al mulino, oltre a lui", "Gli fai vedere l'anello", "Lo lasci andare"]
    },
    "33": {
      "text": "«Al mulino? Siamo in due. Io e papà.» Si pulisce la bocca con la manica. «Però lui apparecchia per tre. Dice che gli viene così.»\n\nLo racconta ridendo (in effetti fa ridere). Quando ti accorgi che non gli hai risposto è già in fondo alla strada, coi secchi che gli sbattono sulle gambe.",
      "scelte": ["Prendi il giaccone"]
    },
    "285": {
      "text": "Pell lo prende, ci guarda attraverso e prova a morderlo. «Ferro da chiodo» dice, serio. L'ha imparato da Dorran, il fabbro, che lo lascia stare a guardare purché non tocchi. «Però Dorran dice che col ferro da chiodo si fanno i chiodi e basta; se lo usi per altro porta male.»\n\nPoi gli cade l'occhio sulla tua mano sinistra, e da lì lo sposta sul cielo, che di solito è un posto tranquillo.",
      "scelte": ["Riprendi l'anello e prendi il giaccone"]
    },
    "199": {
      "text": "[anello2] In tasca hai un bottone d'osso e un anello che non è tuo.\n\n[!anello2] In tasca hai un bottone d'osso, e il posto dove c'era un anello.\n\nIn testa hai tre storie su come ti è arrivato al dito quell'altro, e in nessuna delle tre chi te lo infila ha una faccia.\n\nHask di giorno è brutta uguale (anzi), ma almeno ci si vede. Qualcuno, là in mezzo, quel ferro l'ha già avuto per le mani.\n\nTi chiudi la porta alle spalle e ti avvii. È la prima volta che ci vai senza che ti abbiano chiamato."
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
    }
  }
};
