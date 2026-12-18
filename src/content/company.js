/* Pagina Azienda: tappe della roadmap (dal vecchio sito sodanoconsulting.it/about-us) e team. */

/* Tappe della roadmap, nell'ordine; year è l'etichetta breve sul percorso */
export const STEPS = [
  { key: 'y2015', year: '2015' },
  { key: 'y2019', year: '2019' },
  { key: 'y2020', year: '2020' },
  { key: 'y2022', year: '2022' },
  { key: 'y2024', year: '2024' },
  { key: 'y2025a', year: '2025' },
  { key: 'y2025b', year: '2025' },
  { key: 'y2026', year: '2026' },
  { key: 'y2027', year: '2027' }
];

export const TEAM = [
  { area: 'lead', people: [{ name: 'Domenico Sodano', avatar: 'domenico', role: 'ceo' }] },
  { area: 'admin', people: [{ name: 'Maria Vilella', avatar: 'maria' }] },
  { area: 'sales', people: [{ name: 'Alessandro Cenname', avatar: 'alessandro' }, { name: 'Giovanni Carbonara', avatar: 'giovanni' }, { name: 'Angelique Meijer', avatar: 'angelique' }] },
  { area: 'marketing', people: [{ name: 'Carol Andriotta', avatar: 'carol' }] },
  { area: 'dev', people: [{ name: 'Vincenzo Tito', avatar: 'vincenzo' }, { name: 'Vittorio Soligo', avatar: 'vittorio' }] },
  { area: 'photo', people: [{ name: 'Giulio Bellino', avatar: 'giulio' }] }
];

export const COMPANY_TEXT = {
  it: {
    slug: 'azienda',
    title: 'Azienda',
    metaTitle: 'Azienda – Sodano Consulting',
    metaDesc: 'La storia di Sodano Consulting dal 2015, il team e le sedi di Valenzano (BA).',
    roadTitle: 'La nostra Roadmap',
    roadIntro: 'Scriviamo la nostra storia dal lontano giugno 2015.',
    roadEnd: 'La storia continua…',
    mapLabel: 'Percorso delle tappe', pause: 'Metti in pausa', play: 'Riprendi', replay: 'Rivedi',
    ctlBack: 'Indietro', ctlFwd: 'Avanti', ctlAuto: 'Pilota automatico', ctlHint: 'Tieni premute le frecce, anche sulla tastiera, per guidare tu la navicella.',
    steps: {
      y2015: { date: 'Giugno 2015', text: 'Domenico Sodano, appassionato da sempre di informatica e innovazione digitale, fonda l’attività: siti web, e-commerce e servizi di gestione digitale, prima in Puglia e Basilicata.' },
      y2019: { date: 'Settembre 2019', text: 'Dopo quattro anni di crescita costante arriva il marketing digitale: gestione dei social, advertising e marketing territoriale.' },
      y2020: { date: 'Aprile 2020', text: 'Nasce la partnership con Estro Group S.r.l., realtà dei servizi tecnologici nel Lazio: la rete commerciale si allarga al Lazio, con una forte presenza a Roma.' },
      y2022: { date: 'Marzo 2022', text: 'Si aggiungono reti, sistemi informatici, sviluppo software e web app su misura.' },
      y2024: { date: 'Settembre 2024', text: 'L’attività diventa Sodano Consulting S.r.l., con Domenico Sodano amministratore e socio di maggioranza, e inizia la consulenza alla Pubblica Amministrazione.' },
      y2025a: { date: 'Gennaio 2025', text: 'Dopo un investimento strategico parte l’hosting professionale su 8 server in Europa, e la rete commerciale arriva in Lombardia, con Milano al centro.' },
      y2025b: { date: 'Maggio 2025', text: 'Apertura ai mercati esteri: advertising e sviluppo software in tutta l’Unione Europea e oltre.' },
      y2026: { date: 'Settembre 2026', text: 'Sodano Consulting stringe una partnership con un’azienda olandese: un ponte verso i Paesi Bassi e il Nord Europa, per crescere insieme oltre i confini italiani.' },
      y2027: { date: 'Gennaio 2027', text: 'Si apre una nuova fase: i servizi in cloud, a cominciare dai gestionali, accessibili ovunque e sempre aggiornati.' }
    },
    teamTitle: 'Il nostro team',
    areas: { lead: 'Direzione', admin: 'Amministrazione', sales: 'Commerciale', marketing: 'Marketing', dev: 'Sviluppo', photo: 'Fotografia' },
    roles: { ceo: 'Fondatore e CEO' },
    placesTitle: 'Dove siamo',
    contactCta: 'Contattaci',
    moreCompany: 'Scopri l’azienda'
  },
  en: {
    slug: 'company',
    title: 'Company',
    metaTitle: 'Company – Sodano Consulting',
    metaDesc: 'The story of Sodano Consulting since 2015, the team and the offices in Valenzano (Bari), Italy.',
    roadTitle: 'Our roadmap',
    roadIntro: 'We have been writing our story since June 2015.',
    roadEnd: 'The story continues…',
    mapLabel: 'Path of the milestones', pause: 'Pause', play: 'Play', replay: 'Replay',
    ctlBack: 'Back', ctlFwd: 'Forward', ctlAuto: 'Autopilot', ctlHint: 'Hold the arrows, on screen or on your keyboard, to fly the ship yourself.',
    steps: {
      y2015: { date: 'June 2015', text: 'Domenico Sodano, long passionate about IT and digital innovation, founds the business: websites, e-commerce and digital management services, first in Puglia and Basilicata.' },
      y2019: { date: 'September 2019', text: 'After four years of steady growth, digital marketing arrives: social media management, advertising and territorial marketing.' },
      y2020: { date: 'April 2020', text: 'A partnership begins with Estro Group S.r.l., a technology services company in Lazio: the sales network extends to Lazio, with a strong presence in Rome.' },
      y2022: { date: 'March 2022', text: 'Networks, IT systems, software development and custom web apps are added.' },
      y2024: { date: 'September 2024', text: 'The business becomes Sodano Consulting S.r.l., with Domenico Sodano as director and majority shareholder, and starts consulting for public administrations.' },
      y2025a: { date: 'January 2025', text: 'After a strategic investment, professional hosting starts on 8 servers in Europe, and the sales network reaches Lombardy, centred on Milan.' },
      y2025b: { date: 'May 2025', text: 'Opening to foreign markets: advertising and software development across the European Union and beyond.' },
      y2026: { date: 'September 2026', text: 'Sodano Consulting enters a partnership with a Dutch company: a bridge to the Netherlands and Northern Europe, to grow together beyond Italy’s borders.' },
      y2027: { date: 'January 2027', text: 'A new chapter opens: cloud services, starting with management software, accessible anywhere and always up to date.' }
    },
    teamTitle: 'Our team',
    areas: { lead: 'Management', admin: 'Administration', sales: 'Sales', marketing: 'Marketing', dev: 'Development', photo: 'Photography' },
    roles: { ceo: 'Founder and CEO' },
    placesTitle: 'Where we are',
    contactCta: 'Contact us',
    moreCompany: 'About the company'
  },
  de: {
    slug: 'unternehmen',
    title: 'Unternehmen',
    metaTitle: 'Unternehmen – Sodano Consulting',
    metaDesc: 'Die Geschichte von Sodano Consulting seit 2015, das Team und die Standorte in Valenzano (Bari).',
    roadTitle: 'Unsere Roadmap',
    roadIntro: 'Wir schreiben unsere Geschichte seit Juni 2015.',
    roadEnd: 'Die Geschichte geht weiter…',
    mapLabel: 'Weg der Etappen', pause: 'Anhalten', play: 'Fortsetzen', replay: 'Nochmal ansehen',
    ctlBack: 'Zurück', ctlFwd: 'Vorwärts', ctlAuto: 'Autopilot', ctlHint: 'Halten Sie die Pfeile gedrückt, auf dem Bildschirm oder der Tastatur, um das Raumschiff selbst zu steuern.',
    steps: {
      y2015: { date: 'Juni 2015', text: 'Domenico Sodano, seit jeher begeistert von IT und digitaler Innovation, gründet das Unternehmen: Websites, E-Commerce und digitale Verwaltungsdienste, zuerst in Apulien und der Basilikata.' },
      y2019: { date: 'September 2019', text: 'Nach vier Jahren stetigen Wachstums kommt digitales Marketing hinzu: Social-Media-Betreuung, Werbung und Regionalmarketing.' },
      y2020: { date: 'April 2020', text: 'Partnerschaft mit Estro Group S.r.l., einem Technologiedienstleister in Latium: Das Vertriebsnetz wächst nach Latium, mit starker Präsenz in Rom.' },
      y2022: { date: 'März 2022', text: 'Netzwerke, IT-Systeme, Softwareentwicklung und maßgeschneiderte Web-Apps kommen hinzu.' },
      y2024: { date: 'September 2024', text: 'Das Unternehmen wird zur Sodano Consulting S.r.l., mit Domenico Sodano als Geschäftsführer und Mehrheitsgesellschafter, und beginnt mit der Beratung öffentlicher Verwaltungen.' },
      y2025a: { date: 'Januar 2025', text: 'Nach einer strategischen Investition startet professionelles Hosting auf 8 Servern in Europa, und das Vertriebsnetz erreicht die Lombardei, mit Mailand im Mittelpunkt.' },
      y2025b: { date: 'Mai 2025', text: 'Öffnung für ausländische Märkte: Werbung und Softwareentwicklung in der gesamten Europäischen Union und darüber hinaus.' },
      y2026: { date: 'September 2026', text: 'Sodano Consulting geht eine Partnerschaft mit einem niederländischen Unternehmen ein: eine Brücke in die Niederlande und nach Nordeuropa, um gemeinsam über Italiens Grenzen hinaus zu wachsen.' },
      y2027: { date: 'Januar 2027', text: 'Ein neues Kapitel beginnt: Cloud-Dienste, angefangen bei der Verwaltungssoftware, überall erreichbar und immer aktuell.' }
    },
    teamTitle: 'Unser Team',
    areas: { lead: 'Leitung', admin: 'Verwaltung', sales: 'Vertrieb', marketing: 'Marketing', dev: 'Entwicklung', photo: 'Fotografie' },
    roles: { ceo: 'Gründer und CEO' },
    placesTitle: 'Wo wir sind',
    contactCta: 'Kontakt aufnehmen',
    moreCompany: 'Das Unternehmen'
  },
  nl: {
    slug: 'bedrijf',
    title: 'Bedrijf',
    metaTitle: 'Bedrijf – Sodano Consulting',
    metaDesc: 'Het verhaal van Sodano Consulting sinds 2015, het team en de vestigingen in Valenzano (Bari), Italië.',
    roadTitle: 'Onze roadmap',
    roadIntro: 'We schrijven ons verhaal sinds juni 2015.',
    roadEnd: 'Het verhaal gaat verder…',
    mapLabel: 'Pad van de mijlpalen', pause: 'Pauzeren', play: 'Afspelen', replay: 'Opnieuw bekijken',
    ctlBack: 'Terug', ctlFwd: 'Vooruit', ctlAuto: 'Automatische piloot', ctlHint: 'Houd de pijlen ingedrukt, op het scherm of het toetsenbord, om het ruimteschip zelf te besturen.',
    steps: {
      y2015: { date: 'Juni 2015', text: 'Domenico Sodano, al jaren gepassioneerd door IT en digitale innovatie, richt het bedrijf op: websites, e-commerce en digitale beheerdiensten, eerst in Apulië en Basilicata.' },
      y2019: { date: 'September 2019', text: 'Na vier jaar gestage groei komt digitale marketing erbij: socialmediabeheer, advertenties en regiomarketing.' },
      y2020: { date: 'April 2020', text: 'Een partnerschap met Estro Group S.r.l., een aanbieder van technologische diensten in Lazio: het verkoopnetwerk breidt uit naar Lazio, met een sterke aanwezigheid in Rome.' },
      y2022: { date: 'Maart 2022', text: 'Netwerken, IT-systemen, softwareontwikkeling en webapps op maat komen erbij.' },
      y2024: { date: 'September 2024', text: 'Het bedrijf wordt Sodano Consulting S.r.l., met Domenico Sodano als bestuurder en meerderheidsaandeelhouder, en begint met advies aan overheden.' },
      y2025a: { date: 'Januari 2025', text: 'Na een strategische investering start professionele hosting op 8 servers in Europa, en het verkoopnetwerk bereikt Lombardije, met Milaan als middelpunt.' },
      y2025b: { date: 'Mei 2025', text: 'Opening naar buitenlandse markten: advertenties en softwareontwikkeling in de hele Europese Unie en daarbuiten.' },
      y2026: { date: 'September 2026', text: 'Sodano Consulting sluit een partnerschap met een Nederlands bedrijf: een brug naar Nederland en Noord-Europa, om samen te groeien over de Italiaanse grenzen heen.' },
      y2027: { date: 'Januari 2027', text: 'Een nieuw hoofdstuk begint: clouddiensten, te beginnen met beheersoftware, overal bereikbaar en altijd up-to-date.' }
    },
    teamTitle: 'Ons team',
    areas: { lead: 'Directie', admin: 'Administratie', sales: 'Verkoop', marketing: 'Marketing', dev: 'Ontwikkeling', photo: 'Fotografie' },
    roles: { ceo: 'Oprichter en CEO' },
    placesTitle: 'Waar we zijn',
    contactCta: 'Neem contact op',
    moreCompany: 'Over het bedrijf'
  }
};
