/* Pagina R4 Intelligence. Contenuti ricavati dal video dimostrativo fornito da Sodano (dicembre 2026):
   le immagini sono fotogrammi della demo, con dati simulati. */
const IMG = '/assets/r4-intelligence/';
export const INTEL_SLUG = 'r4-intelligence';
export const intelImg = (n) => ({ src: IMG + n + '.webp', w: 1600, h: 900 });

// ordine fisso delle immagini delle due vetrine (domande in chat e assistente marketing)
export const CHAT_IMGS = ['bari', 'prodotti', 'clienti', 'margine', 'ecommerce'];
export const MKT_IMGS = ['campagna', 'offerte', 'newsletter', 'whatsapp', 'invio'];

export const INTEL_TEXT = {
  it: {
    metaTitle: 'R4 Intelligence – La dashboard intelligente di Sodano Consulting',
    metaDesc: 'R4 Intelligence è la dashboard intelligente di Sodano Consulting: si collega ai software che usi già, si adatta ai tuoi dati, risponde alle domande sui numeri e prepara campagne marketing personalizzate.',
    kicker: 'La dashboard intelligente che si adatta alla tua azienda',
    title: 'R4 Intelligence',
    lead: 'Una dashboard che si costruisce intorno ai tuoi dati. Si collega ai software che usi già, ne legge i dati, si aggiorna da sola e risponde alle tue domande come farebbe un analista.',
    demo: 'Guarda la demo',
    video: 'Video dimostrativo di R4 Intelligence',
    note: 'Le immagini di questa pagina sono tratte dalla demo di R4 Intelligence, con dati simulati.',
    integ: {
      title: 'Si collega ai software che usi già',
      lead: 'R4 Intelligence non sostituisce i tuoi programmi: dialoga con loro. Legge i dati dal gestionale, dalla cassa, dall’e-commerce e dagli altri software con cui viene integrato, e li porta in un unico posto.',
      points: [
        { t: 'Legge i dati alla fonte', d: 'Un estrattore raccoglie vendite e costi dai software collegati e controlla che non ci siano duplicati.' },
        { t: 'Li mette in ordine', d: 'Articoli, clienti e vendite confluiscono in un unico database, organizzato e pronto per le analisi.' },
        { t: 'Aggiorna tutto a ogni vendita', d: 'Una vendita online da 65 € con 51 € di costi diventa subito +14 € sul saldo, senza nessun passaggio a mano.' }
      ],
      alt: 'Flusso dei dati: gestionale, estrattore, database MySQL e R4 Intelligence'
    },
    dash: {
      title: 'La dashboard si popola da sola',
      lead: 'Appena i dati arrivano, la panoramica è pronta: fatturato, margine lordo e pezzi venduti, con il confronto sull’anno precedente e l’andamento mese per mese. Per tutte le sedi o per una sola.',
      alt: 'Panoramica con fatturato, margine lordo, pezzi venduti e fatturato mensile'
    },
    chat: {
      title: 'Chiedilo a R4',
      lead: 'L’Analista R4 risponde in chat, in italiano, alle domande sui tuoi numeri. Riconosce la sede e il periodo, interroga i dati sincronizzati da tutte le fonti, esclude i duplicati e risponde con cifre e grafici.',
      items: [
        { q: 'Quanto abbiamo fatturato a Bari?', a: 'Somma vendite dirette, cassa ed e-commerce della sede e mostra la quota sul fatturato totale.' },
        { q: 'Quali sono i tre prodotti più venduti?', a: 'Classifica gli articoli per quantità venduta in tutte le sedi.' },
        { q: 'Quali clienti generano più fatturato?', a: 'Ordina i clienti per fatturato, dal più importante.' },
        { q: 'Che margine abbiamo sul cemento?', a: 'Calcola il margine lordo del prodotto e lo confronta con l’obiettivo.' },
        { q: 'Quanto resta delle vendite online dopo le spese?', a: 'Toglie merce, spedizioni e commissioni dalle vendite online e mostra il saldo mese per mese.' }
      ]
    },
    fav: {
      title: 'Le risposte che contano restano a portata di mano',
      lead: 'Ogni risposta si salva nei preferiti con un clic. Le ricerche salvate formano una panoramica personale e si aggiornano da sole a ogni sincronizzazione: il saldo dell’e-commerce cambia appena entra una nuova vendita.',
      alt: 'I miei preferiti: cinque ricerche salvate e aggiornate'
    },
    mkt: {
      title: 'Assistente marketing',
      lead: 'La stessa dashboard che conosce le tue vendite prepara anche le promozioni. Basta chiedere: crea offerte su WhatsApp e via email in base a ciò che ogni cliente ha già acquistato.',
      items: [
        { q: 'Proposta della campagna', a: 'Indica quanti clienti raggiungere per canale, solo tra i contatti che hanno dato il consenso per quel canale.' },
        { q: 'A ogni cliente la sua offerta', a: 'Personalizza lo sconto sul prodotto già acquistato o sulla sua categoria.' },
        { q: 'Newsletter diverse per ogni cliente', a: 'La stessa campagna diventa una newsletter su misura per ciascuno, con oggetto, testo e immagine.' },
        { q: 'Messaggi WhatsApp da rifinire a parole', a: '«Accorcia il testo e aggiungi la scadenza»: la bozza si aggiorna e aspetta la tua conferma.' },
        { q: 'Invio dopo la tua approvazione', a: 'Nulla parte senza il tuo via: approvi le bozze e la campagna viene inviata su tutti i canali.' }
      ]
    },
    flows: {
      how: [
        { nodes: [{ t: 'Gestionale' }, { t: 'Cassa' }, { t: 'E-commerce' }, { t: 'Altri software' }] },
        { nodes: [{ t: 'Estrattore', d: 'legge i dati e toglie i duplicati' }] },
        { nodes: [{ t: 'Database', d: 'articoli, clienti e vendite' }] },
        { hub: 'R4' },
        { nodes: [{ t: 'Dashboard', d: 'si aggiorna da sola' }, { t: 'Chat', d: 'risponde alle domande' }] }
      ],
      ask: [
        { nodes: [{ t: '«Quanto abbiamo fatturato a Bari?»' }] },
        { hub: 'R4', d: 'sede: Bari · periodo: 2026' },
        { nodes: [{ t: 'Vendite dirette', v: '49.421 €' }, { t: 'Cassa', v: '25.094 €' }, { t: 'E-commerce', v: '503.895 €' }] },
        { nodes: [{ t: 'Risposta in chat', v: '578.410 €', d: 'con grafico mese per mese' }] }
      ],
      mkt: [
        { nodes: [{ t: 'Casa Nova', d: 'ha comprato Malta pronta' }, { t: 'Studio Habitat', d: 'ha comprato Idropittura 14 L' }] },
        { hub: 'R4' },
        { nodes: [{ t: '−10% su Malta pronta', d: 'stesso prodotto' }, { t: '−15% sul Colorificio', d: 'stessa categoria' }] },
        { nodes: [{ t: 'Bozze', d: 'newsletter e WhatsApp' }] },
        { nodes: [{ t: 'La tua conferma' }] },
        { nodes: [{ t: 'Invio', d: 'solo a chi ha dato il consenso' }] }
      ],
      howTitle: 'Come funziona',
      askTitle: 'Come risponde a una domanda',
      mktTitle: 'Dalla vendita all’offerta',
      demoData: 'Esempio con i dati simulati della demo.'
    },
    ctaTitle: 'Vuoi vedere R4 Intelligence sui tuoi dati?',
    ctaText: 'Raccontaci quali software usate: valutiamo insieme come collegarli e cosa può fare R4 per voi.',
    back: 'R4-core',
    more: 'Scopri di più'
  },
  en: {
    metaTitle: 'R4 Intelligence – Sodano Consulting’s smart dashboard',
    metaDesc: 'R4 Intelligence is Sodano Consulting’s smart dashboard: it connects to the software you already use, adapts to your data, answers questions about your figures and prepares personalised marketing campaigns.',
    kicker: 'The smart dashboard that adapts to your business',
    title: 'R4 Intelligence',
    lead: 'A dashboard that shapes itself around your data. It connects to the software you already use, reads its data, updates on its own and answers your questions the way an analyst would.',
    demo: 'Watch the demo',
    video: 'R4 Intelligence demo video',
    note: 'The images on this page come from the R4 Intelligence demo, with simulated data.',
    integ: {
      title: 'It connects to the software you already use',
      lead: 'R4 Intelligence does not replace your programs: it talks to them. It reads data from your management software, tills, e-commerce and any other software it is integrated with, and brings it all into one place.',
      points: [
        { t: 'Reads data at the source', d: 'An extractor collects sales and costs from the connected software and checks there are no duplicates.' },
        { t: 'Puts it in order', d: 'Products, customers and sales flow into a single database, organised and ready for analysis.' },
        { t: 'Updates with every sale', d: 'An online sale of €65 with €51 of costs immediately becomes +€14 on the balance, with no manual steps.' }
      ],
      alt: 'Data flow: management software, extractor, MySQL database and R4 Intelligence'
    },
    dash: {
      title: 'The dashboard fills itself',
      lead: 'As soon as the data arrives, the overview is ready: revenue, gross margin and units sold, compared with the previous year and month by month. For all locations or just one.',
      alt: 'Overview with revenue, gross margin, units sold and monthly revenue'
    },
    chat: {
      title: 'Just ask R4',
      lead: 'The R4 Analyst answers questions about your figures in chat. It recognises location and period, queries the data synced from every source, excludes duplicates and answers with figures and charts.',
      items: [
        { q: 'How much did we invoice in Bari?', a: 'Adds up direct sales, tills and e-commerce for that location and shows its share of total revenue.' },
        { q: 'What are our three best-selling products?', a: 'Ranks products by quantity sold across all locations.' },
        { q: 'Which customers generate the most revenue?', a: 'Sorts customers by revenue, starting with the most important.' },
        { q: 'What margin do we make on cement?', a: 'Calculates the product’s gross margin and compares it with the target.' },
        { q: 'How much is left from online sales after costs?', a: 'Deducts goods, shipping and fees from online sales and shows the balance month by month.' }
      ]
    },
    fav: {
      title: 'The answers that matter stay within reach',
      lead: 'Every answer can be saved to favourites with one click. Saved searches form a personal overview and update on their own with every sync: the e-commerce balance changes as soon as a new sale comes in.',
      alt: 'My favourites: five saved and updated searches'
    },
    mkt: {
      title: 'Marketing assistant',
      lead: 'The same dashboard that knows your sales also prepares your promotions. Just ask: it creates WhatsApp and email offers based on what each customer has already bought.',
      items: [
        { q: 'Campaign proposal', a: 'Shows how many customers to reach on each channel, only among contacts who consented to that channel.' },
        { q: 'An offer for every customer', a: 'Tailors the discount to the product already bought or to its category.' },
        { q: 'A different newsletter for each customer', a: 'The same campaign becomes a tailored newsletter for each one, with its own subject, text and image.' },
        { q: 'WhatsApp messages refined in plain words', a: '“Shorten the text and add the deadline”: the draft updates and waits for your confirmation.' },
        { q: 'Sent only after your approval', a: 'Nothing goes out without your go-ahead: you approve the drafts and the campaign is sent on every channel.' }
      ]
    },
    flows: {
      how: [
        { nodes: [{ t: 'Management software' }, { t: 'Tills' }, { t: 'E-commerce' }, { t: 'Other software' }] },
        { nodes: [{ t: 'Extractor', d: 'reads the data and removes duplicates' }] },
        { nodes: [{ t: 'Database', d: 'products, customers and sales' }] },
        { hub: 'R4' },
        { nodes: [{ t: 'Dashboard', d: 'updates itself' }, { t: 'Chat', d: 'answers questions' }] }
      ],
      ask: [
        { nodes: [{ t: '“How much did we invoice in Bari?”' }] },
        { hub: 'R4', d: 'location: Bari · period: 2026' },
        { nodes: [{ t: 'Direct sales', v: '€49,421' }, { t: 'Tills', v: '€25,094' }, { t: 'E-commerce', v: '€503,895' }] },
        { nodes: [{ t: 'Answer in chat', v: '€578,410', d: 'with a month-by-month chart' }] }
      ],
      mkt: [
        { nodes: [{ t: 'Casa Nova', d: 'bought ready-mix mortar' }, { t: 'Studio Habitat', d: 'bought 14 L wall paint' }] },
        { hub: 'R4' },
        { nodes: [{ t: '−10% on mortar', d: 'same product' }, { t: '−15% on paints', d: 'same category' }] },
        { nodes: [{ t: 'Drafts', d: 'newsletter and WhatsApp' }] },
        { nodes: [{ t: 'Your confirmation' }] },
        { nodes: [{ t: 'Sending', d: 'only to those who consented' }] }
      ],
      howTitle: 'How it works',
      askTitle: 'How it answers a question',
      mktTitle: 'From sale to offer',
      demoData: 'Example with the demo’s simulated data.'
    },
    ctaTitle: 'Want to see R4 Intelligence on your data?',
    ctaText: 'Tell us which software you use: together we will assess how to connect it and what R4 can do for you.',
    back: 'R4-core',
    more: 'Learn more'
  },
  de: {
    metaTitle: 'R4 Intelligence – Das intelligente Dashboard von Sodano Consulting',
    metaDesc: 'R4 Intelligence ist das intelligente Dashboard von Sodano Consulting: Es verbindet sich mit Ihrer bestehenden Software, passt sich Ihren Daten an, beantwortet Fragen zu Ihren Daten und bereitet personalisierte Marketingkampagnen vor.',
    kicker: 'Das intelligente Dashboard, das sich Ihrem Unternehmen anpasst',
    title: 'R4 Intelligence',
    lead: 'Ein Dashboard, das sich um Ihre Daten herum aufbaut. Es verbindet sich mit der Software, die Sie bereits nutzen, liest deren Daten, aktualisiert sich selbstständig und beantwortet Ihre Fragen wie ein Analyst.',
    demo: 'Demo ansehen',
    video: 'Demovideo von R4 Intelligence',
    note: 'Die Bilder auf dieser Seite stammen aus der Demo von R4 Intelligence, mit simulierten Daten.',
    integ: {
      title: 'Es verbindet sich mit Ihrer bestehenden Software',
      lead: 'R4 Intelligence ersetzt Ihre Programme nicht, es kommuniziert mit ihnen. Es liest die Daten aus Verwaltungssoftware, Kasse, E-Commerce und jeder weiteren angebundenen Software und führt sie an einem Ort zusammen.',
      points: [
        { t: 'Liest die Daten an der Quelle', d: 'Ein Extraktor sammelt Umsätze und Kosten aus der angebundenen Software und prüft auf Dubletten.' },
        { t: 'Bringt sie in Ordnung', d: 'Artikel, Kunden und Umsätze fließen in eine einzige Datenbank, geordnet und bereit für Analysen.' },
        { t: 'Aktualisiert bei jedem Verkauf', d: 'Ein Online-Verkauf über 65 € mit 51 € Kosten wird sofort zu +14 € im Saldo, ganz ohne manuelle Schritte.' }
      ],
      alt: 'Datenfluss: Verwaltungssoftware, Extraktor, MySQL-Datenbank und R4 Intelligence'
    },
    dash: {
      title: 'Das Dashboard befüllt sich selbst',
      lead: 'Sobald die Daten eintreffen, ist die Übersicht fertig: Umsatz, Bruttomarge und verkaufte Stückzahlen, im Vergleich zum Vorjahr und Monat für Monat. Für alle Standorte oder nur einen.',
      alt: 'Übersicht mit Umsatz, Bruttomarge, verkauften Stückzahlen und Monatsumsatz'
    },
    chat: {
      title: 'Fragen Sie R4',
      lead: 'Der R4-Analyst beantwortet im Chat Fragen zu Ihren Zahlen. Er erkennt Standort und Zeitraum, fragt die aus allen Quellen synchronisierten Daten ab, schließt Dubletten aus und antwortet mit Zahlen und Grafiken.',
      items: [
        { q: 'Wie viel Umsatz haben wir in Bari gemacht?', a: 'Summiert Direktverkauf, Kasse und E-Commerce des Standorts und zeigt den Anteil am Gesamtumsatz.' },
        { q: 'Welches sind unsere drei meistverkauften Produkte?', a: 'Ordnet die Artikel nach verkaufter Menge über alle Standorte.' },
        { q: 'Welche Kunden bringen den meisten Umsatz?', a: 'Sortiert die Kunden nach Umsatz, beginnend mit dem wichtigsten.' },
        { q: 'Welche Marge haben wir beim Zement?', a: 'Berechnet die Bruttomarge des Produkts und vergleicht sie mit dem Ziel.' },
        { q: 'Was bleibt vom Online-Umsatz nach den Kosten?', a: 'Zieht Ware, Versand und Gebühren vom Online-Umsatz ab und zeigt den Saldo Monat für Monat.' }
      ]
    },
    fav: {
      title: 'Wichtige Antworten bleiben griffbereit',
      lead: 'Jede Antwort lässt sich mit einem Klick in den Favoriten speichern. Gespeicherte Suchen bilden eine persönliche Übersicht und aktualisieren sich bei jeder Synchronisierung: Der E-Commerce-Saldo ändert sich, sobald ein neuer Verkauf eingeht.',
      alt: 'Meine Favoriten: fünf gespeicherte und aktualisierte Suchen'
    },
    mkt: {
      title: 'Marketing-Assistent',
      lead: 'Dasselbe Dashboard, das Ihre Umsätze kennt, bereitet auch Ihre Aktionen vor. Einfach fragen: Es erstellt Angebote per WhatsApp und E-Mail auf Basis dessen, was jeder Kunde bereits gekauft hat.',
      items: [
        { q: 'Kampagnenvorschlag', a: 'Zeigt, wie viele Kunden pro Kanal erreicht werden, nur unter den Kontakten mit Einwilligung für diesen Kanal.' },
        { q: 'Jedem Kunden sein Angebot', a: 'Passt den Rabatt an das bereits gekaufte Produkt oder dessen Kategorie an.' },
        { q: 'Für jeden Kunden ein eigener Newsletter', a: 'Dieselbe Kampagne wird für jeden zu einem passenden Newsletter mit eigenem Betreff, Text und Bild.' },
        { q: 'WhatsApp-Nachrichten in eigenen Worten anpassen', a: '„Kürze den Text und füge die Frist hinzu“: Der Entwurf wird aktualisiert und wartet auf Ihre Bestätigung.' },
        { q: 'Versand erst nach Ihrer Freigabe', a: 'Nichts geht ohne Ihr Okay raus: Sie geben die Entwürfe frei und die Kampagne wird auf allen Kanälen versendet.' }
      ]
    },
    flows: {
      how: [
        { nodes: [{ t: 'Verwaltungssoftware' }, { t: 'Kasse' }, { t: 'E-Commerce' }, { t: 'Weitere Software' }] },
        { nodes: [{ t: 'Extraktor', d: 'liest die Daten und entfernt Dubletten' }] },
        { nodes: [{ t: 'Datenbank', d: 'Artikel, Kunden und Umsätze' }] },
        { hub: 'R4' },
        { nodes: [{ t: 'Dashboard', d: 'aktualisiert sich selbst' }, { t: 'Chat', d: 'beantwortet Fragen' }] }
      ],
      ask: [
        { nodes: [{ t: '„Wie viel Umsatz haben wir in Bari gemacht?“' }] },
        { hub: 'R4', d: 'Standort: Bari · Zeitraum: 2026' },
        { nodes: [{ t: 'Direktverkauf', v: '49.421 €' }, { t: 'Kasse', v: '25.094 €' }, { t: 'E-Commerce', v: '503.895 €' }] },
        { nodes: [{ t: 'Antwort im Chat', v: '578.410 €', d: 'mit Monatsgrafik' }] }
      ],
      mkt: [
        { nodes: [{ t: 'Casa Nova', d: 'kaufte Fertigmörtel' }, { t: 'Studio Habitat', d: 'kaufte Wandfarbe 14 L' }] },
        { hub: 'R4' },
        { nodes: [{ t: '−10 % auf Mörtel', d: 'gleiches Produkt' }, { t: '−15 % auf Farben', d: 'gleiche Kategorie' }] },
        { nodes: [{ t: 'Entwürfe', d: 'Newsletter und WhatsApp' }] },
        { nodes: [{ t: 'Ihre Bestätigung' }] },
        { nodes: [{ t: 'Versand', d: 'nur an Kontakte mit Einwilligung' }] }
      ],
      howTitle: 'So funktioniert es',
      askTitle: 'So beantwortet es eine Frage',
      mktTitle: 'Vom Verkauf zum Angebot',
      demoData: 'Beispiel mit den simulierten Daten der Demo.'
    },
    ctaTitle: 'Möchten Sie R4 Intelligence mit Ihren Daten sehen?',
    ctaText: 'Erzählen Sie uns, welche Software Sie nutzen: Gemeinsam prüfen wir, wie sie angebunden wird und was R4 für Sie tun kann.',
    back: 'R4-core',
    more: 'Mehr erfahren'
  },
  nl: {
    metaTitle: 'R4 Intelligence – Het slimme dashboard van Sodano Consulting',
    metaDesc: 'R4 Intelligence is het slimme dashboard van Sodano Consulting: het koppelt met de software die u al gebruikt, past zich aan uw gegevens aan, beantwoordt vragen over uw gegevens en bereidt gepersonaliseerde marketingcampagnes voor.',
    kicker: 'Het slimme dashboard dat zich aanpast aan uw bedrijf',
    title: 'R4 Intelligence',
    lead: 'Een dashboard dat zich rond uw gegevens opbouwt. Het koppelt met de software die u al gebruikt, leest de gegevens, werkt zichzelf bij en beantwoordt uw vragen zoals een analist dat zou doen.',
    demo: 'Bekijk de demo',
    video: 'Demovideo van R4 Intelligence',
    note: 'De afbeeldingen op deze pagina komen uit de demo van R4 Intelligence, met gesimuleerde gegevens.',
    integ: {
      title: 'Het koppelt met de software die u al gebruikt',
      lead: 'R4 Intelligence vervangt uw programma’s niet, het communiceert ermee. Het leest gegevens uit beheersoftware, kassa, e-commerce en elke andere gekoppelde software en brengt ze samen op één plek.',
      points: [
        { t: 'Leest de gegevens bij de bron', d: 'Een extractor verzamelt verkopen en kosten uit de gekoppelde software en controleert op dubbelingen.' },
        { t: 'Brengt ze op orde', d: 'Artikelen, klanten en verkopen komen samen in één database, geordend en klaar voor analyse.' },
        { t: 'Werkt bij elke verkoop bij', d: 'Een online verkoop van € 65 met € 51 kosten wordt meteen +€ 14 op het saldo, zonder handmatige stappen.' }
      ],
      alt: 'Gegevensstroom: beheersoftware, extractor, MySQL-database en R4 Intelligence'
    },
    dash: {
      title: 'Het dashboard vult zichzelf',
      lead: 'Zodra de gegevens binnenkomen, staat het overzicht klaar: omzet, brutomarge en verkochte stuks, vergeleken met vorig jaar en per maand. Voor alle vestigingen of voor één.',
      alt: 'Overzicht met omzet, brutomarge, verkochte stuks en maandomzet'
    },
    chat: {
      title: 'Vraag het aan R4',
      lead: 'De R4-analist beantwoordt in de chat vragen over uw cijfers. Hij herkent vestiging en periode, raadpleegt de gegevens die uit alle bronnen zijn gesynchroniseerd, sluit dubbelingen uit en antwoordt met cijfers en grafieken.',
      items: [
        { q: 'Hoeveel omzet hebben we in Bari gedraaid?', a: 'Telt directe verkoop, kassa en e-commerce van de vestiging op en toont het aandeel in de totale omzet.' },
        { q: 'Wat zijn onze drie best verkochte producten?', a: 'Rangschikt artikelen op verkochte aantallen over alle vestigingen.' },
        { q: 'Welke klanten leveren de meeste omzet op?', a: 'Sorteert klanten op omzet, te beginnen met de belangrijkste.' },
        { q: 'Welke marge hebben we op cement?', a: 'Berekent de brutomarge van het product en vergelijkt die met het doel.' },
        { q: 'Wat blijft er van de online verkoop over na de kosten?', a: 'Trekt goederen, verzending en commissies af van de online verkoop en toont het saldo per maand.' }
      ]
    },
    fav: {
      title: 'Belangrijke antwoorden altijd binnen handbereik',
      lead: 'Elk antwoord bewaart u met één klik bij de favorieten. Opgeslagen zoekopdrachten vormen een persoonlijk overzicht en worden bij elke synchronisatie vanzelf bijgewerkt: het e-commercesaldo verandert zodra er een nieuwe verkoop binnenkomt.',
      alt: 'Mijn favorieten: vijf opgeslagen en bijgewerkte zoekopdrachten'
    },
    mkt: {
      title: 'Marketingassistent',
      lead: 'Hetzelfde dashboard dat uw verkopen kent, bereidt ook uw acties voor. Vraag het gewoon: het maakt aanbiedingen via WhatsApp en e-mail op basis van wat elke klant al heeft gekocht.',
      items: [
        { q: 'Campagnevoorstel', a: 'Toont hoeveel klanten per kanaal worden bereikt, alleen onder contacten die voor dat kanaal toestemming gaven.' },
        { q: 'Elke klant zijn eigen aanbod', a: 'Stemt de korting af op het al gekochte product of op de categorie ervan.' },
        { q: 'Een eigen nieuwsbrief voor elke klant', a: 'Dezelfde campagne wordt voor iedereen een nieuwsbrief op maat, met eigen onderwerp, tekst en afbeelding.' },
        { q: 'WhatsApp-berichten bijschaven in gewone woorden', a: '“Maak de tekst korter en voeg de einddatum toe”: het concept wordt bijgewerkt en wacht op uw bevestiging.' },
        { q: 'Pas verzonden na uw akkoord', a: 'Niets gaat de deur uit zonder uw akkoord: u keurt de concepten goed en de campagne wordt via alle kanalen verzonden.' }
      ]
    },
    flows: {
      how: [
        { nodes: [{ t: 'Beheersoftware' }, { t: 'Kassa' }, { t: 'E-commerce' }, { t: 'Andere software' }] },
        { nodes: [{ t: 'Extractor', d: 'leest de gegevens en verwijdert dubbelingen' }] },
        { nodes: [{ t: 'Database', d: 'artikelen, klanten en verkopen' }] },
        { hub: 'R4' },
        { nodes: [{ t: 'Dashboard', d: 'werkt zichzelf bij' }, { t: 'Chat', d: 'beantwoordt vragen' }] }
      ],
      ask: [
        { nodes: [{ t: '“Hoeveel omzet hebben we in Bari gedraaid?”' }] },
        { hub: 'R4', d: 'vestiging: Bari · periode: 2026' },
        { nodes: [{ t: 'Directe verkoop', v: '€ 49.421' }, { t: 'Kassa', v: '€ 25.094' }, { t: 'E-commerce', v: '€ 503.895' }] },
        { nodes: [{ t: 'Antwoord in de chat', v: '€ 578.410', d: 'met grafiek per maand' }] }
      ],
      mkt: [
        { nodes: [{ t: 'Casa Nova', d: 'kocht kant-en-klare mortel' }, { t: 'Studio Habitat', d: 'kocht muurverf 14 L' }] },
        { hub: 'R4' },
        { nodes: [{ t: '−10% op mortel', d: 'zelfde product' }, { t: '−15% op verf', d: 'zelfde categorie' }] },
        { nodes: [{ t: 'Concepten', d: 'nieuwsbrief en WhatsApp' }] },
        { nodes: [{ t: 'Uw bevestiging' }] },
        { nodes: [{ t: 'Verzending', d: 'alleen naar wie toestemming gaf' }] }
      ],
      howTitle: 'Zo werkt het',
      askTitle: 'Zo beantwoordt het een vraag',
      mktTitle: 'Van verkoop naar aanbod',
      demoData: 'Voorbeeld met de gesimuleerde gegevens van de demo.'
    },
    ctaTitle: 'R4 Intelligence op uw eigen gegevens zien?',
    ctaText: 'Vertel ons welke software u gebruikt: samen bekijken we hoe we die koppelen en wat R4 voor u kan doen.',
    back: 'R4-core',
    more: 'Meer weten'
  }
};
