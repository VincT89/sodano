/* Gestionali in cloud / SaaS ("Soluzioni").
   - draft: true = bozza: visibile solo in sviluppo (npm run dev), esclusa dal sito pubblicato, dal menu e dalla sitemap
   - preview: true = pubblicata ma non indicizzata (noindex, fuori dalla sitemap)
   - i testi tra [[ ]] sono segnaposto da sostituire
   Contenuti di r4-Parking dalla scheda funzionalità fornita da Sodano (novembre 2026);
   r4-Agency e r4-Insurance dalla documentazione dei rispettivi progetti (dicembre 2026). */

import TEXTS from './i18n/solutions.i18n.js';

const R4 = '/assets/r4-parking/';
const RA = '/assets/r4-agency/';
const RI = '/assets/r4-insurance/';

export const SOLUTIONS = [
  {
    id: 'r4parking',
    pillar: 'dev',
    content: {
      it: {
        slug: 'r4-parking',
        name: 'r4-Parking',
        metaTitle: 'r4-Parking – Gestionale in cloud per parcheggi, garage e navette aeroportuali',
        metaDesc: 'Gestionale SaaS in cloud per parcheggi aeroportuali, garage e navette: prenotazioni, disponibilità, clienti, abbonamenti, piano navette, canali di vendita e fatturazione elettronica.',
        tagline: 'Gestionale in cloud per parcheggi, garage e navette aeroportuali',
        lead: 'Prenotazioni, disponibilità, clienti, ingressi e uscite, abbonamenti, navette, pagamenti e documenti riuniti in un unico gestionale in cloud, pensato per il lavoro quotidiano di chi gestisce un parcheggio.',
        audience: {
          title: 'Per chi è',
          text: [
            'r4-Parking è pensato per parcheggi e garage, in particolare per chi offre parcheggio e navetta verso l’aeroporto. Il personale lavora sul parcheggio selezionato: consulta il programma della giornata, aggiorna le pratiche e segue lo stato dei servizi.',
            'Una gestione può comprendere più parcheggi, con utenti e anagrafiche condivisi, oppure strutture separate con accessi dedicati: chi lavora su più strutture passa dall’una all’altra con un selettore. È un software SaaS: gira in cloud e si usa dal browser, senza installare nulla.'
          ]
        },
        // percorso tra le funzioni: ogni capitolo ha la sua schermata (e a volte una seconda in sovrapposizione)
        tour: [
          {
            title: 'Prenotazioni e movimenti dei veicoli',
            text: 'Le prenotazioni arrivano dall’inserimento manuale, dal modulo online o dai portali collegati. Ogni pratica riunisce cliente, targa, date, persone, volo, importo e stato; il personale registra ingressi e uscite, filtra per periodo, canale e servizio, ed esporta in Excel.',
            shot: { src: R4 + 'prenotazioni-desktop.webp', w: 1800, h: 1125, alt: 'Elenco delle prenotazioni con filtri per periodo, canale e stato' }
          },
          {
            title: 'Disponibilità e calendario',
            text: 'La capacità è organizzata per parcheggio e categoria e tiene conto di prenotazioni, quote riservate, abbonamenti e blocchi temporanei. Il calendario mostra l’occupazione giorno per giorno, per settimana o per mese, con gli elenchi di ingressi e uscite per preparare il lavoro.',
            shot: { src: R4 + 'calendario-desktop.webp', w: 1800, h: 1125, alt: 'Calendario dell’occupazione del parcheggio' }
          },
          {
            title: 'Prenotazioni dal sito, con Car valet e lavaggio',
            text: 'Ogni parcheggio ha il suo modulo di prenotazione pubblico: il cliente sceglie il servizio, parcheggio standard o Car valet, aggiunge il lavaggio interno, esterno o completo, verifica la disponibilità e vede il prezzo prima di confermare. Il pagamento può avvenire online o in struttura.',
            shot: { src: R4 + 'prenotazione-online-desktop.webp', w: 1800, h: 1125, alt: 'Modulo di prenotazione online del parcheggio' },
            extra: { src: R4 + 'servizi-valet-lavaggio-desktop.webp', w: 981, h: 1271, alt: 'Scelta del servizio Car valet e del lavaggio' }
          },
          {
            title: 'Organizzazione delle navette',
            text: 'Il piano navette raccoglie le corse della giornata in ordine di orario. A partire dalle prenotazioni e dal numero di persone il sistema propone i viaggi; il personale gestisce mezzi, posti e passeggeri e aggiorna lo stato delle corse, anche dal telefono.',
            shot: { src: R4 + 'navette-desktop.webp', w: 1800, h: 1125, alt: 'Piano navette con corse e passeggeri della giornata' },
            extra: { src: R4 + 'navette-mobile.webp', w: 585, h: 1266, alt: 'Piano navette da smartphone', phone: true }
          },
          {
            title: 'Garage e abbonamenti',
            text: 'Abbonamenti mensili, soste giornaliere e ingressi degli abbonati: i contratti riuniscono cliente, veicolo, tariffa, periodo e posti riservati, con incassi e storni. Le tariffe del garage prevedono unità di conteggio, minimi e tolleranze configurabili.',
            shot: { src: R4 + 'garage-desktop.webp', w: 1800, h: 1125, alt: 'Gestione del garage con soste e abbonamenti' }
          },
          {
            title: 'Analisi per periodo e canale',
            text: 'Volumi, cancellazioni, prezzo medio e valore delle prenotazioni per periodo e canale di vendita, con confronti mensili e andamento annuale. Gli avvisi segnalano le situazioni operative e di disponibilità da verificare.',
            shot: { src: R4 + 'analisi-desktop.webp', w: 1800, h: 1125, alt: 'Analisi delle prenotazioni per periodo e canale' }
          }
        ],
        moreTitle: 'E inoltre',
        more: [
          { t: 'Clienti e storico', d: 'Privati e aziende con recapiti, dati di fatturazione e più targhe, segnalazione dei duplicati e storico completo delle operazioni.' },
          { t: 'Tariffe configurabili', d: 'Categorie di posto, capacità e tariffe delle prenotazioni gestite dal pannello.' },
          { t: 'Fatturazione elettronica', d: 'Documenti preparati dalle prenotazioni, con archivio, stati e file XML.' },
          { t: 'Biglietti e stampe', d: 'Biglietti di ritiro in formato A4, A6, etichetta o personalizzato, con logo e testi.' },
          { t: 'Inviti alle recensioni', d: 'Invito via WhatsApp a lasciare una recensione su Google dopo l’uscita del veicolo, con gestione del consenso del cliente.' },
          { t: 'Utenti, ruoli e registro attività', d: 'Accessi del personale con ruoli diversi per struttura e registro delle operazioni per gli amministratori.' }
        ],
        integrations: {
          title: 'Canali e integrazioni',
          text: [
            'r4-Parking si collega ai principali portali di prenotazione dei parcheggi aeroportuali: le prenotazioni vengono importate in automatico, associate alle categorie del parcheggio e restano allineate con le sincronizzazioni programmate. Le correzioni fatte a mano dal personale vengono conservate.',
            'Pagamenti online, fatturazione elettronica e messaggi WhatsApp si attivano in base ai servizi scelti da ciascun parcheggio.'
          ],
          groups: [
            { group: 'Portali di prenotazione', items: 'Parkos, ParkingMyCar' },
            { group: 'Pagamenti', items: 'Stripe, PayPal e pagamento in struttura' },
            { group: 'Recensioni via WhatsApp', items: 'Twilio' }
          ],
          // loghi dei servizi collegati (file ufficiali, mostrati in bianco)
          logos: [
            { name: 'Parkos', src: '/assets/r4-parking/partner/parkos.svg', w: 223, h: 72 },
            { name: 'ParkingMyCar', src: '/assets/r4-parking/partner/parkingmycar.svg', w: 476, h: 64 },
            { name: 'Stripe', src: '/assets/r4-parking/partner/stripe.svg', w: 512, h: 214 },
            { name: 'PayPal', src: '/assets/r4-parking/partner/paypal.svg', w: 167, h: 56 },
            { name: 'Twilio', src: '/assets/r4-parking/partner/twilio.svg', w: 512, h: 155 }
          ]
        },
        devices: {
          title: 'Anche da smartphone',
          text: 'Menu, moduli e tabelle si adattano a computer, tablet e smartphone: il personale consulta il programma e aggiorna le pratiche ovunque si trovi. L’interfaccia è disponibile in italiano, inglese e olandese.',
          shots: [
            { src: R4 + 'dashboard-mobile.webp', w: 585, h: 1266, alt: 'Dashboard di r4-Parking da smartphone' },
            { src: R4 + 'prenotazioni-mobile.webp', w: 585, h: 1266, alt: 'Prenotazioni da smartphone' }
          ]
        },
        hero: { src: R4 + 'dashboard-desktop.webp', w: 1800, h: 1125, alt: 'Dashboard di r4-Parking con occupazione, movimenti del giorno e canali di prenotazione' },
        screenshotsNote: 'Schermate dimostrative con dati di esempio.',
        faq: [
          { q: 'Bisogna installare qualcosa?', a: 'No: r4-Parking si usa dal browser, su computer, tablet e smartphone.' },
          { q: 'Si possono gestire più parcheggi?', a: 'Sì. Una gestione può comprendere più parcheggi con utenti e anagrafiche condivisi; chi ha accesso a più strutture passa dall’una all’altra con un selettore.' },
          { q: 'Si collega ai portali di prenotazione?', a: 'Sì, con Parkos e ParkingMyCar. Le prenotazioni vengono importate e sincronizzate in automatico; l’attivazione dipende dall’abilitazione presso ciascun portale.' },
          { q: 'I clienti possono prenotare dal nostro sito?', a: 'Sì: ogni parcheggio ha un modulo di prenotazione pubblico con verifica della disponibilità e prezzo prima della conferma, e può accettare pagamenti online o in struttura.' },
          { q: 'In quali lingue è disponibile?', a: 'L’interfaccia è disponibile in italiano, inglese e olandese.' }
        ]
      }
    }
  },
  {
    id: 'r4agency',
    pillar: 'dev',
    content: {
      it: {
        slug: 'r4-agency',
        name: 'r4-Agency',
        metaTitle: 'r4-Agency – Gestionale per agenzie di comunicazione e marketing',
        metaDesc: 'Gestionale per agenzie di comunicazione: clienti, progetti, task, ticket, calendario, campagne social con contenuti generati dall’AI, piano editoriale, offerte, fatture e hosting.',
        tagline: 'Gestionale per agenzie di comunicazione e marketing',
        lead: 'Clienti, progetti, task, ticket, calendario, campagne social, offerte e fatture riuniti in un unico gestionale, con un assistente AI che prepara testi e immagini dei contenuti social. Pensato per coordinare il lavoro quotidiano di un’agenzia e del suo team.',
        audience: {
          title: 'Per chi è',
          text: [
            'r4-Agency è pensato per agenzie di comunicazione, marketing e sviluppo web che seguono più clienti e progetti insieme. Amministrazione, marketing, sviluppatori, grafici e fotografi lavorano nello stesso ambiente, ciascuno sui progetti a cui è assegnato.',
            'Ogni ruolo vede ciò che gli serve: l’amministrazione segue fatture, pagamenti e spese, il marketing campagne e contenuti, il team tecnico task, ticket e hosting. Si usa dal browser, senza installare nulla.'
          ]
        },
        tour: [
          {
            title: 'Task e avanzamento del lavoro',
            text: 'Le attività hanno responsabile, priorità, scadenza, checklist e commenti interni, e si seguono in elenco o su una bacheca Kanban per stato. Le notifiche avvisano di assegnazioni e scadenze.',
            shot: { src: RA + 'task-kanban-desktop.webp', w: 1800, h: 1125, alt: 'Bacheca Kanban dei task per stato' }
          },
          {
            title: 'Ticket e richieste dei clienti',
            text: 'Richieste, segnalazioni e modifiche diventano ticket con codice, priorità, reparto e stato. Una campanella dedicata conta i ticket nuovi, separata dalle notifiche personali.',
            shot: { src: RA + 'ticket-desktop.webp', w: 1800, h: 1125, alt: 'Elenco dei ticket con priorità, cliente e stato' }
          },
          {
            title: 'Calendario condiviso',
            text: 'Riunioni, consegne e appuntamenti del team in vista settimanale o giornaliera, filtrabili per reparto. Gli shooting confermati generano in automatico l’evento in calendario e il task collegato.',
            shot: { src: RA + 'calendario-desktop.webp', w: 1800, h: 1125, alt: 'Calendario settimanale degli eventi del team' }
          },
          {
            title: 'Campagne e contenuti social',
            text: 'Ogni campagna raccoglie periodo, post, storie e reel con versioni, media, commenti e stato. Sody, l’assistente AI del gestionale, genera testo e immagine del contenuto a partire dal briefing, dal logo e dalla descrizione dell’attività del cliente; si può rigenerare tutto, solo il testo o solo l’immagine, e ogni versione resta nello storico. Il cliente rivede e approva il singolo contenuto da un collegamento riservato, senza accedere al gestionale.',
            shot: { src: RA + 'campagna-desktop.webp', w: 1800, h: 1125, alt: 'Campagna con i contenuti in programma e il loro stato' }
          },
          {
            title: 'Piano editoriale',
            text: 'Il calendario editoriale mostra le pubblicazioni del mese per cliente, campagna e piattaforma, per vedere a colpo d’occhio cosa esce e quando.',
            shot: { src: RA + 'piano-editoriale-desktop.webp', w: 1800, h: 1125, alt: 'Calendario editoriale mensile delle pubblicazioni' }
          },
          {
            title: 'Offerte commerciali',
            text: 'Le offerte ai clienti hanno voci, importi, revisioni e stato, dalla bozza all’accettazione, con il PDF pronto da inviare. Le voci ricorrenti si salvano e si riutilizzano. Con «Migliora testi con AI» si ottiene una revisione di descrizioni e riepiloghi, da confrontare con l’originale prima di applicarla: prezzi, quantità e condizioni non vengono inviati né modificati.',
            shot: { src: RA + 'offerte-desktop.webp', w: 1800, h: 1125, alt: 'Elenco delle offerte commerciali con importo e stato' }
          },
          {
            title: 'Fatture, pagamenti e scadenze',
            text: 'Fatture con voci, IVA, pagamenti e scadenze, con i totali calcolati dalle righe. Il gestionale prepara il file XML della fattura elettronica e ne segue gli esiti.',
            shot: { src: RA + 'fatture-desktop.webp', w: 1800, h: 1125, alt: 'Fatture con importi da incassare e stato dei pagamenti' }
          },
          {
            title: 'Riepilogo economico',
            text: 'Fatturato, incassi, importi da incassare e spese per periodo, con l’elenco dei clienti che devono saldare e l’andamento nel tempo.',
            shot: { src: RA + 'riepilogo-desktop.webp', w: 1800, h: 1125, alt: 'Riepilogo economico con fatturato, incassi e clienti da saldare' }
          }
        ],
        moreTitle: 'E inoltre',
        more: [
          { t: 'Clienti e progetti', d: 'Anagrafiche con dati fiscali, contatti e referente; progetti con team assegnato e visibilità limitata a chi ci lavora.' },
          { t: 'Messaggi dei clienti in chat', d: 'Commenti, approvazioni e richieste di modifica inviati dal cliente tramite l’assistente in chat arrivano sul post o sul ticket corrispondente, e le risposte scritte nei ticket tornano al cliente.' },
          { t: 'Shooting fotografici', d: 'Richiesta con date proposte, risposta del fotografo, conferma del cliente registrata dal marketing ed evento creato in calendario.' },
          { t: 'Hosting e domini', d: 'Servizi, domini, rinnovi e interventi tecnici per cliente, con le credenziali conservate cifrate.' },
          { t: 'Spese', d: 'Registrazione delle spese, che confluiscono nel riepilogo economico.' },
          { t: 'Ruoli e registro attività', d: 'Ruoli per amministrazione, marketing, sviluppo, grafica e fotografia; il registro delle operazioni è riservato agli amministratori.' }
        ],
        integrations: {
          title: 'Integrazioni',
          text: [
            'r4-Agency può creare le cartelle foto e video di ogni cliente su Nextcloud. La generazione dei contenuti di Sody e l’assistente in chat passano da flussi n8n; la revisione dei testi delle offerte usa OpenAI.',
            'Sono predisposte la pubblicazione su Facebook, Instagram e TikTok e la trasmissione delle fatture elettroniche tramite Aruba: l’attivazione richiede le credenziali e il collaudo con ciascun servizio.'
          ],
          groups: [
            { group: 'Archivio file', items: 'Nextcloud' },
            { group: 'Automazioni', items: 'n8n' },
            { group: 'Intelligenza artificiale', items: 'OpenAI' },
            { group: 'Pubblicazione social', items: 'Facebook, Instagram, TikTok' },
            { group: 'Fatturazione elettronica', items: 'Aruba' }
          ]
        },
        devices: {
          title: 'Anche da smartphone',
          text: 'Menu, moduli e tabelle si adattano a computer, tablet e smartphone: il team consulta task, ticket e scadenze anche fuori ufficio.',
          shots: [
            { src: RA + 'dashboard-mobile.webp', w: 585, h: 1266, alt: 'Dashboard di r4-Agency da smartphone' },
            { src: RA + 'task-mobile.webp', w: 585, h: 1266, alt: 'Task da smartphone' }
          ]
        },
        hero: { src: RA + 'dashboard-desktop.webp', w: 1800, h: 1125, alt: 'Dashboard di r4-Agency con andamento finanziario e operativo' },
        screenshotsNote: 'Schermate dimostrative con dati di esempio.',
        faq: [
          { q: 'Bisogna installare qualcosa?', a: 'No: r4-Agency si usa dal browser, su computer, tablet e smartphone.' },
          { q: 'I clienti accedono al gestionale?', a: 'No. Il cliente riceve solo il collegamento per rivedere il singolo contenuto social; il resto del lavoro resta interno all’agenzia.' },
          { q: 'Ogni persona vede tutto?', a: 'No. Ogni ruolo ha i suoi permessi e chi lavora per progetto vede solo i progetti a cui è assegnato.' },
          { q: 'Gestisce la fattura elettronica?', a: 'Prepara l’XML della fattura elettronica ordinaria e ne segue gli esiti. La trasmissione tramite Aruba richiede un account abilitato e il collaudo con il servizio.' },
          { q: 'L’AI pubblica da sola?', a: 'No. Sody prepara testo e immagine, ma ogni contenuto passa dalla revisione del marketing e dall’approvazione del cliente. Anche le proposte sui testi delle offerte si applicano solo se le accetti.' },
          { q: 'Accetta pagamenti online?', a: 'No: pagamenti e incassi vengono registrati nel gestionale, senza pagamento online.' }
        ]
      }
    }
  },
  {
    id: 'r4insurance',
    pillar: 'dev',
    content: {
      it: {
        slug: 'r4-insurance',
        name: 'r4-Insurance',
        metaTitle: 'r4-Insurance – Gestionale per agenzie e intermediari assicurativi',
        metaDesc: 'Gestionale per intermediari assicurativi: clienti, polizze per ramo, lettura AI di contratti e preventivi, titoli, incassi, scadenze, sinistri, provvigioni e report.',
        tagline: 'Gestionale per agenzie e intermediari assicurativi',
        lead: 'Clienti, polizze, preventivi, titoli, incassi, scadenze e sinistri riuniti in un unico gestionale, con la lettura AI dei PDF di contratti e preventivi. Pensato per il lavoro quotidiano di un intermediario che collabora con più compagnie e agenzie.',
        audience: {
          title: 'Per chi è',
          text: [
            'r4-Insurance è pensato per intermediari e agenzie assicurative che gestiscono un portafoglio di clienti privati e aziende con polizze di rami diversi, appoggiandosi a più compagnie, agenzie e subagenzie.',
            'Ogni cliente ha la sua scheda con polizze divise per ramo, veicoli, documenti e scadenze. Gli operatori lavorano sui clienti a loro assegnati, l’amministratore ha la visione completa. Si usa dal browser, senza installare nulla.'
          ]
        },
        tour: [
          {
            title: 'Polizze e portafoglio',
            text: 'Ogni polizza riunisce contraente, ramo e sottoramo, compagnia e agenzia, prodotto, decorrenza, scadenza, premio e frazionamento. L’elenco si filtra per stato, in vigore, in scadenza o da completare, e si esporta in Excel o PDF. Dal PDF del contratto, la lettura con AI propone numero, date, premio, frazionamento e dati del contraente, ciascuno con la pagina e il passaggio da cui è stato ricavato: l’operatore li controlla prima di confermare.',
            shot: { src: RI + 'polizze-desktop.webp', w: 1800, h: 1125, alt: 'Elenco delle polizze con scadenza e importi da incassare' }
          },
          {
            title: 'Preventivi e confronto delle offerte',
            text: 'Le richieste di preventivo partono dal gestionale verso le compagnie, con testo e PDF allegati. La lettura con AI dei PDF ricevuti estrae premio, garanzie, massimali, franchigie e scoperti, e l’operatore verifica ogni dato prima del confronto. Il preventivo approvato dal cliente diventa polizza, portando con sé dati e documenti.',
            shot: { src: RI + 'preventivi-desktop.webp', w: 1800, h: 1125, alt: 'Offerte ricevute dalle compagnie per ciascuna pratica' }
          },
          {
            title: 'Titoli e rate',
            text: 'Emissioni, quietanze e rinnovi generano i titoli da incassare, con le rate del frazionamento. Il sistema distingue i titoli sospesi di cassa, quelli in giacenza e quelli futuri, e da ogni riga si registra l’incasso.',
            shot: { src: RI + 'titoli-desktop.webp', w: 1800, h: 1125, alt: 'Titoli da incassare con stato sospeso di cassa o in giacenza' }
          },
          {
            title: 'Contabilità e incassi',
            text: 'Incassi e rimborsi per periodo, compagnia e agenzia, con metodo di pagamento, destinatario e storni motivati. Il riepilogo mostra il saldo e la ripartizione per compagnia e agenzia.',
            shot: { src: RI + 'contabilita-desktop.webp', w: 1800, h: 1125, alt: 'Movimenti di contabilità con incassi della giornata' }
          },
          {
            title: 'Scadenze e promemoria',
            text: 'Lo scadenzario riunisce contratti, titoli da incassare e documenti in scadenza, con filtri per periodo. Le notifiche interne avvisano entro 15 giorni, senza duplicati.',
            shot: { src: RI + 'scadenze-desktop.webp', w: 1800, h: 1125, alt: 'Scadenzario con contratti e titoli dei prossimi giorni' }
          },
          {
            title: 'Sinistri',
            text: 'Ogni sinistro è collegato a polizza e contraente, con date, descrizione, stato e operatore. Le attività programmate generano avvisi e restano in evidenza finché non vengono risolte; gli allegati sono privati.',
            shot: { src: RI + 'sinistri-desktop.webp', w: 1800, h: 1125, alt: 'Elenco dei sinistri con stato e prossima attività' },
            extra: { src: RI + 'sinistri-mobile.webp', w: 585, h: 1266, alt: 'Sinistri da smartphone', phone: true }
          },
          {
            title: 'Report',
            text: 'Polizze, clienti e premi per compagnia, agenzia, ramo, sottoramo, responsabile e stato, mese per mese, con i report delle provvigioni e degli incassi mensili.',
            shot: { src: RI + 'report-desktop.webp', w: 1800, h: 1125, alt: 'Report delle polizze per agenzia' }
          }
        ],
        moreTitle: 'E inoltre',
        more: [
          { t: 'Clienti e veicoli', d: 'Persone e aziende con contatti, referenti, identificativi, veicoli e targhe, con segnalazione dei duplicati.' },
          { t: 'Compagnie e agenzie', d: 'Compagnie, agenzie e subagenzie con i rispettivi mandati e le condizioni di provvigione per ramo e sottoramo.' },
          { t: 'Documenti dei clienti', d: 'Documenti di identità e allegati riservati: il riconoscimento del testo, eseguito nel browser, propone la data di scadenza, che l’operatore conferma; avvisi sui documenti scaduti.' },
          { t: 'AI e consumi', d: 'L’amministratore attiva la lettura AI, sceglie il modello e fissa un limite di spesa mensile; ogni lettura è registrata con il suo costo. I PDF vengono inviati solo quando l’operatore avvia la lettura.' },
          { t: 'Moduli e firme', d: 'Modelli approvati compilati con i dati registrati, raccolta delle copie firmate e firma grafica sul tablet in presenza dell’operatore.' },
          { t: 'Comunicazioni alle agenzie', d: 'Polizze, variazioni e incassi da comunicare raccolti per agenzia, con l’email preparata dal gestionale.' },
          { t: 'Registro attività', d: 'Accessi e operazioni registrati per l’amministratore; descrizioni e documenti sensibili conservati cifrati.' }
        ],
        devices: {
          title: 'Anche da smartphone',
          text: 'Menu, moduli e tabelle si adattano a computer, tablet e smartphone: titoli, scadenze e sinistri sono consultabili anche fuori dall’ufficio.',
          shots: [
            { src: RI + 'dashboard-mobile.webp', w: 585, h: 1266, alt: 'Dashboard di r4-Insurance da smartphone' },
            { src: RI + 'scadenze-mobile.webp', w: 585, h: 1266, alt: 'Scadenze da smartphone' }
          ]
        },
        hero: { src: RI + 'dashboard-desktop.webp', w: 1800, h: 1125, alt: 'Dashboard di r4-Insurance con situazione dei titoli e incassi del giorno' },
        screenshotsNote: 'Schermate dimostrative con dati di esempio.',
        faq: [
          { q: 'Bisogna installare qualcosa?', a: 'No: r4-Insurance si usa dal browser, su computer, tablet e smartphone.' },
          { q: 'Si può lavorare con più compagnie e agenzie?', a: 'Sì. Ogni polizza è collegata alla sua compagnia e all’agenzia o subagenzia, e ogni agenzia può avere mandati con più compagnie.' },
          { q: 'Si collega ai sistemi delle compagnie?', a: 'Non ancora: le richieste di preventivo partono via email dal gestionale e le risposte si caricano come PDF.' },
          { q: 'La firma sul tablet è una firma elettronica avanzata?', a: 'No: è una firma grafica raccolta in presenza dell’operatore. Per i contratti delle compagnie va verificato che la modalità sia accettata dalla mandante.' },
          { q: 'L’AI inserisce i dati da sola?', a: 'No. La lettura AI propone i dati indicando dove li ha trovati nel documento; nulla viene salvato finché l’operatore non controlla e conferma. Senza AI, contratti e preventivi si compilano a mano.' },
          { q: 'Gli operatori vedono tutti i clienti?', a: 'No: ogni operatore lavora sui clienti a lui assegnati; l’amministratore ha la visione completa.' }
        ]
      }
    }
  }
];

// le altre lingue riprendono immagini e struttura dall'italiano e sostituiscono solo i testi
function translateSolution(it, t) {
  const shot = (base, alt) => base && { ...base, alt: alt || base.alt };
  return {
    ...it, ...t,
    name: it.name,
    hero: shot(it.hero, t.heroAlt),
    tour: it.tour.map((ch, i) => ({ ...ch, ...t.tour[i], shot: shot(ch.shot, t.tour[i].shotAlt), extra: shot(ch.extra, t.tour[i].extraAlt) })),
    integrations: it.integrations && { ...t.integrations, logos: it.integrations.logos },
    devices: { ...it.devices, ...t.devices, shots: it.devices.shots.map((x, i) => shot(x, t.devices.shotAlts[i])) }
  };
}
for (const s of SOLUTIONS) {
  const tr = TEXTS[s.id];
  if (tr) for (const lang of Object.keys(tr)) s.content[lang] = translateSolution(s.content.it, tr[lang]);
}

export const isLive = (entry) => !entry.draft || import.meta.env.DEV;
