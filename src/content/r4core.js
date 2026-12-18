/* Pagina dei gestionali (R4-core): la famiglia, le versioni per settore e R4 Intelligence.
   Le funzioni AI delle singole versioni riprendono quelle descritte nelle rispettive pagine;
   R4 Intelligence è descritto dal video dimostrativo fornito da Sodano (dicembre 2026). */
export const R4_VIDEO = { src: '/assets/r4-intelligence/r4-intelligence.mp4', poster: '/assets/r4-intelligence/poster.webp', w: 1600, h: 900 };

/* per versione: kind 'ai' (funzioni AI) o 'int' (integrazioni, dove l'AI non c'è) */
const KIND = { r4parking: 'int', r4agency: 'ai', r4insurance: 'ai' };
export const kindOf = (id) => KIND[id] || 'int';

export const R4_TEXT = {
  it: {
    metaTitle: 'R4-core – Gestionali in cloud con l’intelligenza artificiale | Sodano Consulting',
    metaDesc: 'R4-core è la famiglia dei gestionali in cloud di Sodano Consulting: una versione per ogni settore, con l’intelligenza artificiale integrata, e R4 Intelligence per analizzare i dati.',
    kicker: 'R4-core',
    title: 'Gestionali in cloud, con l’IA integrata',
    lead: 'R4-core è la famiglia dei nostri gestionali: ogni versione nasce per un settore preciso, gira in cloud e porta l’intelligenza artificiale dentro il lavoro di ogni giorno, dove fa risparmiare tempo.',
    pick: 'Scegli una versione',
    ai: 'Con l’IA',
    int: 'Integrazioni',
    open: 'Scopri',
    versionsTitle: 'Una famiglia, una versione per ogni esigenza',
    versionsLead: 'Stessa base in cloud, funzioni pensate per il lavoro di ciascun settore.',
    notes: {
      r4parking: 'Prenotazioni importate in automatico da Parkos e ParkingMyCar, pagamenti online e messaggi WhatsApp.',
      r4agency: 'Sody, l’assistente IA, prepara testi e immagini dei contenuti social partendo dal briefing; un clic migliora i testi delle offerte.',
      r4insurance: 'L’IA legge i PDF di contratti e preventivi e propone i dati, indicando dove li ha trovati: l’operatore controlla e conferma.'
    },
    intel: {
      name: 'R4 Intelligence',
      short: 'La dashboard intelligente',
      kicker: 'La dashboard che si adatta ai tuoi dati',
      lead: 'R4 Intelligence riunisce i dati di gestionale, cassa ed e-commerce e li trasforma in dashboard e risposte. Basta chiedere, come a un collega.',
      video: 'Video dimostrativo di R4 Intelligence',
      points: [
        { t: 'Tutti i dati in un posto', d: 'Vendite, costi, articoli e clienti arrivano dai diversi gestionali e vengono controllati e riuniti in un unico archivio, senza doppioni.' },
        { t: 'Dashboard sempre aggiornate', d: 'Fatturato, margini e pezzi venduti per sede e per periodo, a colpo d’occhio.' },
        { t: 'Domande come a un collega', d: '«Quanto abbiamo fatturato a Bari?» L’analista riconosce sede e periodo e risponde con numeri e grafici. Le ricerche salvate si aggiornano a ogni sincronizzazione.' },
        { t: 'Offerte su misura', d: 'L’assistente marketing propone offerte in base a ciò che ogni cliente ha già acquistato e prepara la bozza del messaggio WhatsApp.' }
      ]
    },
    custom: {
      title: 'E se serve qualcosa di diverso, lo costruiamo',
      lead: 'Le versioni di R4-core sono un punto di partenza, non un limite. Realizziamo soluzioni su misura per ogni esigenza: adattiamo moduli, flussi e integrazioni a come lavorate e, quando serve, sviluppiamo un gestionale nuovo da zero.',
      points: [
        { t: 'Partiamo da come lavorate', d: 'Analizziamo i vostri processi prima di scrivere una riga di codice, per capire cosa serve davvero.' },
        { t: 'Moduli e integrazioni su misura', d: 'Aggiungiamo le funzioni che mancano e colleghiamo il gestionale ai software che usate già.' },
        { t: 'IA dove fa risparmiare tempo', d: 'Integriamo l’intelligenza artificiale nei punti del lavoro in cui porta un vantaggio concreto.' }
      ]
    },
    ctaTitle: 'Quale versione fa per te?',
    ctaText: 'Raccontaci come lavorate: ti mostriamo la versione più adatta e cosa può fare l’IA per voi.'
  },
  en: {
    metaTitle: 'R4-core – Cloud management software with artificial intelligence | Sodano Consulting',
    metaDesc: 'R4-core is Sodano Consulting’s family of cloud management software: one version for each industry, with built-in artificial intelligence, and R4 Intelligence to analyse your data.',
    kicker: 'R4-core',
    title: 'Cloud management software, with built-in AI',
    lead: 'R4-core is our family of management software: each version is built for a specific industry, runs in the cloud and brings artificial intelligence into everyday work, where it saves time.',
    pick: 'Choose a version',
    ai: 'With AI',
    int: 'Integrations',
    open: 'Discover',
    versionsTitle: 'One family, a version for every need',
    versionsLead: 'The same cloud foundation, with features designed for the work of each industry.',
    notes: {
      r4parking: 'Bookings imported automatically from Parkos and ParkingMyCar, online payments and WhatsApp messages.',
      r4agency: 'Sody, the AI assistant, drafts text and images for social content from the brief; one click improves the wording of quotes.',
      r4insurance: 'AI reads contract and quote PDFs and suggests the data, showing where it found it: the operator checks and confirms.'
    },
    intel: {
      name: 'R4 Intelligence',
      short: 'The smart dashboard',
      kicker: 'The dashboard that adapts to your data',
      lead: 'R4 Intelligence brings together data from your management software, tills and e-commerce and turns it into dashboards and answers. Just ask, as you would a colleague.',
      video: 'R4 Intelligence demo video',
      points: [
        { t: 'All your data in one place', d: 'Sales, costs, products and customers come from different systems and are checked and combined in a single archive, without duplicates.' },
        { t: 'Always up-to-date dashboards', d: 'Revenue, margins and units sold by location and period, at a glance.' },
        { t: 'Ask as you would a colleague', d: '“How much did we invoice in Bari?” The analyst recognises location and period and answers with figures and charts. Saved searches update with every sync.' },
        { t: 'Tailored offers', d: 'The marketing assistant suggests offers based on what each customer has already bought and drafts the WhatsApp message.' }
      ]
    },
    custom: {
      title: 'And if you need something different, we build it',
      lead: 'The R4-core versions are a starting point, not a limit. We build custom solutions for every need: we adapt modules, workflows and integrations to the way you work and, when needed, develop new management software from scratch.',
      points: [
        { t: 'We start from how you work', d: 'We analyse your processes before writing a line of code, to understand what is really needed.' },
        { t: 'Custom modules and integrations', d: 'We add the missing features and connect the software to the tools you already use.' },
        { t: 'AI where it saves time', d: 'We bring artificial intelligence into the parts of your work where it makes a real difference.' }
      ]
    },
    ctaTitle: 'Which version is right for you?',
    ctaText: 'Tell us how you work: we will show you the best-fitting version and what AI can do for you.'
  },
  de: {
    metaTitle: 'R4-core – Verwaltungssoftware in der Cloud mit künstlicher Intelligenz | Sodano Consulting',
    metaDesc: 'R4-core ist die Familie der Cloud-Verwaltungssoftware von Sodano Consulting: eine Version für jede Branche, mit integrierter künstlicher Intelligenz, und R4 Intelligence zur Datenanalyse.',
    kicker: 'R4-core',
    title: 'Verwaltungssoftware in der Cloud, mit integrierter KI',
    lead: 'R4-core ist unsere Familie von Verwaltungssoftware: Jede Version ist für eine bestimmte Branche gebaut, läuft in der Cloud und bringt künstliche Intelligenz in die tägliche Arbeit, dort wo sie Zeit spart.',
    pick: 'Version wählen',
    ai: 'Mit KI',
    int: 'Integrationen',
    open: 'Mehr erfahren',
    versionsTitle: 'Eine Familie, eine Version für jeden Bedarf',
    versionsLead: 'Dieselbe Cloud-Basis, mit Funktionen für die Arbeit der jeweiligen Branche.',
    notes: {
      r4parking: 'Buchungen werden automatisch aus Parkos und ParkingMyCar importiert, dazu Online-Zahlungen und WhatsApp-Nachrichten.',
      r4agency: 'Sody, der KI-Assistent, erstellt Texte und Bilder für Social-Media-Inhalte aus dem Briefing; ein Klick verbessert die Texte der Angebote.',
      r4insurance: 'Die KI liest PDF-Verträge und Angebote und schlägt die Daten vor, mit Angabe der Fundstelle: Der Bearbeiter prüft und bestätigt.'
    },
    intel: {
      name: 'R4 Intelligence',
      short: 'Das intelligente Dashboard',
      kicker: 'Das Dashboard, das sich Ihren Daten anpasst',
      lead: 'R4 Intelligence führt die Daten aus Verwaltungssoftware, Kasse und E-Commerce zusammen und macht daraus Dashboards und Antworten. Fragen Sie einfach, wie einen Kollegen.',
      video: 'Demovideo von R4 Intelligence',
      points: [
        { t: 'Alle Daten an einem Ort', d: 'Umsätze, Kosten, Artikel und Kunden kommen aus verschiedenen Systemen und werden geprüft und ohne Dubletten in einem Archiv zusammengeführt.' },
        { t: 'Immer aktuelle Dashboards', d: 'Umsatz, Margen und verkaufte Stückzahlen nach Standort und Zeitraum auf einen Blick.' },
        { t: 'Fragen wie an einen Kollegen', d: '„Wie viel Umsatz haben wir in Bari gemacht?“ Der Analyst erkennt Standort und Zeitraum und antwortet mit Zahlen und Grafiken. Gespeicherte Suchen aktualisieren sich bei jeder Synchronisierung.' },
        { t: 'Maßgeschneiderte Angebote', d: 'Der Marketing-Assistent schlägt Angebote auf Basis der bisherigen Käufe jedes Kunden vor und entwirft die WhatsApp-Nachricht.' }
      ]
    },
    custom: {
      title: 'Und wenn Sie etwas anderes brauchen, bauen wir es',
      lead: 'Die R4-core-Versionen sind ein Ausgangspunkt, keine Grenze. Wir entwickeln maßgeschneiderte Lösungen für jeden Bedarf: Wir passen Module, Abläufe und Integrationen an Ihre Arbeitsweise an und entwickeln bei Bedarf eine neue Verwaltungssoftware von Grund auf.',
      points: [
        { t: 'Wir beginnen bei Ihrer Arbeitsweise', d: 'Wir analysieren Ihre Prozesse, bevor wir eine Zeile Code schreiben, um zu verstehen, was wirklich gebraucht wird.' },
        { t: 'Maßgeschneiderte Module und Integrationen', d: 'Wir ergänzen fehlende Funktionen und verbinden die Software mit den Werkzeugen, die Sie bereits nutzen.' },
        { t: 'KI dort, wo sie Zeit spart', d: 'Wir bringen künstliche Intelligenz an die Stellen Ihrer Arbeit, an denen sie einen echten Vorteil bringt.' }
      ]
    },
    ctaTitle: 'Welche Version passt zu Ihnen?',
    ctaText: 'Erzählen Sie uns, wie Sie arbeiten: Wir zeigen Ihnen die passende Version und was KI für Sie tun kann.'
  },
  nl: {
    metaTitle: 'R4-core – Beheersoftware in de cloud met kunstmatige intelligentie | Sodano Consulting',
    metaDesc: 'R4-core is de familie cloudbeheersoftware van Sodano Consulting: een versie voor elke sector, met ingebouwde kunstmatige intelligentie, en R4 Intelligence om uw gegevens te analyseren.',
    kicker: 'R4-core',
    title: 'Beheersoftware in de cloud, met geïntegreerde AI',
    lead: 'R4-core is onze familie beheersoftware: elke versie is gebouwd voor een specifieke sector, draait in de cloud en brengt kunstmatige intelligentie in het dagelijkse werk, waar het tijd bespaart.',
    pick: 'Kies een versie',
    ai: 'Met AI',
    int: 'Integraties',
    open: 'Bekijk',
    versionsTitle: 'Eén familie, een versie voor elke behoefte',
    versionsLead: 'Dezelfde cloudbasis, met functies voor het werk van elke sector.',
    notes: {
      r4parking: 'Boekingen automatisch geïmporteerd uit Parkos en ParkingMyCar, online betalingen en WhatsApp-berichten.',
      r4agency: 'Sody, de AI-assistent, maakt teksten en afbeeldingen voor socialmediacontent op basis van de briefing; één klik verbetert de teksten van offertes.',
      r4insurance: 'AI leest pdf’s van contracten en offertes en stelt de gegevens voor, met de plek waar ze staan: de medewerker controleert en bevestigt.'
    },
    intel: {
      name: 'R4 Intelligence',
      short: 'Het slimme dashboard',
      kicker: 'Het dashboard dat zich aanpast aan uw gegevens',
      lead: 'R4 Intelligence brengt de gegevens van beheersoftware, kassa en e-commerce samen en maakt er dashboards en antwoorden van. Vraag het gewoon, zoals aan een collega.',
      video: 'Demovideo van R4 Intelligence',
      points: [
        { t: 'Alle gegevens op één plek', d: 'Verkopen, kosten, artikelen en klanten komen uit verschillende systemen en worden gecontroleerd en zonder dubbelingen in één archief samengebracht.' },
        { t: 'Altijd actuele dashboards', d: 'Omzet, marges en verkochte stuks per vestiging en periode, in één oogopslag.' },
        { t: 'Vragen zoals aan een collega', d: '“Hoeveel omzet hebben we in Bari gedraaid?” De analist herkent vestiging en periode en antwoordt met cijfers en grafieken. Opgeslagen zoekopdrachten worden bij elke synchronisatie bijgewerkt.' },
        { t: 'Aanbiedingen op maat', d: 'De marketingassistent stelt aanbiedingen voor op basis van wat elke klant al heeft gekocht en maakt een concept van het WhatsApp-bericht.' }
      ]
    },
    custom: {
      title: 'En als u iets anders nodig hebt, bouwen we het',
      lead: 'De R4-core-versies zijn een startpunt, geen grens. We bouwen maatwerkoplossingen voor elke behoefte: we passen modules, werkstromen en koppelingen aan uw manier van werken aan en ontwikkelen zo nodig nieuwe beheersoftware vanaf nul.',
      points: [
        { t: 'We beginnen bij hoe u werkt', d: 'We analyseren uw processen voordat we een regel code schrijven, om te begrijpen wat echt nodig is.' },
        { t: 'Modules en koppelingen op maat', d: 'We voegen ontbrekende functies toe en koppelen de software aan de tools die u al gebruikt.' },
        { t: 'AI waar het tijd bespaart', d: 'We brengen kunstmatige intelligentie in de delen van uw werk waar het echt verschil maakt.' }
      ]
    },
    ctaTitle: 'Welke versie past bij u?',
    ctaText: 'Vertel ons hoe u werkt: we laten u de best passende versie zien en wat AI voor u kan doen.'
  }
};
