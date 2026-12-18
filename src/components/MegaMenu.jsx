import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, liveSolutions } from '../router/routes.js';
import { PILLARS, MEDIA } from '../config/media.js';
import { intelImg } from '../content/r4intel.js';
import { SERVICES } from '../content/services.js';
import { isLive } from '../content/solutions.js';
import { MENU_TEXT } from '../content/menu.js';

/* Sottomenu di una categoria (Developer, System, Solutions): a sinistra le voci, a destra l'immagine
   della voce sotto il mouse (o con il focus). */

const COVER = { dev: '/assets/services/websites.webp', sys: '/assets/services/infra.webp', sol: MEDIA.pillars.sol };

function itemsFor(area, lang, m) {
  // Solutions: la pagina R4-core, le sue versioni e R4 Intelligence
  if (area === 'sol') return [
    { id: 'hub', title: 'R4-core', desc: m.hub, path: pathFor('solutions', lang), img: MEDIA.pillars.sol },
    ...liveSolutions(lang).map((s) => ({ id: s.id, title: s.content[lang].name, desc: s.content[lang].tagline, path: pathFor('solution', lang, s.id), img: s.content.it.hero?.src })),
    { id: 'intel', title: 'R4 Intelligence', desc: m.intel, path: pathFor('intel', lang), img: intelImg('panoramica').src }
  ];
  return SERVICES.filter((s) => s.pillar === area && isLive(s) && s.content[lang])
    .sort((a, b) => a.item - b.item)
    .map((s) => ({ id: s.id, title: s.content[lang].title, desc: m[s.id], path: pathFor('service', lang, s.id), img: s.image }));
}

export default function MegaMenu({ open, area }) {
  const { lang } = useLang();
  const m = MENU_TEXT[lang];
  const [hot, setHot] = useState(null);
  useEffect(() => { if (!open) setHot(null); }, [open]);

  const items = itemsFor(area, lang, m);
  const cur = hot && items.find((x) => x.id === hot);
  const img = cur?.img || COVER[area];

  return (
    <div className="mega step2" id={'mega-' + area} hidden={!open}>
      <div className="mega-inner">
        <div className="mega-detail" style={{ '--accent': PILLARS[area].accent }}>
          <div className="mega-list">
            <p className="mega-head">{PILLARS[area].title}</p>
            <ul onMouseLeave={() => setHot(null)}>
              {items.map((x) => (
                <li key={x.id}>
                  <Link to={x.path} onMouseEnter={() => setHot(x.id)} onFocus={() => setHot(x.id)} className={hot === x.id ? 'hot' : ''}>
                    <span>{x.title}</span><small>{x.desc}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mega-preview" aria-hidden="true">
            {[...new Set([COVER[area], ...items.map((x) => x.img).filter(Boolean)])].map((src) => (
              <img key={src} src={src} alt="" loading="lazy" decoding="async" className={src === img ? 'on' : ''} />
            ))}
            <span className="mega-caption">{cur?.title || PILLARS[area].title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
