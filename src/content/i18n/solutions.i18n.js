/* r4-Parking, r4-Agency e r4-Insurance – testi in inglese, tedesco e olandese. Immagini e struttura vengono dalla versione italiana
   (vedi translateSolution in ../solutions.js): qui ci sono solo i testi, compresi i testi alternativi. */
export default {
  r4parking: {
    en: {
      slug: 'r4-parking',
      metaTitle: 'r4-Parking – Cloud management software for airport parking, garages and shuttles',
      metaDesc: 'Cloud-based SaaS management software for airport parking, garages and shuttles: bookings, availability, customers, subscriptions, shuttle planning, sales channels and e-invoicing.',
      tagline: 'Cloud management software for airport parking, garages and shuttles',
      lead: 'Bookings, availability, customers, check-ins and check-outs, subscriptions, shuttles, payments and documents in a single cloud-based system, designed for the daily work of anyone running a car park.',
      heroAlt: 'r4-Parking dashboard with occupancy, today’s movements and booking channels',
      audience: {
        title: 'Who it is for',
        text: [
          'r4-Parking is designed for car parks and garages, especially those offering parking and a shuttle to the airport. Staff work on the selected car park: they check the day’s schedule, update bookings and follow the status of services.',
          'One account can include several car parks with shared users and customer records, or separate facilities with dedicated access: anyone working across facilities switches between them with a selector. It is SaaS software: it runs in the cloud and is used in the browser, with nothing to install.'
        ]
      },
      tour: [
        { title: 'Bookings and vehicle movements', text: 'Bookings come from manual entry, the online form or connected portals. Each record brings together customer, number plate, dates, passengers, flight, amount and status; staff record check-ins and check-outs, filter by period, channel and service, and export to Excel.', shotAlt: 'Booking list with filters by period, channel and status' },
        { title: 'Availability and calendar', text: 'Capacity is organised by car park and category and takes into account bookings, reserved quotas, subscriptions and temporary blocks. The calendar shows occupancy by day, week or month, with lists of arrivals and departures to prepare the work.', shotAlt: 'Car park occupancy calendar' },
        { title: 'Bookings from your website, with Car valet and washing', text: 'Each car park has its own public booking form: customers choose the service, standard parking or Car valet, add interior, exterior or full washing, check availability and see the price before confirming. Payment can be made online or on site.', shotAlt: 'Online booking form of the car park', extraAlt: 'Choice of Car valet service and washing' },
        { title: 'Shuttle planning', text: 'The shuttle plan lists the day’s trips in time order. Starting from bookings and the number of passengers, the system proposes trips; staff manage vehicles, seats and passengers and update trip status, from their phone too.', shotAlt: 'Shuttle plan with the day’s trips and passengers', extraAlt: 'Shuttle plan on a smartphone' },
        { title: 'Garage and subscriptions', text: 'Monthly subscriptions, daily stays and subscriber entries: contracts bring together customer, vehicle, rate, period and reserved spaces, with payments and refunds. Garage rates include configurable billing units, minimums and grace periods.', shotAlt: 'Garage management with stays and subscriptions' },
        { title: 'Analysis by period and channel', text: 'Volumes, cancellations, average price and booking value by period and sales channel, with monthly comparisons and yearly trends. Alerts flag operational and availability issues to check.', shotAlt: 'Booking analysis by period and channel' }
      ],
      moreTitle: 'And also',
      more: [
        { t: 'Customers and history', d: 'Individuals and companies with contact details, billing data and several number plates, duplicate detection and a full history of operations.' },
        { t: 'Configurable rates', d: 'Space categories, capacity and booking rates managed from the panel.' },
        { t: 'E-invoicing', d: 'Documents prepared from bookings, archive, statuses and XML files.' },
        { t: 'Tickets and printing', d: 'Collection tickets in A4, A6, label or custom format, with logo and text.' },
        { t: 'Review invitations', d: 'WhatsApp invitation to leave a Google review after the vehicle leaves, with management of customer consent.' },
        { t: 'Users, roles and activity log', d: 'Staff access with different roles per facility and an operations log for administrators.' }
      ],
      integrations: {
        title: 'Channels and integrations',
        text: [
          'r4-Parking connects to the main airport parking booking portals: bookings are imported automatically, matched to the car park’s categories and kept aligned with scheduled synchronisations. Manual corrections made by staff are preserved.',
          'Online payments, e-invoicing and WhatsApp messages are activated according to the services each car park chooses.'
        ],
        groups: [
          { group: 'Booking portals', items: 'Parkos, ParkingMyCar' },
          { group: 'Payments', items: 'Stripe, PayPal and payment on site' },
          { group: 'WhatsApp reviews', items: 'Twilio' }
        ]
      },
      devices: {
        title: 'On smartphones too',
        text: 'Menus, forms and tables adapt to computers, tablets and smartphones: staff check the schedule and update bookings wherever they are. The interface is available in Italian, English and Dutch.',
        shotAlts: ['r4-Parking dashboard on a smartphone', 'Bookings on a smartphone']
      },
      screenshotsNote: 'Demo screenshots with sample data.',
      faq: [
        { q: 'Do we need to install anything?', a: 'No: r4-Parking runs in the browser, on computers, tablets and smartphones.' },
        { q: 'Can we manage several car parks?', a: 'Yes. One account can include several car parks with shared users and customer records; anyone with access to several facilities switches between them with a selector.' },
        { q: 'Does it connect to booking portals?', a: 'Yes, with Parkos and ParkingMyCar. Bookings are imported and synchronised automatically; activation depends on enablement with each portal.' },
        { q: 'Can customers book from our website?', a: 'Yes: each car park has a public booking form with availability check and price before confirmation, and can accept payments online or on site.' },
        { q: 'Which languages is it available in?', a: 'The interface is available in Italian, English and Dutch.' }
      ]
    },
    de: {
      slug: 'r4-parking',
      metaTitle: 'r4-Parking – Cloud-Verwaltungssoftware für Flughafenparkplätze, Garagen und Shuttles',
      metaDesc: 'SaaS-Verwaltungssoftware in der Cloud für Flughafenparkplätze, Garagen und Shuttles: Buchungen, Verfügbarkeit, Kunden, Abonnements, Shuttleplanung, Vertriebskanäle und E-Rechnungen.',
      tagline: 'Cloud-Verwaltungssoftware für Flughafenparkplätze, Garagen und Shuttles',
      lead: 'Buchungen, Verfügbarkeit, Kunden, Ein- und Ausfahrten, Abonnements, Shuttles, Zahlungen und Dokumente in einer einzigen Cloud-Software – gemacht für den Arbeitsalltag eines Parkplatzbetreibers.',
      heroAlt: 'Dashboard von r4-Parking mit Belegung, Bewegungen des Tages und Buchungskanälen',
      audience: {
        title: 'Für wen es ist',
        text: [
          'r4-Parking ist für Parkplätze und Garagen gedacht, besonders für Anbieter von Parken mit Shuttle zum Flughafen. Das Personal arbeitet auf dem ausgewählten Parkplatz: Es sieht den Tagesplan, aktualisiert Buchungen und verfolgt den Stand der Leistungen.',
          'Eine Verwaltung kann mehrere Parkplätze mit gemeinsamen Benutzern und Kundendaten umfassen oder getrennte Standorte mit eigenen Zugängen: Wer an mehreren Standorten arbeitet, wechselt über eine Auswahl. Als SaaS-Software läuft es in der Cloud und wird im Browser genutzt, ohne Installation.'
        ]
      },
      tour: [
        { title: 'Buchungen und Fahrzeugbewegungen', text: 'Buchungen kommen aus manueller Eingabe, dem Online-Formular oder angebundenen Portalen. Jeder Vorgang vereint Kunde, Kennzeichen, Daten, Personen, Flug, Betrag und Status; das Personal erfasst Ein- und Ausfahrten, filtert nach Zeitraum, Kanal und Leistung und exportiert nach Excel.', shotAlt: 'Buchungsliste mit Filtern nach Zeitraum, Kanal und Status' },
        { title: 'Verfügbarkeit und Kalender', text: 'Die Kapazität ist nach Parkplatz und Kategorie organisiert und berücksichtigt Buchungen, reservierte Kontingente, Abonnements und zeitweise Sperren. Der Kalender zeigt die Belegung nach Tag, Woche oder Monat, mit Listen der Ein- und Ausfahrten zur Vorbereitung der Arbeit.', shotAlt: 'Belegungskalender des Parkplatzes' },
        { title: 'Buchungen über die Website, mit Car Valet und Wäsche', text: 'Jeder Parkplatz hat ein eigenes öffentliches Buchungsformular: Der Kunde wählt die Leistung, Standardparken oder Car Valet, ergänzt Innen-, Außen- oder Komplettwäsche, prüft die Verfügbarkeit und sieht den Preis vor der Bestätigung. Bezahlt wird online oder vor Ort.', shotAlt: 'Online-Buchungsformular des Parkplatzes', extraAlt: 'Auswahl von Car Valet und Wäsche' },
        { title: 'Shuttleplanung', text: 'Der Shuttleplan listet die Fahrten des Tages nach Uhrzeit. Aus Buchungen und Personenzahl schlägt das System Fahrten vor; das Personal verwaltet Fahrzeuge, Plätze und Fahrgäste und aktualisiert den Status der Fahrten, auch vom Smartphone.', shotAlt: 'Shuttleplan mit Fahrten und Fahrgästen des Tages', extraAlt: 'Shuttleplan auf dem Smartphone' },
        { title: 'Garage und Abonnements', text: 'Monatsabonnements, Tagesaufenthalte und Einfahrten der Abonnenten: Verträge vereinen Kunde, Fahrzeug, Tarif, Zeitraum und reservierte Plätze, mit Zahlungen und Stornos. Die Garagentarife haben konfigurierbare Abrechnungseinheiten, Mindestbeträge und Toleranzen.', shotAlt: 'Garagenverwaltung mit Aufenthalten und Abonnements' },
        { title: 'Analysen nach Zeitraum und Kanal', text: 'Volumen, Stornierungen, Durchschnittspreis und Buchungswert nach Zeitraum und Vertriebskanal, mit Monatsvergleichen und Jahresverlauf. Hinweise melden betriebliche und verfügbarkeitsbezogene Punkte, die zu prüfen sind.', shotAlt: 'Buchungsanalyse nach Zeitraum und Kanal' }
      ],
      moreTitle: 'Außerdem',
      more: [
        { t: 'Kunden und Historie', d: 'Privat- und Firmenkunden mit Kontaktdaten, Rechnungsdaten und mehreren Kennzeichen, Dublettenerkennung und vollständiger Vorgangshistorie.' },
        { t: 'Konfigurierbare Tarife', d: 'Stellplatzkategorien, Kapazität und Buchungstarife, verwaltet im Panel.' },
        { t: 'E-Rechnungen', d: 'Aus Buchungen erstellte Dokumente, Archiv, Status und XML-Dateien.' },
        { t: 'Tickets und Druck', d: 'Abholtickets in A4, A6, als Etikett oder im eigenen Format, mit Logo und Texten.' },
        { t: 'Einladungen zu Bewertungen', d: 'Einladung per WhatsApp zu einer Google-Bewertung nach der Ausfahrt, mit Verwaltung der Kundeneinwilligung.' },
        { t: 'Benutzer, Rollen und Aktivitätsprotokoll', d: 'Zugänge für das Personal mit unterschiedlichen Rollen je Standort und Protokoll der Vorgänge für Administratoren.' }
      ],
      integrations: {
        title: 'Kanäle und Integrationen',
        text: [
          'r4-Parking verbindet sich mit den wichtigsten Buchungsportalen für Flughafenparken: Buchungen werden automatisch importiert, den Kategorien des Parkplatzes zugeordnet und durch geplante Synchronisationen aktuell gehalten. Manuelle Korrekturen des Personals bleiben erhalten.',
          'Online-Zahlungen, E-Rechnungen und WhatsApp-Nachrichten werden je nach den Diensten aktiviert, die jeder Parkplatz wählt.'
        ],
        groups: [
          { group: 'Buchungsportale', items: 'Parkos, ParkingMyCar' },
          { group: 'Zahlungen', items: 'Stripe, PayPal und Zahlung vor Ort' },
          { group: 'Bewertungen per WhatsApp', items: 'Twilio' }
        ]
      },
      devices: {
        title: 'Auch auf dem Smartphone',
        text: 'Menüs, Formulare und Tabellen passen sich an Computer, Tablet und Smartphone an: Das Personal sieht den Plan und aktualisiert Buchungen, wo immer es ist. Die Oberfläche ist auf Italienisch, Englisch und Niederländisch verfügbar.',
        shotAlts: ['Dashboard von r4-Parking auf dem Smartphone', 'Buchungen auf dem Smartphone']
      },
      screenshotsNote: 'Demo-Screenshots mit Beispieldaten.',
      faq: [
        { q: 'Muss man etwas installieren?', a: 'Nein: r4-Parking läuft im Browser, auf Computer, Tablet und Smartphone.' },
        { q: 'Lassen sich mehrere Parkplätze verwalten?', a: 'Ja. Eine Verwaltung kann mehrere Parkplätze mit gemeinsamen Benutzern und Kundendaten umfassen; wer Zugang zu mehreren Standorten hat, wechselt über eine Auswahl.' },
        { q: 'Ist es mit Buchungsportalen verbunden?', a: 'Ja, mit Parkos und ParkingMyCar. Buchungen werden automatisch importiert und synchronisiert; die Aktivierung hängt von der Freischaltung beim jeweiligen Portal ab.' },
        { q: 'Können Kunden über unsere Website buchen?', a: 'Ja: Jeder Parkplatz hat ein öffentliches Buchungsformular mit Verfügbarkeitsprüfung und Preis vor der Bestätigung und kann Zahlungen online oder vor Ort annehmen.' },
        { q: 'In welchen Sprachen ist es verfügbar?', a: 'Die Oberfläche ist auf Italienisch, Englisch und Niederländisch verfügbar.' }
      ]
    },
    nl: {
      slug: 'r4-parking',
      metaTitle: 'r4-Parking – Beheersoftware in de cloud voor luchthavenparkeren, garages en shuttles',
      metaDesc: 'SaaS-beheersoftware in de cloud voor luchthavenparkeren, garages en shuttles: reserveringen, beschikbaarheid, klanten, abonnementen, shuttleplanning, verkoopkanalen en e-facturatie.',
      tagline: 'Beheersoftware in de cloud voor luchthavenparkeren, garages en shuttles',
      lead: 'Reserveringen, beschikbaarheid, klanten, in- en uitrijden, abonnementen, shuttles, betalingen en documenten in één cloudomgeving, gemaakt voor het dagelijkse werk van wie een parkeerterrein beheert.',
      heroAlt: 'Dashboard van r4-Parking met bezetting, bewegingen van de dag en boekingskanalen',
      audience: {
        title: 'Voor wie',
        text: [
          'r4-Parking is bedoeld voor parkeerterreinen en garages, vooral voor wie parkeren met een shuttle naar de luchthaven aanbiedt. Medewerkers werken op het geselecteerde parkeerterrein: ze bekijken de dagplanning, werken reserveringen bij en volgen de status van de diensten.',
          'Eén beheeromgeving kan meerdere parkeerterreinen met gedeelde gebruikers en klantgegevens bevatten, of aparte locaties met eigen toegang: wie op meerdere locaties werkt, wisselt via een keuzemenu. Als SaaS-software draait het in de cloud en werkt het in de browser, zonder installatie.'
        ]
      },
      tour: [
        { title: 'Reserveringen en voertuigbewegingen', text: 'Reserveringen komen binnen via handmatige invoer, het online formulier of gekoppelde portals. Elk dossier bundelt klant, kenteken, data, personen, vlucht, bedrag en status; medewerkers registreren in- en uitrijden, filteren op periode, kanaal en dienst en exporteren naar Excel.', shotAlt: 'Overzicht van reserveringen met filters op periode, kanaal en status' },
        { title: 'Beschikbaarheid en kalender', text: 'De capaciteit is ingedeeld per parkeerterrein en categorie en houdt rekening met reserveringen, gereserveerde quota, abonnementen en tijdelijke blokkades. De kalender toont de bezetting per dag, week of maand, met lijsten van aankomsten en vertrekken om het werk voor te bereiden.', shotAlt: 'Bezettingskalender van het parkeerterrein' },
        { title: 'Reserveren via uw website, met Car valet en wasbeurt', text: 'Elk parkeerterrein heeft een eigen openbaar reserveringsformulier: de klant kiest de dienst, standaard parkeren of Car valet, voegt een binnen-, buiten- of complete wasbeurt toe, controleert de beschikbaarheid en ziet de prijs vóór bevestiging. Betalen kan online of ter plaatse.', shotAlt: 'Online reserveringsformulier van het parkeerterrein', extraAlt: 'Keuze van Car valet en wasbeurt' },
        { title: 'Shuttleplanning', text: 'De shuttleplanning toont de ritten van de dag op tijdsvolgorde. Op basis van reserveringen en aantal personen stelt het systeem ritten voor; medewerkers beheren voertuigen, plaatsen en passagiers en werken de status van de ritten bij, ook vanaf de telefoon.', shotAlt: 'Shuttleplanning met ritten en passagiers van de dag', extraAlt: 'Shuttleplanning op een smartphone' },
        { title: 'Garage en abonnementen', text: 'Maandabonnementen, dagparkeren en inritten van abonnees: contracten bundelen klant, voertuig, tarief, periode en gereserveerde plaatsen, met betalingen en terugboekingen. De garagetarieven hebben instelbare rekeneenheden, minimumbedragen en tolerantietijden.', shotAlt: 'Garagebeheer met parkeerduur en abonnementen' },
        { title: 'Analyse per periode en kanaal', text: 'Volumes, annuleringen, gemiddelde prijs en waarde van reserveringen per periode en verkoopkanaal, met maandvergelijkingen en jaarverloop. Meldingen wijzen op operationele en beschikbaarheidspunten om te controleren.', shotAlt: 'Analyse van reserveringen per periode en kanaal' }
      ],
      moreTitle: 'En verder',
      more: [
        { t: 'Klanten en historie', d: 'Particulieren en bedrijven met contactgegevens, factuurgegevens en meerdere kentekens, signalering van dubbelingen en volledige historie van handelingen.' },
        { t: 'Instelbare tarieven', d: 'Plaatscategorieën, capaciteit en reserveringstarieven, beheerd vanuit het paneel.' },
        { t: 'E-facturatie', d: 'Documenten opgesteld vanuit reserveringen, archief, statussen en XML-bestanden.' },
        { t: 'Tickets en afdrukken', d: 'Ophaaltickets in A4, A6, als etiket of in eigen formaat, met logo en teksten.' },
        { t: 'Uitnodigingen voor reviews', d: 'Uitnodiging via WhatsApp voor een Google-review na het uitrijden, met beheer van de toestemming van de klant.' },
        { t: 'Gebruikers, rollen en activiteitenlog', d: 'Toegang voor medewerkers met verschillende rollen per locatie en een log van handelingen voor beheerders.' }
      ],
      integrations: {
        title: 'Kanalen en koppelingen',
        text: [
          'r4-Parking koppelt met de belangrijkste boekingsportals voor luchthavenparkeren: reserveringen worden automatisch geïmporteerd, aan de categorieën van het parkeerterrein gekoppeld en actueel gehouden met geplande synchronisaties. Handmatige correcties van medewerkers blijven behouden.',
          'Online betalingen, e-facturatie en WhatsApp-berichten worden geactiveerd afhankelijk van de diensten die elk parkeerterrein kiest.'
        ],
        groups: [
          { group: 'Boekingsportals', items: 'Parkos, ParkingMyCar' },
          { group: 'Betalingen', items: 'Stripe, PayPal en betalen ter plaatse' },
          { group: 'Reviews via WhatsApp', items: 'Twilio' }
        ]
      },
      devices: {
        title: 'Ook op de smartphone',
        text: 'Menu’s, formulieren en tabellen passen zich aan computer, tablet en smartphone aan: medewerkers bekijken de planning en werken reserveringen bij waar ze ook zijn. De interface is beschikbaar in het Italiaans, Engels en Nederlands.',
        shotAlts: ['Dashboard van r4-Parking op een smartphone', 'Reserveringen op een smartphone']
      },
      screenshotsNote: 'Demoschermen met voorbeeldgegevens.',
      faq: [
        { q: 'Moet er iets geïnstalleerd worden?', a: 'Nee: r4-Parking werkt in de browser, op computer, tablet en smartphone.' },
        { q: 'Kunnen we meerdere parkeerterreinen beheren?', a: 'Ja. Eén beheeromgeving kan meerdere parkeerterreinen met gedeelde gebruikers en klantgegevens bevatten; wie toegang heeft tot meerdere locaties wisselt via een keuzemenu.' },
        { q: 'Is het gekoppeld aan boekingsportals?', a: 'Ja, aan Parkos en ParkingMyCar. Reserveringen worden automatisch geïmporteerd en gesynchroniseerd; de activering hangt af van de inschakeling bij elk portal.' },
        { q: 'Kunnen klanten via onze website reserveren?', a: 'Ja: elk parkeerterrein heeft een openbaar reserveringsformulier met beschikbaarheidscontrole en prijs vóór bevestiging, en kan online of ter plaatse betalingen ontvangen.' },
        { q: 'In welke talen is het beschikbaar?', a: 'De interface is beschikbaar in het Italiaans, Engels en Nederlands.' }
      ]
    }
  },
  r4agency: {
    en: {
      slug: 'r4-agency',
      metaTitle: 'r4-Agency – Management software for communication and marketing agencies',
      metaDesc: 'Management software for communication agencies: clients, projects, tasks, tickets, calendar, social campaigns with AI-generated content, editorial plan, quotes, invoices and hosting.',
      tagline: 'Management software for communication and marketing agencies',
      lead: 'Clients, projects, tasks, tickets, calendar, social campaigns, quotes and invoices in a single system, with an AI assistant that drafts text and images for social content. Designed to coordinate the daily work of an agency and its team.',
      heroAlt: 'r4-Agency dashboard with financial and operational trends',
      audience: {
        title: 'Who it is for',
        text: [
          'r4-Agency is designed for communication, marketing and web development agencies that handle several clients and projects at once. Administration, marketing, developers, designers and photographers work in the same environment, each on the projects they are assigned to.',
          'Each role sees what it needs: administration follows invoices, payments and expenses, marketing follows campaigns and content, the technical team follows tasks, tickets and hosting. It runs in the browser, with nothing to install.'
        ]
      },
      tour: [
        { title: 'Tasks and work progress', text: 'Tasks have an owner, priority, due date, checklist and internal comments, and can be followed as a list or on a Kanban board by status. Notifications flag assignments and deadlines.', shotAlt: 'Kanban board of tasks by status' },
        { title: 'Tickets and client requests', text: 'Requests, issues and changes become tickets with a code, priority, department and status. A dedicated bell counts new tickets, separate from personal notifications.', shotAlt: 'Ticket list with priority, client and status' },
        { title: 'Shared calendar', text: 'Team meetings, deliveries and appointments in weekly or daily view, filtered by department. Confirmed photo shoots automatically create the calendar event and the related task.', shotAlt: 'Weekly calendar of team events' },
        { title: 'Campaigns and social content', text: 'Each campaign collects period, posts, stories and reels with versions, media, comments and status. Sody, the system’s AI assistant, generates the text and image of each piece from the brief, the client’s logo and business description; you can regenerate everything, only the text or only the image, and every version is kept. Clients can review and approve each piece of content through a private link, without accessing the system.', shotAlt: 'Campaign with scheduled content and its status' },
        { title: 'Editorial plan', text: 'The editorial calendar shows the month’s publications by client, campaign and platform, so you can see at a glance what goes out and when.', shotAlt: 'Monthly editorial calendar of publications' },
        { title: 'Quotes', text: 'Client quotes have line items, amounts, revisions and status, from draft to acceptance, with the PDF ready to send. Recurring items can be saved and reused. “Improve texts with AI” suggests a revision of descriptions and summaries, compared with the original before you apply it: prices, quantities and terms are neither sent nor changed.', shotAlt: 'List of quotes with amount and status' },
        { title: 'Invoices, payments and due dates', text: 'Invoices with line items, VAT, payments and due dates, with totals calculated from the lines. The system prepares the XML file of the Italian e-invoice and tracks its outcomes.', shotAlt: 'Invoices with amounts outstanding and payment status' },
        { title: 'Financial summary', text: 'Revenue, payments received, amounts outstanding and expenses by period, with the list of clients who still have to pay and the trend over time.', shotAlt: 'Financial summary with revenue, payments and clients to collect from' }
      ],
      moreTitle: 'And also',
      more: [
        { t: 'Clients and projects', d: 'Client records with tax data, contacts and contact person; projects with an assigned team and visibility limited to the people working on them.' },
        { t: 'Client messages in chat', d: 'Comments, approvals and change requests sent by clients through the chat assistant land on the matching post or ticket, and replies written in tickets go back to the client.' },
        { t: 'Photo shoots', d: 'Request with proposed dates, photographer’s answer, client confirmation recorded by marketing and event created in the calendar.' },
        { t: 'Hosting and domains', d: 'Services, domains, renewals and technical work per client, with credentials stored encrypted.' },
        { t: 'Expenses', d: 'Expense records that feed into the financial summary.' },
        { t: 'Roles and activity log', d: 'Roles for administration, marketing, development, design and photography; the operations log is reserved for administrators.' }
      ],
      integrations: {
        title: 'Integrations',
        text: [
          'r4-Agency can create each client’s photo and video folders on Nextcloud. Sody’s content generation and the chat assistant run through n8n workflows; the revision of quote texts uses OpenAI.',
          'Publishing to Facebook, Instagram and TikTok and sending e-invoices through Aruba are built in: activation requires credentials and testing with each service.'
        ],
        groups: [
          { group: 'File storage', items: 'Nextcloud' },
          { group: 'Automation', items: 'n8n' },
          { group: 'Artificial intelligence', items: 'OpenAI' },
          { group: 'Social publishing', items: 'Facebook, Instagram, TikTok' },
          { group: 'E-invoicing', items: 'Aruba' }
        ]
      },
      devices: {
        title: 'On smartphones too',
        text: 'Menus, forms and tables adapt to computers, tablets and smartphones: the team checks tasks, tickets and deadlines outside the office too.',
        shotAlts: ['r4-Agency dashboard on a smartphone', 'Tasks on a smartphone']
      },
      screenshotsNote: 'Demo screenshots with sample data.',
      faq: [
        { q: 'Do we need to install anything?', a: 'No: r4-Agency runs in the browser, on computers, tablets and smartphones.' },
        { q: 'Do clients access the system?', a: 'No. Clients only receive the link to review a single piece of social content; the rest of the work stays inside the agency.' },
        { q: 'Does everyone see everything?', a: 'No. Each role has its own permissions, and people working by project only see the projects they are assigned to.' },
        { q: 'Does it handle e-invoicing?', a: 'It prepares the XML of the standard Italian e-invoice and tracks its outcomes. Sending through Aruba requires an enabled account and testing with the service.' },
        { q: 'Does the AI publish on its own?', a: 'No. Sody drafts text and image, but every piece goes through marketing review and client approval. Suggestions on quote texts are applied only if you accept them.' },
        { q: 'Does it accept online payments?', a: 'No: payments are recorded in the system, without online payment.' }
      ]
    },
    de: {
      slug: 'r4-agency',
      metaTitle: 'r4-Agency – Verwaltungssoftware für Kommunikations- und Marketingagenturen',
      metaDesc: 'Verwaltungssoftware für Kommunikationsagenturen: Kunden, Projekte, Aufgaben, Tickets, Kalender, Social-Media-Kampagnen mit KI-generierten Inhalten, Redaktionsplan, Angebote, Rechnungen und Hosting.',
      tagline: 'Verwaltungssoftware für Kommunikations- und Marketingagenturen',
      lead: 'Kunden, Projekte, Aufgaben, Tickets, Kalender, Social-Media-Kampagnen, Angebote und Rechnungen in einer einzigen Software, mit einem KI-Assistenten, der Texte und Bilder für Social-Media-Inhalte entwirft – gemacht, um die tägliche Arbeit einer Agentur und ihres Teams zu koordinieren.',
      heroAlt: 'Dashboard von r4-Agency mit finanzieller und operativer Entwicklung',
      audience: {
        title: 'Für wen es ist',
        text: [
          'r4-Agency ist für Kommunikations-, Marketing- und Webentwicklungsagenturen gedacht, die mehrere Kunden und Projekte gleichzeitig betreuen. Verwaltung, Marketing, Entwickler, Grafiker und Fotografen arbeiten in derselben Umgebung, jeweils an den ihnen zugewiesenen Projekten.',
          'Jede Rolle sieht, was sie braucht: Die Verwaltung verfolgt Rechnungen, Zahlungen und Ausgaben, das Marketing Kampagnen und Inhalte, das Technikteam Aufgaben, Tickets und Hosting. Es läuft im Browser, ohne Installation.'
        ]
      },
      tour: [
        { title: 'Aufgaben und Arbeitsfortschritt', text: 'Aufgaben haben Verantwortliche, Priorität, Fälligkeit, Checkliste und interne Kommentare und lassen sich als Liste oder auf einem Kanban-Board nach Status verfolgen. Benachrichtigungen melden Zuweisungen und Fristen.', shotAlt: 'Kanban-Board der Aufgaben nach Status' },
        { title: 'Tickets und Kundenanfragen', text: 'Anfragen, Meldungen und Änderungen werden zu Tickets mit Code, Priorität, Abteilung und Status. Eine eigene Glocke zählt neue Tickets, getrennt von persönlichen Benachrichtigungen.', shotAlt: 'Ticketliste mit Priorität, Kunde und Status' },
        { title: 'Gemeinsamer Kalender', text: 'Besprechungen, Abgaben und Termine des Teams in Wochen- oder Tagesansicht, filterbar nach Abteilung. Bestätigte Fotoshootings erzeugen automatisch den Kalendereintrag und die zugehörige Aufgabe.', shotAlt: 'Wochenkalender mit den Terminen des Teams' },
        { title: 'Kampagnen und Social-Media-Inhalte', text: 'Jede Kampagne bündelt Zeitraum, Posts, Storys und Reels mit Versionen, Medien, Kommentaren und Status. Sody, der KI-Assistent der Software, erstellt Text und Bild jedes Inhalts aus dem Briefing, dem Logo und der Tätigkeitsbeschreibung des Kunden; man kann alles, nur den Text oder nur das Bild neu erzeugen, und jede Version bleibt erhalten. Kunden prüfen und genehmigen einzelne Inhalte über einen geschützten Link, ohne Zugang zur Software.', shotAlt: 'Kampagne mit geplanten Inhalten und deren Status' },
        { title: 'Redaktionsplan', text: 'Der Redaktionskalender zeigt die Veröffentlichungen des Monats nach Kunde, Kampagne und Plattform – so sieht man auf einen Blick, was wann erscheint.', shotAlt: 'Monatlicher Redaktionskalender der Veröffentlichungen' },
        { title: 'Angebote', text: 'Angebote an Kunden haben Positionen, Beträge, Revisionen und Status, vom Entwurf bis zur Annahme, mit versandfertigem PDF. Wiederkehrende Positionen lassen sich speichern und wiederverwenden. Mit „Texte mit KI verbessern“ erhält man eine Überarbeitung von Beschreibungen und Zusammenfassungen, die vor der Übernahme mit dem Original verglichen wird: Preise, Mengen und Bedingungen werden weder gesendet noch geändert.', shotAlt: 'Angebotsliste mit Betrag und Status' },
        { title: 'Rechnungen, Zahlungen und Fälligkeiten', text: 'Rechnungen mit Positionen, Mehrwertsteuer, Zahlungen und Fälligkeiten, die Summen werden aus den Zeilen berechnet. Die Software erstellt die XML-Datei der italienischen E-Rechnung und verfolgt deren Ergebnisse.', shotAlt: 'Rechnungen mit offenen Beträgen und Zahlungsstatus' },
        { title: 'Wirtschaftliche Übersicht', text: 'Umsatz, Zahlungseingänge, offene Beträge und Ausgaben nach Zeitraum, mit der Liste der Kunden, die noch zahlen müssen, und dem Verlauf über die Zeit.', shotAlt: 'Wirtschaftliche Übersicht mit Umsatz, Eingängen und offenen Kunden' }
      ],
      moreTitle: 'Außerdem',
      more: [
        { t: 'Kunden und Projekte', d: 'Kundendaten mit Steuerdaten, Kontakten und Ansprechpartner; Projekte mit zugewiesenem Team und Sichtbarkeit nur für die Beteiligten.' },
        { t: 'Kundennachrichten im Chat', d: 'Kommentare, Freigaben und Änderungswünsche, die Kunden über den Chat-Assistenten senden, landen beim passenden Post oder Ticket, und Antworten aus den Tickets gehen an den Kunden zurück.' },
        { t: 'Fotoshootings', d: 'Anfrage mit vorgeschlagenen Terminen, Antwort des Fotografen, vom Marketing erfasste Bestätigung des Kunden und Termin im Kalender.' },
        { t: 'Hosting und Domains', d: 'Dienste, Domains, Verlängerungen und technische Eingriffe je Kunde, mit verschlüsselt gespeicherten Zugangsdaten.' },
        { t: 'Ausgaben', d: 'Erfassung der Ausgaben, die in die wirtschaftliche Übersicht einfließen.' },
        { t: 'Rollen und Aktivitätsprotokoll', d: 'Rollen für Verwaltung, Marketing, Entwicklung, Grafik und Fotografie; das Protokoll der Vorgänge ist Administratoren vorbehalten.' }
      ],
      integrations: {
        title: 'Integrationen',
        text: [
          'r4-Agency kann für jeden Kunden die Foto- und Videoordner in Nextcloud anlegen. Die Inhaltserstellung von Sody und der Chat-Assistent laufen über n8n-Abläufe; die Überarbeitung der Angebotstexte nutzt OpenAI.',
          'Die Veröffentlichung auf Facebook, Instagram und TikTok und der Versand von E-Rechnungen über Aruba sind vorbereitet: Die Aktivierung erfordert Zugangsdaten und einen Test mit dem jeweiligen Dienst.'
        ],
        groups: [
          { group: 'Dateiablage', items: 'Nextcloud' },
          { group: 'Automatisierung', items: 'n8n' },
          { group: 'Künstliche Intelligenz', items: 'OpenAI' },
          { group: 'Social-Media-Veröffentlichung', items: 'Facebook, Instagram, TikTok' },
          { group: 'E-Rechnungen', items: 'Aruba' }
        ]
      },
      devices: {
        title: 'Auch auf dem Smartphone',
        text: 'Menüs, Formulare und Tabellen passen sich an Computer, Tablet und Smartphone an: Das Team sieht Aufgaben, Tickets und Fristen auch außerhalb des Büros.',
        shotAlts: ['Dashboard von r4-Agency auf dem Smartphone', 'Aufgaben auf dem Smartphone']
      },
      screenshotsNote: 'Demo-Screenshots mit Beispieldaten.',
      faq: [
        { q: 'Muss man etwas installieren?', a: 'Nein: r4-Agency läuft im Browser, auf Computer, Tablet und Smartphone.' },
        { q: 'Haben Kunden Zugang zur Software?', a: 'Nein. Kunden erhalten nur den Link, um einen einzelnen Social-Media-Inhalt zu prüfen; die übrige Arbeit bleibt in der Agentur.' },
        { q: 'Sieht jeder alles?', a: 'Nein. Jede Rolle hat eigene Berechtigungen, und wer projektbezogen arbeitet, sieht nur die ihm zugewiesenen Projekte.' },
        { q: 'Unterstützt es E-Rechnungen?', a: 'Es erstellt das XML der italienischen Standard-E-Rechnung und verfolgt die Ergebnisse. Der Versand über Aruba erfordert ein freigeschaltetes Konto und einen Test mit dem Dienst.' },
        { q: 'Veröffentlicht die KI selbstständig?', a: 'Nein. Sody entwirft Text und Bild, aber jeder Inhalt durchläuft die Prüfung durch das Marketing und die Freigabe des Kunden. Vorschläge zu Angebotstexten werden nur übernommen, wenn man sie annimmt.' },
        { q: 'Nimmt es Online-Zahlungen an?', a: 'Nein: Zahlungen werden in der Software erfasst, ohne Online-Zahlung.' }
      ]
    },
    nl: {
      slug: 'r4-agency',
      metaTitle: 'r4-Agency – Beheersoftware voor communicatie- en marketingbureaus',
      metaDesc: 'Beheersoftware voor communicatiebureaus: klanten, projecten, taken, tickets, agenda, socialmediacampagnes met door AI gemaakte content, redactieplanning, offertes, facturen en hosting.',
      tagline: 'Beheersoftware voor communicatie- en marketingbureaus',
      lead: 'Klanten, projecten, taken, tickets, agenda, socialmediacampagnes, offertes en facturen in één systeem, met een AI-assistent die tekst en beeld voor sociale content opstelt. Gemaakt om het dagelijkse werk van een bureau en zijn team te coördineren.',
      heroAlt: 'Dashboard van r4-Agency met financiële en operationele ontwikkeling',
      audience: {
        title: 'Voor wie',
        text: [
          'r4-Agency is bedoeld voor communicatie-, marketing- en webontwikkelingsbureaus die meerdere klanten en projecten tegelijk volgen. Administratie, marketing, ontwikkelaars, ontwerpers en fotografen werken in dezelfde omgeving, elk aan de projecten waaraan ze zijn toegewezen.',
          'Elke rol ziet wat nodig is: de administratie volgt facturen, betalingen en uitgaven, marketing volgt campagnes en content, het technische team taken, tickets en hosting. Het werkt in de browser, zonder installatie.'
        ]
      },
      tour: [
        { title: 'Taken en voortgang', text: 'Taken hebben een verantwoordelijke, prioriteit, deadline, checklist en interne opmerkingen, en zijn te volgen als lijst of op een Kanban-bord per status. Meldingen wijzen op toewijzingen en deadlines.', shotAlt: 'Kanban-bord van taken per status' },
        { title: 'Tickets en klantverzoeken', text: 'Verzoeken, meldingen en wijzigingen worden tickets met code, prioriteit, afdeling en status. Een eigen bel telt de nieuwe tickets, los van persoonlijke meldingen.', shotAlt: 'Ticketoverzicht met prioriteit, klant en status' },
        { title: 'Gedeelde agenda', text: 'Vergaderingen, opleveringen en afspraken van het team per week of per dag, te filteren op afdeling. Bevestigde fotoshoots maken automatisch de afspraak in de agenda en de bijbehorende taak aan.', shotAlt: 'Weekagenda met de afspraken van het team' },
        { title: 'Campagnes en sociale content', text: 'Elke campagne bundelt periode, posts, stories en reels met versies, media, opmerkingen en status. Sody, de AI-assistent van het systeem, maakt tekst en beeld van elk item op basis van de briefing, het logo en de bedrijfsomschrijving van de klant; je kunt alles, alleen de tekst of alleen het beeld opnieuw laten maken, en elke versie blijft bewaard. Klanten bekijken en keuren elk afzonderlijk item goed via een beveiligde link, zonder toegang tot het systeem.', shotAlt: 'Campagne met geplande content en de status ervan' },
        { title: 'Redactieplanning', text: 'De redactiekalender toont de publicaties van de maand per klant, campagne en platform, zodat je in één oogopslag ziet wat er wanneer verschijnt.', shotAlt: 'Maandelijkse redactiekalender van de publicaties' },
        { title: 'Offertes', text: 'Offertes aan klanten hebben regels, bedragen, revisies en status, van concept tot acceptatie, met de pdf klaar om te versturen. Terugkerende regels kunnen worden opgeslagen en hergebruikt. Met ‘Teksten verbeteren met AI’ krijg je een herziening van omschrijvingen en samenvattingen, die je vóór het toepassen vergelijkt met het origineel: prijzen, aantallen en voorwaarden worden niet verzonden of gewijzigd.', shotAlt: 'Overzicht van offertes met bedrag en status' },
        { title: 'Facturen, betalingen en vervaldata', text: 'Facturen met regels, btw, betalingen en vervaldata, met totalen berekend uit de regels. Het systeem maakt het XML-bestand van de Italiaanse e-factuur aan en volgt de uitkomsten.', shotAlt: 'Facturen met openstaande bedragen en betaalstatus' },
        { title: 'Financieel overzicht', text: 'Omzet, ontvangsten, openstaande bedragen en uitgaven per periode, met de lijst van klanten die nog moeten betalen en het verloop in de tijd.', shotAlt: 'Financieel overzicht met omzet, ontvangsten en openstaande klanten' }
      ],
      moreTitle: 'En verder',
      more: [
        { t: 'Klanten en projecten', d: 'Klantgegevens met fiscale gegevens, contacten en contactpersoon; projecten met toegewezen team en zichtbaarheid beperkt tot wie eraan werkt.' },
        { t: 'Klantberichten via chat', d: 'Opmerkingen, goedkeuringen en wijzigingsverzoeken die klanten via de chatassistent sturen, komen bij de juiste post of het juiste ticket terecht, en antwoorden uit de tickets gaan terug naar de klant.' },
        { t: 'Fotoshoots', d: 'Aanvraag met voorgestelde data, antwoord van de fotograaf, bevestiging van de klant vastgelegd door marketing en afspraak in de agenda.' },
        { t: 'Hosting en domeinen', d: 'Diensten, domeinen, verlengingen en technische ingrepen per klant, met versleuteld opgeslagen inloggegevens.' },
        { t: 'Uitgaven', d: 'Registratie van uitgaven, die meetellen in het financieel overzicht.' },
        { t: 'Rollen en activiteitenlog', d: 'Rollen voor administratie, marketing, ontwikkeling, ontwerp en fotografie; het log van handelingen is voorbehouden aan beheerders.' }
      ],
      integrations: {
        title: 'Koppelingen',
        text: [
          'r4-Agency kan voor elke klant de foto- en videomappen in Nextcloud aanmaken. Het maken van content door Sody en de chatassistent lopen via n8n-workflows; de herziening van offerteteksten gebruikt OpenAI.',
          'Publiceren op Facebook, Instagram en TikTok en het verzenden van e-facturen via Aruba zijn voorbereid: activering vereist inloggegevens en een test met elke dienst.'
        ],
        groups: [
          { group: 'Bestandsopslag', items: 'Nextcloud' },
          { group: 'Automatisering', items: 'n8n' },
          { group: 'Kunstmatige intelligentie', items: 'OpenAI' },
          { group: 'Publiceren op social media', items: 'Facebook, Instagram, TikTok' },
          { group: 'E-facturatie', items: 'Aruba' }
        ]
      },
      devices: {
        title: 'Ook op de smartphone',
        text: 'Menu’s, formulieren en tabellen passen zich aan computer, tablet en smartphone aan: het team bekijkt taken, tickets en deadlines ook buiten kantoor.',
        shotAlts: ['Dashboard van r4-Agency op een smartphone', 'Taken op een smartphone']
      },
      screenshotsNote: 'Demoschermen met voorbeeldgegevens.',
      faq: [
        { q: 'Moet er iets geïnstalleerd worden?', a: 'Nee: r4-Agency werkt in de browser, op computer, tablet en smartphone.' },
        { q: 'Hebben klanten toegang tot het systeem?', a: 'Nee. Klanten krijgen alleen de link om één socialmedia-item te bekijken; de rest van het werk blijft binnen het bureau.' },
        { q: 'Ziet iedereen alles?', a: 'Nee. Elke rol heeft eigen rechten, en wie per project werkt ziet alleen de projecten waaraan hij is toegewezen.' },
        { q: 'Ondersteunt het e-facturatie?', a: 'Het maakt de XML van de standaard Italiaanse e-factuur aan en volgt de uitkomsten. Verzenden via Aruba vereist een geactiveerd account en een test met de dienst.' },
        { q: 'Publiceert de AI zelfstandig?', a: 'Nee. Sody stelt tekst en beeld op, maar elk item gaat langs de controle van marketing en de goedkeuring van de klant. Voorstellen voor offerteteksten worden alleen toegepast als je ze accepteert.' },
        { q: 'Accepteert het online betalingen?', a: 'Nee: betalingen worden in het systeem vastgelegd, zonder online betaling.' }
      ]
    }
  },
  r4insurance: {
    en: {
      slug: 'r4-insurance',
      metaTitle: 'r4-Insurance – Management software for insurance agencies and intermediaries',
      metaDesc: 'Management software for insurance intermediaries: clients, policies by line, AI reading of contracts and quotes, premium instalments, payments, deadlines, claims, commissions and reports.',
      tagline: 'Management software for insurance agencies and intermediaries',
      lead: 'Clients, policies, quotes, premium instalments, payments, deadlines and claims in a single system, with AI reading of contract and quote PDFs. Designed for the daily work of an intermediary working with several insurers and agencies.',
      heroAlt: 'r4-Insurance dashboard with instalment status and today’s payments',
      audience: {
        title: 'Who it is for',
        text: [
          'r4-Insurance is designed for insurance intermediaries and agencies managing a portfolio of private and business clients with policies in different lines, working with several insurers, agencies and sub-agencies.',
          'Each client has a record with policies grouped by line, vehicles, documents and deadlines. Operators work on the clients assigned to them, while the administrator has the full picture. It runs in the browser, with nothing to install.'
        ]
      },
      tour: [
        { title: 'Policies and portfolio', text: 'Each policy brings together policyholder, line and sub-line, insurer and agency, product, start date, expiry, premium and payment frequency. The list can be filtered by status, in force, expiring or to be completed, and exported to Excel or PDF. From the contract PDF, AI reading suggests number, dates, premium, payment frequency and policyholder details, each with the page and passage it was taken from: the operator checks them before confirming.', shotAlt: 'Policy list with expiry and amounts to collect' },
        { title: 'Quotes and offer comparison', text: 'Quote requests are sent from the system to insurers, with text and PDF attachments. AI reading of the PDFs received extracts premium, covers, limits, deductibles and excesses, and the operator verifies each figure before the comparison. The quote approved by the client becomes a policy, carrying over data and documents.', shotAlt: 'Offers received from insurers for each request' },
        { title: 'Premium instalments', text: 'New policies, renewals and periodic receipts generate the instalments to collect, split by payment frequency. The system distinguishes overdue, due and future instalments, and payments are recorded from each row.', shotAlt: 'Instalments to collect, overdue or due' },
        { title: 'Accounting and payments', text: 'Payments and refunds by period, insurer and agency, with payment method, recipient and justified reversals. The summary shows the balance and the breakdown by insurer and agency.', shotAlt: 'Accounting entries with today’s payments' },
        { title: 'Deadlines and reminders', text: 'The schedule brings together contracts, instalments to collect and expiring documents, with filters by period. Internal notifications give 15 days’ notice, without duplicates.', shotAlt: 'Schedule of contracts and instalments in the coming days' },
        { title: 'Claims', text: 'Each claim is linked to a policy and policyholder, with dates, description, status and operator. Scheduled activities trigger alerts and stay highlighted until resolved; attachments are private.', shotAlt: 'Claims list with status and next activity', extraAlt: 'Claims on a smartphone' },
        { title: 'Reports', text: 'Policies, clients and premiums by insurer, agency, line, sub-line, owner and status, month by month, with commission and monthly payment reports.', shotAlt: 'Policy report by agency' }
      ],
      moreTitle: 'And also',
      more: [
        { t: 'Clients and vehicles', d: 'Individuals and companies with contacts, contact persons, identifiers, vehicles and number plates, with duplicate detection.' },
        { t: 'Insurers and agencies', d: 'Insurers, agencies and sub-agencies with their mandates and commission terms by line and sub-line.' },
        { t: 'Client documents', d: 'Identity documents and private attachments: text recognition, run in the browser, suggests the expiry date, which the operator confirms; alerts on expired documents.' },
        { t: 'AI and usage', d: 'The administrator enables AI reading, chooses the model and sets a monthly spending limit; each reading is logged with its cost. PDFs are sent only when the operator starts the reading.' },
        { t: 'Forms and signatures', d: 'Approved templates filled in with the recorded data, collection of signed copies and handwritten signature on a tablet in the operator’s presence.' },
        { t: 'Communications to agencies', d: 'Policies, changes and payments to report, grouped by agency, with the email prepared by the system.' },
        { t: 'Activity log', d: 'Logins and operations recorded for the administrator; sensitive descriptions and documents stored encrypted.' }
      ],
      devices: {
        title: 'On smartphones too',
        text: 'Menus, forms and tables adapt to computers, tablets and smartphones: instalments, deadlines and claims can be checked outside the office too.',
        shotAlts: ['r4-Insurance dashboard on a smartphone', 'Deadlines on a smartphone']
      },
      screenshotsNote: 'Demo screenshots with sample data.',
      faq: [
        { q: 'Do we need to install anything?', a: 'No: r4-Insurance runs in the browser, on computers, tablets and smartphones.' },
        { q: 'Can we work with several insurers and agencies?', a: 'Yes. Each policy is linked to its insurer and to the agency or sub-agency, and each agency can hold mandates with several insurers.' },
        { q: 'Does it connect to insurers’ systems?', a: 'Not yet: quote requests are sent by email from the system and replies are uploaded as PDFs.' },
        { q: 'Is the tablet signature an advanced electronic signature?', a: 'No: it is a handwritten signature collected in the operator’s presence. For insurers’ contracts, check that the method is accepted by the principal.' },
        { q: 'Does the AI enter data on its own?', a: 'No. AI reading suggests the data and shows where it found it in the document; nothing is saved until the operator checks and confirms. Without AI, contracts and quotes are filled in by hand.' },
        { q: 'Do operators see all clients?', a: 'No: each operator works on the clients assigned to them; the administrator has the full picture.' }
      ]
    },
    de: {
      slug: 'r4-insurance',
      metaTitle: 'r4-Insurance – Verwaltungssoftware für Versicherungsagenturen und -vermittler',
      metaDesc: 'Verwaltungssoftware für Versicherungsvermittler: Kunden, Policen nach Sparte, KI-Auslesen von Verträgen und Angeboten, Prämienraten, Zahlungen, Fristen, Schäden, Provisionen und Berichte.',
      tagline: 'Verwaltungssoftware für Versicherungsagenturen und -vermittler',
      lead: 'Kunden, Policen, Angebote, Prämienraten, Zahlungen, Fristen und Schäden in einer einzigen Software, mit KI-Auslesen der PDFs von Verträgen und Angeboten – gemacht für den Arbeitsalltag eines Vermittlers, der mit mehreren Versicherern und Agenturen zusammenarbeitet.',
      heroAlt: 'Dashboard von r4-Insurance mit Stand der Prämienraten und Zahlungen des Tages',
      audience: {
        title: 'Für wen es ist',
        text: [
          'r4-Insurance ist für Versicherungsvermittler und -agenturen gedacht, die einen Bestand von Privat- und Firmenkunden mit Policen verschiedener Sparten betreuen und dabei mit mehreren Versicherern, Agenturen und Unteragenturen arbeiten.',
          'Jeder Kunde hat eine Akte mit Policen nach Sparte, Fahrzeugen, Dokumenten und Fristen. Sachbearbeiter arbeiten an den ihnen zugewiesenen Kunden, der Administrator hat den vollständigen Überblick. Es läuft im Browser, ohne Installation.'
        ]
      },
      tour: [
        { title: 'Policen und Bestand', text: 'Jede Police vereint Versicherungsnehmer, Sparte und Untersparte, Versicherer und Agentur, Produkt, Beginn, Ablauf, Prämie und Zahlungsweise. Die Liste lässt sich nach Status filtern – in Kraft, ablaufend oder zu vervollständigen – und nach Excel oder PDF exportieren. Aus dem Vertrags-PDF schlägt das KI-Auslesen Nummer, Daten, Prämie, Zahlungsweise und Angaben zum Versicherungsnehmer vor, jeweils mit Seite und Textstelle der Fundstelle: Der Sachbearbeiter prüft sie vor der Bestätigung.', shotAlt: 'Policenliste mit Ablauf und offenen Beträgen' },
        { title: 'Angebote und Vergleich', text: 'Angebotsanfragen gehen aus der Software an die Versicherer, mit Text und PDF-Anhängen. Das KI-Auslesen der eingegangenen PDFs erfasst Prämie, Deckungen, Versicherungssummen, Selbstbehalte und Selbstbeteiligungen, und der Sachbearbeiter prüft jeden Wert vor dem Vergleich. Das vom Kunden genehmigte Angebot wird zur Police und übernimmt Daten und Dokumente.', shotAlt: 'Eingegangene Angebote der Versicherer je Vorgang' },
        { title: 'Prämienraten', text: 'Neuabschlüsse, Verlängerungen und Folgeprämien erzeugen die zu kassierenden Raten entsprechend der Zahlungsweise. Die Software unterscheidet überfällige, fällige und künftige Raten; der Zahlungseingang wird direkt in der Zeile erfasst.', shotAlt: 'Offene Prämienraten, überfällig oder fällig' },
        { title: 'Buchhaltung und Zahlungen', text: 'Zahlungseingänge und Erstattungen nach Zeitraum, Versicherer und Agentur, mit Zahlungsart, Empfänger und begründeten Stornos. Die Übersicht zeigt den Saldo und die Aufteilung nach Versicherer und Agentur.', shotAlt: 'Buchungen mit den Zahlungseingängen des Tages' },
        { title: 'Fristen und Erinnerungen', text: 'Die Fristenübersicht vereint Verträge, offene Raten und ablaufende Dokumente, mit Filtern nach Zeitraum. Interne Benachrichtigungen erinnern 15 Tage vorher, ohne Dubletten.', shotAlt: 'Fristenübersicht mit Verträgen und Raten der nächsten Tage' },
        { title: 'Schäden', text: 'Jeder Schaden ist mit Police und Versicherungsnehmer verknüpft, mit Daten, Beschreibung, Status und Sachbearbeiter. Geplante Aktivitäten lösen Hinweise aus und bleiben sichtbar, bis sie erledigt sind; Anhänge sind privat.', shotAlt: 'Schadenliste mit Status und nächster Aktivität', extraAlt: 'Schäden auf dem Smartphone' },
        { title: 'Berichte', text: 'Policen, Kunden und Prämien nach Versicherer, Agentur, Sparte, Untersparte, Verantwortlichem und Status, Monat für Monat, mit Berichten zu Provisionen und monatlichen Zahlungseingängen.', shotAlt: 'Policenbericht nach Agentur' }
      ],
      moreTitle: 'Außerdem',
      more: [
        { t: 'Kunden und Fahrzeuge', d: 'Privatpersonen und Unternehmen mit Kontakten, Ansprechpartnern, Kennungen, Fahrzeugen und Kennzeichen, mit Dublettenerkennung.' },
        { t: 'Versicherer und Agenturen', d: 'Versicherer, Agenturen und Unteragenturen mit ihren Mandaten und Provisionsbedingungen nach Sparte und Untersparte.' },
        { t: 'Kundendokumente', d: 'Ausweisdokumente und private Anhänge: Die Texterkennung im Browser schlägt das Ablaufdatum vor, das der Sachbearbeiter bestätigt; Hinweise auf abgelaufene Dokumente.' },
        { t: 'KI und Verbrauch', d: 'Der Administrator aktiviert das KI-Auslesen, wählt das Modell und legt ein monatliches Ausgabenlimit fest; jede Auslesung wird mit ihren Kosten protokolliert. PDFs werden nur gesendet, wenn der Sachbearbeiter das Auslesen startet.' },
        { t: 'Formulare und Unterschriften', d: 'Genehmigte Vorlagen, ausgefüllt mit den erfassten Daten, Sammlung der unterschriebenen Exemplare und handschriftliche Unterschrift auf dem Tablet in Anwesenheit des Sachbearbeiters.' },
        { t: 'Mitteilungen an Agenturen', d: 'Zu meldende Policen, Änderungen und Zahlungen, gebündelt je Agentur, mit der von der Software vorbereiteten E-Mail.' },
        { t: 'Aktivitätsprotokoll', d: 'Anmeldungen und Vorgänge für den Administrator protokolliert; sensible Beschreibungen und Dokumente verschlüsselt gespeichert.' }
      ],
      devices: {
        title: 'Auch auf dem Smartphone',
        text: 'Menüs, Formulare und Tabellen passen sich an Computer, Tablet und Smartphone an: Raten, Fristen und Schäden sind auch außerhalb des Büros einsehbar.',
        shotAlts: ['Dashboard von r4-Insurance auf dem Smartphone', 'Fristen auf dem Smartphone']
      },
      screenshotsNote: 'Demo-Screenshots mit Beispieldaten.',
      faq: [
        { q: 'Muss man etwas installieren?', a: 'Nein: r4-Insurance läuft im Browser, auf Computer, Tablet und Smartphone.' },
        { q: 'Kann man mit mehreren Versicherern und Agenturen arbeiten?', a: 'Ja. Jede Police ist mit ihrem Versicherer und der Agentur oder Unteragentur verknüpft, und jede Agentur kann Mandate mehrerer Versicherer haben.' },
        { q: 'Ist es mit den Systemen der Versicherer verbunden?', a: 'Noch nicht: Angebotsanfragen gehen per E-Mail aus der Software, Antworten werden als PDF hochgeladen.' },
        { q: 'Ist die Unterschrift auf dem Tablet eine fortgeschrittene elektronische Signatur?', a: 'Nein: Es ist eine handschriftliche Unterschrift, die in Anwesenheit des Sachbearbeiters erfasst wird. Bei Verträgen der Versicherer ist zu prüfen, ob der Auftraggeber dieses Verfahren akzeptiert.' },
        { q: 'Trägt die KI Daten selbstständig ein?', a: 'Nein. Das KI-Auslesen schlägt die Daten vor und zeigt, wo sie im Dokument stehen; gespeichert wird erst, wenn der Sachbearbeiter prüft und bestätigt. Ohne KI werden Verträge und Angebote von Hand erfasst.' },
        { q: 'Sehen Sachbearbeiter alle Kunden?', a: 'Nein: Jeder Sachbearbeiter arbeitet an den ihm zugewiesenen Kunden; der Administrator hat den vollständigen Überblick.' }
      ]
    },
    nl: {
      slug: 'r4-insurance',
      metaTitle: 'r4-Insurance – Beheersoftware voor verzekeringskantoren en tussenpersonen',
      metaDesc: 'Beheersoftware voor verzekeringstussenpersonen: klanten, polissen per branche, AI-uitlezing van contracten en offertes, premietermijnen, betalingen, deadlines, schades, provisies en rapportages.',
      tagline: 'Beheersoftware voor verzekeringskantoren en tussenpersonen',
      lead: 'Klanten, polissen, offertes, premietermijnen, betalingen, deadlines en schades in één systeem, met AI-uitlezing van de pdf’s van contracten en offertes. Gemaakt voor het dagelijkse werk van een tussenpersoon die met meerdere verzekeraars en kantoren samenwerkt.',
      heroAlt: 'Dashboard van r4-Insurance met de stand van de termijnen en de betalingen van vandaag',
      audience: {
        title: 'Voor wie',
        text: [
          'r4-Insurance is bedoeld voor verzekeringstussenpersonen en -kantoren die een portefeuille van particuliere en zakelijke klanten met polissen in verschillende branches beheren, in samenwerking met meerdere verzekeraars, kantoren en subkantoren.',
          'Elke klant heeft een dossier met polissen per branche, voertuigen, documenten en deadlines. Medewerkers werken aan de klanten die aan hen zijn toegewezen, de beheerder heeft het volledige overzicht. Het werkt in de browser, zonder installatie.'
        ]
      },
      tour: [
        { title: 'Polissen en portefeuille', text: 'Elke polis bundelt verzekeringnemer, branche en subbranche, verzekeraar en kantoor, product, ingangsdatum, einddatum, premie en betaaltermijn. Het overzicht is te filteren op status – lopend, aflopend of aan te vullen – en te exporteren naar Excel of pdf. Uit de pdf van het contract stelt de AI-uitlezing nummer, data, premie, betaaltermijn en gegevens van de verzekeringnemer voor, elk met de pagina en passage waar het gevonden is: de medewerker controleert ze vóór de bevestiging.', shotAlt: 'Overzicht van polissen met einddatum en te innen bedragen' },
        { title: 'Offertes en vergelijking', text: 'Offerteaanvragen gaan vanuit het systeem naar de verzekeraars, met tekst en pdf-bijlagen. De AI-uitlezing van de ontvangen pdf’s haalt premie, dekkingen, verzekerde bedragen, eigen risico’s en franchises eruit, en de medewerker controleert elk gegeven vóór de vergelijking. De door de klant goedgekeurde offerte wordt een polis, met overname van gegevens en documenten.', shotAlt: 'Ontvangen offertes van verzekeraars per aanvraag' },
        { title: 'Premietermijnen', text: 'Nieuwe polissen, verlengingen en vervolgpremies maken de te innen termijnen aan volgens de betaaltermijn. Het systeem onderscheidt achterstallige, openstaande en toekomstige termijnen; de betaling wordt vanuit elke regel vastgelegd.', shotAlt: 'Te innen termijnen, achterstallig of openstaand' },
        { title: 'Boekhouding en betalingen', text: 'Ontvangsten en terugbetalingen per periode, verzekeraar en kantoor, met betaalwijze, ontvanger en gemotiveerde correcties. Het overzicht toont het saldo en de verdeling per verzekeraar en kantoor.', shotAlt: 'Boekingen met de ontvangsten van vandaag' },
        { title: 'Deadlines en herinneringen', text: 'Het overzicht van deadlines bundelt contracten, te innen termijnen en verlopende documenten, met filters op periode. Interne meldingen waarschuwen 15 dagen van tevoren, zonder dubbelingen.', shotAlt: 'Deadlines van contracten en termijnen in de komende dagen' },
        { title: 'Schades', text: 'Elke schade is gekoppeld aan polis en verzekeringnemer, met data, omschrijving, status en medewerker. Geplande activiteiten geven meldingen en blijven zichtbaar tot ze zijn afgehandeld; bijlagen zijn privé.', shotAlt: 'Overzicht van schades met status en volgende activiteit', extraAlt: 'Schades op een smartphone' },
        { title: 'Rapportages', text: 'Polissen, klanten en premies per verzekeraar, kantoor, branche, subbranche, verantwoordelijke en status, maand per maand, met rapportages van provisies en maandelijkse ontvangsten.', shotAlt: 'Polisrapportage per kantoor' }
      ],
      moreTitle: 'En verder',
      more: [
        { t: 'Klanten en voertuigen', d: 'Particulieren en bedrijven met contacten, contactpersonen, identificatiegegevens, voertuigen en kentekens, met signalering van dubbelingen.' },
        { t: 'Verzekeraars en kantoren', d: 'Verzekeraars, kantoren en subkantoren met hun volmachten en provisievoorwaarden per branche en subbranche.' },
        { t: 'Klantdocumenten', d: 'Identiteitsbewijzen en privébijlagen: tekstherkenning in de browser stelt de vervaldatum voor, die de medewerker bevestigt; meldingen bij verlopen documenten.' },
        { t: 'AI en verbruik', d: 'De beheerder activeert de AI-uitlezing, kiest het model en stelt een maandelijkse uitgavenlimiet in; elke uitlezing wordt met de kosten vastgelegd. Pdf’s worden alleen verzonden als de medewerker de uitlezing start.' },
        { t: 'Formulieren en handtekeningen', d: 'Goedgekeurde sjablonen ingevuld met de vastgelegde gegevens, verzameling van ondertekende exemplaren en handtekening op de tablet in aanwezigheid van de medewerker.' },
        { t: 'Berichten aan kantoren', d: 'Te melden polissen, wijzigingen en betalingen, gebundeld per kantoor, met de e-mail voorbereid door het systeem.' },
        { t: 'Activiteitenlog', d: 'Aanmeldingen en handelingen vastgelegd voor de beheerder; gevoelige omschrijvingen en documenten versleuteld opgeslagen.' }
      ],
      devices: {
        title: 'Ook op de smartphone',
        text: 'Menu’s, formulieren en tabellen passen zich aan computer, tablet en smartphone aan: termijnen, deadlines en schades zijn ook buiten kantoor in te zien.',
        shotAlts: ['Dashboard van r4-Insurance op een smartphone', 'Deadlines op een smartphone']
      },
      screenshotsNote: 'Demoschermen met voorbeeldgegevens.',
      faq: [
        { q: 'Moet er iets geïnstalleerd worden?', a: 'Nee: r4-Insurance werkt in de browser, op computer, tablet en smartphone.' },
        { q: 'Kunnen we met meerdere verzekeraars en kantoren werken?', a: 'Ja. Elke polis is gekoppeld aan zijn verzekeraar en aan het kantoor of subkantoor, en elk kantoor kan volmachten van meerdere verzekeraars hebben.' },
        { q: 'Is het gekoppeld aan de systemen van verzekeraars?', a: 'Nog niet: offerteaanvragen gaan per e-mail vanuit het systeem en antwoorden worden als pdf geüpload.' },
        { q: 'Is de handtekening op de tablet een geavanceerde elektronische handtekening?', a: 'Nee: het is een handgeschreven handtekening die in aanwezigheid van de medewerker wordt vastgelegd. Bij contracten van verzekeraars moet worden nagegaan of de volmachtgever deze werkwijze accepteert.' },
        { q: 'Vult de AI zelf gegevens in?', a: 'Nee. De AI-uitlezing stelt de gegevens voor en toont waar ze in het document staan; er wordt niets opgeslagen tot de medewerker controleert en bevestigt. Zonder AI worden contracten en offertes met de hand ingevuld.' },
        { q: 'Zien medewerkers alle klanten?', a: 'Nee: elke medewerker werkt aan de klanten die aan hem zijn toegewezen; de beheerder heeft het volledige overzicht.' }
      ]
    }
  }
};
