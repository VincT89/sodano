import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import { intelImg } from '../content/r4intel.js';
import Reveal from './Reveal.jsx';

/* Home, prima dei contatti: sviluppo su misura, R4-core e R4 Intelligence in breve */
const TEXT = {
  it: {
    title: 'Software che lavora per te',
    lead: 'Sviluppiamo su misura e abbiamo i nostri prodotti: gestionali in cloud e una dashboard intelligente per leggere i dati della tua azienda.',
    items: {
      dev: { t: 'Sviluppo su misura', d: 'Siti ed e-commerce, web app e gestionali, integrazioni e API, business intelligence e IA, app mobile: costruiti intorno a come lavori.', cta: 'Scopri lo sviluppo' },
      core: { t: 'R4-core', d: 'La famiglia dei nostri gestionali in cloud, con l’IA integrata: una versione per ogni settore e moduli su misura quando servono.', cta: 'Scopri R4-core' },
      intel: { t: 'R4 Intelligence', d: 'La dashboard intelligente che si adatta alla tua azienda: si collega ai tuoi software, si aggiorna da sola e risponde alle domande sui tuoi numeri.', cta: 'Scopri R4 Intelligence' }
    }
  },
  en: {
    title: 'Software that works for you',
    lead: 'We build custom software and have our own products: cloud management software and a smart dashboard that reads your company data.',
    items: {
      dev: { t: 'Custom development', d: 'Websites and e-commerce, web apps and management software, integrations and APIs, business intelligence and AI, mobile apps: built around the way you work.', cta: 'Explore development' },
      core: { t: 'R4-core', d: 'Our family of cloud management software with built-in AI: a version for every industry and custom modules when needed.', cta: 'Explore R4-core' },
      intel: { t: 'R4 Intelligence', d: 'The smart dashboard that adapts to your business: it connects to your software, updates on its own and answers questions about your figures.', cta: 'Explore R4 Intelligence' }
    }
  },
  de: {
    title: 'Software, die für Sie arbeitet',
    lead: 'Wir entwickeln maßgeschneidert und haben eigene Produkte: Verwaltungssoftware in der Cloud und ein intelligentes Dashboard, das Ihre Unternehmensdaten liest.',
    items: {
      dev: { t: 'Individuelle Entwicklung', d: 'Websites und E-Commerce, Web-Apps und Verwaltungssoftware, Integrationen und APIs, Business Intelligence und KI, mobile Apps: rund um Ihre Arbeitsweise gebaut.', cta: 'Entwicklung entdecken' },
      core: { t: 'R4-core', d: 'Unsere Familie von Cloud-Verwaltungssoftware mit integrierter KI: eine Version für jede Branche und maßgeschneiderte Module bei Bedarf.', cta: 'R4-core entdecken' },
      intel: { t: 'R4 Intelligence', d: 'Das intelligente Dashboard, das sich Ihrem Unternehmen anpasst: Es verbindet sich mit Ihrer Software, aktualisiert sich selbst und beantwortet Fragen zu Ihren Zahlen.', cta: 'R4 Intelligence entdecken' }
    }
  },
  nl: {
    title: 'Software die voor u werkt',
    lead: 'We ontwikkelen op maat en hebben eigen producten: beheersoftware in de cloud en een slim dashboard dat uw bedrijfsgegevens leest.',
    items: {
      dev: { t: 'Ontwikkeling op maat', d: 'Websites en e-commerce, webapps en beheersoftware, koppelingen en API’s, business intelligence en AI, mobiele apps: gebouwd rond uw manier van werken.', cta: 'Ontdek ontwikkeling' },
      core: { t: 'R4-core', d: 'Onze familie cloudbeheersoftware met geïntegreerde AI: een versie voor elke sector en modules op maat wanneer nodig.', cta: 'Ontdek R4-core' },
      intel: { t: 'R4 Intelligence', d: 'Het slimme dashboard dat zich aanpast aan uw bedrijf: het koppelt met uw software, werkt zichzelf bij en beantwoordt vragen over uw cijfers.', cta: 'Ontdek R4 Intelligence' }
    }
  }
};

export default function Focus() {
  const { lang } = useLang();
  const c = TEXT[lang];
  const [on, setOn] = useState(2);
  const cards = [
    { k: 'dev', to: pathFor('home', lang) + '#services', img: '/assets/services/websites.webp' },
    { k: 'core', to: pathFor('solutions', lang), img: '/assets/r4-agency/dashboard-desktop.webp' },
    { k: 'intel', to: pathFor('intel', lang), img: intelImg('panoramica').src }
  ];
  return (
    <section className="r4-sec focus" aria-labelledby="focus-title">
      <div className="wrap">
        <Reveal className="r4-sec-head">
          <h2 id="focus-title">{c.title}</h2>
          <p className="lead">{c.lead}</p>
        </Reveal>
        {/* pannelli affiancati: quello attivo si allarga e mostra testo e link */}
        <ul className="focus-panels">
          {cards.map(({ k, to, img }, i) => (
            <li key={k} className={i === on ? 'on' : ''} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <Link to={to}>
                <img src={img} alt="" loading="lazy" decoding="async" />
                <span className="focus-body">
                  <span className="focus-name">{c.items[k].t}</span>
                  <span className="focus-text">{c.items[k].d}</span>
                  <span className="sol-more">{c.items[k].cta} →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
