/* Pagina dei gestionali (r4-core): la famiglia, le versioni per settore e r4 Intelligence.
   Le funzioni AI delle singole versioni riprendono quelle descritte nelle rispettive pagine;
   r4 Intelligence è descritto dal video dimostrativo fornito da Sodano (dicembre 2026). */
export const R4_VIDEO = { src: '/assets/r4-intelligence/r4-intelligence.mp4', poster: '/assets/r4-intelligence/poster.webp', w: 1600, h: 900 };

/* per versione: kind 'ai' (funzioni AI) o 'int' (integrazioni, dove l'AI non c'è) */
const KIND = { r4parking: 'int', r4agency: 'ai', r4insurance: 'ai' };
export const kindOf = (id) => KIND[id] || 'int';

export const R4_TEXT = {
  it: {
    metaTitle: 'r4-core – Gestionali in cloud con l’intelligenza artificiale | Sodano Consulting',
    metaDesc: 'r4-core è la famiglia dei gestionali in cloud di Sodano Consulting: una versione per ogni settore, con l’intelligenza artificiale integrata, e r4 Intelligence per analizzare i dati.',
    kicker: 'r4-core',
    title: 'Gestionali in cloud, con l’AI dentro',
    lead: 'r4-core è la famiglia dei nostri gestionali: ogni versione nasce per un settore preciso, gira in cloud e porta l’intelligenza artificiale dentro il lavoro di ogni giorno, dove fa risparmiare tempo.',
    pick: 'Scegli una versione',
    ai: 'Con l’AI',
    int: 'Integrazioni',
    open: 'Scopri',
    versionsTitle: 'Una famiglia, una versione per ogni esigenza',
    versionsLead: 'Stessa base in cloud, funzioni pensate per il lavoro di ciascun settore.',
    notes: {
      r4parking: 'Prenotazioni importate in automatico da Parkos e ParkingMyCar, pagamenti online e messaggi WhatsApp.',
      r4agency: 'Sody, l’assistente AI, prepara testi e immagini dei contenuti social partendo dal briefing; un clic migliora i testi delle offerte.',
      r4insurance: 'L’AI legge i PDF di contratti e preventivi e propone i dati, indicando dove li ha trovati: l’operatore controlla e conferma.'
    },
    intel: {
      name: 'r4 Intelligence',
      short: 'Analisi e risposte con l’AI',
      kicker: 'L’analista AI dei tuoi dati',
      lead: 'r4 Intelligence riunisce i dati di gestionale, cassa ed e-commerce e li trasforma in dashboard e risposte. Basta chiedere, come a un collega.',
      video: 'Video dimostrativo di r4 Intelligence',
      points: [
        { t: 'Tutti i dati in un posto', d: 'Vendite, costi, articoli e clienti arrivano dai diversi gestionali e vengono controllati e riuniti in un unico archivio, senza doppioni.' },
        { t: 'Dashboard sempre aggiornate', d: 'Fatturato, margini e pezzi venduti per sede e per periodo, a colpo d’occhio.' },
        { t: 'Domande come a un collega', d: '«Quanto abbiamo fatturato a Bari?» L’analista riconosce sede e periodo e risponde con numeri e grafici. Le ricerche salvate si aggiornano a ogni sincronizzazione.' },
        { t: 'Offerte su misura', d: 'L’assistente marketing propone offerte in base a ciò che ogni cliente ha già acquistato e prepara la bozza del messaggio WhatsApp.' }
      ]
    },
    ctaTitle: 'Quale versione fa per te?',
    ctaText: 'Raccontaci come lavorate: ti mostriamo la versione più adatta e cosa può fare l’AI per voi.'
  },
  en: {
    metaTitle: 'r4-core – Cloud management software with artificial intelligence | Sodano Consulting',
    metaDesc: 'r4-core is Sodano Consulting’s family of cloud management software: one version for each industry, with built-in artificial intelligence, and r4 Intelligence to analyse your data.',
    kicker: 'r4-core',
    title: 'Cloud management software, with AI inside',
    lead: 'r4-core is our family of management software: each version is built for a specific industry, runs in the cloud and brings artificial intelligence into everyday work, where it saves time.',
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
      name: 'r4 Intelligence',
      short: 'AI analysis and answers',
      kicker: 'The AI analyst for your data',
      lead: 'r4 Intelligence brings together data from your management software, tills and e-commerce and turns it into dashboards and answers. Just ask, as you would a colleague.',
      video: 'r4 Intelligence demo video',
      points: [
        { t: 'All your data in one place', d: 'Sales, costs, products and customers come from different systems and are checked and combined in a single archive, without duplicates.' },
        { t: 'Always up-to-date dashboards', d: 'Revenue, margins and units sold by location and period, at a glance.' },
        { t: 'Ask as you would a colleague', d: '“How much did we invoice in Bari?” The analyst recognises location and period and answers with figures and charts. Saved searches update with every sync.' },
        { t: 'Tailored offers', d: 'The marketing assistant suggests offers based on what each customer has already bought and drafts the WhatsApp message.' }
      ]
    },
    ctaTitle: 'Which version is right for you?',
    ctaText: 'Tell us how you work: we will show you the best-fitting version and what AI can do for you.'
  },
  de: {
    metaTitle: 'r4-core – Verwaltungssoftware in der Cloud mit künstlicher Intelligenz | Sodano Consulting',
    metaDesc: 'r4-core ist die Familie der Cloud-Verwaltungssoftware von Sodano Consulting: eine Version für jede Branche, mit integrierter künstlicher Intelligenz, und r4 Intelligence zur Datenanalyse.',
    kicker: 'r4-core',
    title: 'Verwaltungssoftware in der Cloud, mit KI im Inneren',
    lead: 'r4-core ist unsere Familie von Verwaltungssoftware: Jede Version ist für eine bestimmte Branche gebaut, läuft in der Cloud und bringt künstliche Intelligenz in die tägliche Arbeit, dort wo sie Zeit spart.',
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
      name: 'r4 Intelligence',
      short: 'Analysen und Antworten mit KI',
      kicker: 'Der KI-Analyst für Ihre Daten',
      lead: 'r4 Intelligence führt die Daten aus Verwaltungssoftware, Kasse und E-Commerce zusammen und macht daraus Dashboards und Antworten. Fragen Sie einfach, wie einen Kollegen.',
      video: 'Demovideo von r4 Intelligence',
      points: [
        { t: 'Alle Daten an einem Ort', d: 'Umsätze, Kosten, Artikel und Kunden kommen aus verschiedenen Systemen und werden geprüft und ohne Dubletten in einem Archiv zusammengeführt.' },
        { t: 'Immer aktuelle Dashboards', d: 'Umsatz, Margen und verkaufte Stückzahlen nach Standort und Zeitraum auf einen Blick.' },
        { t: 'Fragen wie an einen Kollegen', d: '„Wie viel Umsatz haben wir in Bari gemacht?“ Der Analyst erkennt Standort und Zeitraum und antwortet mit Zahlen und Grafiken. Gespeicherte Suchen aktualisieren sich bei jeder Synchronisierung.' },
        { t: 'Maßgeschneiderte Angebote', d: 'Der Marketing-Assistent schlägt Angebote auf Basis der bisherigen Käufe jedes Kunden vor und entwirft die WhatsApp-Nachricht.' }
      ]
    },
    ctaTitle: 'Welche Version passt zu Ihnen?',
    ctaText: 'Erzählen Sie uns, wie Sie arbeiten: Wir zeigen Ihnen die passende Version und was KI für Sie tun kann.'
  },
  nl: {
    metaTitle: 'r4-core – Beheersoftware in de cloud met kunstmatige intelligentie | Sodano Consulting',
    metaDesc: 'r4-core is de familie cloudbeheersoftware van Sodano Consulting: een versie voor elke sector, met ingebouwde kunstmatige intelligentie, en r4 Intelligence om uw gegevens te analyseren.',
    kicker: 'r4-core',
    title: 'Beheersoftware in de cloud, met AI erin',
    lead: 'r4-core is onze familie beheersoftware: elke versie is gebouwd voor een specifieke sector, draait in de cloud en brengt kunstmatige intelligentie in het dagelijkse werk, waar het tijd bespaart.',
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
      name: 'r4 Intelligence',
      short: 'Analyses en antwoorden met AI',
      kicker: 'De AI-analist voor uw gegevens',
      lead: 'r4 Intelligence brengt de gegevens van beheersoftware, kassa en e-commerce samen en maakt er dashboards en antwoorden van. Vraag het gewoon, zoals aan een collega.',
      video: 'Demovideo van r4 Intelligence',
      points: [
        { t: 'Alle gegevens op één plek', d: 'Verkopen, kosten, artikelen en klanten komen uit verschillende systemen en worden gecontroleerd en zonder dubbelingen in één archief samengebracht.' },
        { t: 'Altijd actuele dashboards', d: 'Omzet, marges en verkochte stuks per vestiging en periode, in één oogopslag.' },
        { t: 'Vragen zoals aan een collega', d: '“Hoeveel omzet hebben we in Bari gedraaid?” De analist herkent vestiging en periode en antwoordt met cijfers en grafieken. Opgeslagen zoekopdrachten worden bij elke synchronisatie bijgewerkt.' },
        { t: 'Aanbiedingen op maat', d: 'De marketingassistent stelt aanbiedingen voor op basis van wat elke klant al heeft gekocht en maakt een concept van het WhatsApp-bericht.' }
      ]
    },
    ctaTitle: 'Welke versie past bij u?',
    ctaText: 'Vertel ons hoe u werkt: we laten u de best passende versie zien en wat AI voor u kan doen.'
  }
};
