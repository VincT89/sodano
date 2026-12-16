import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, liveSolutions } from '../router/routes.js';
import { PILLARS, MEDIA } from '../config/media.js';
import { SERVICES } from '../content/services.js';
import { isLive } from '../content/solutions.js';
import { MENU_TEXT } from '../content/menu.js';

/* Sottomenu Servizi: prima le tre aree; scelta un'area, a sinistra le voci e a destra l'immagine
   della voce sotto il mouse (o con il focus). */

const AREAS = ['dev', 'sol', 'sys'];
const COVER = { dev: '/assets/services/websites.webp', sol: MEDIA.pillars.sol, sys: '/assets/services/infra.webp' };

function itemsFor(area, lang, t, m) {
  if (area === 'sol') {
    const hub = pathFor('solutions', lang);
    return [
      ...(hub ? [{ id: 'hub', title: t.solHubTitle, desc: m.hub, path: hub, img: MEDIA.pillars.sol }] : []),
      ...liveSolutions(lang).map((s) => ({ id: s.id, title: s.content[lang].name, desc: s.content[lang].tagline, path: pathFor('solution', lang, s.id), img: s.content.it.hero?.src }))
    ];
  }
  return SERVICES.filter((s) => s.pillar === area && isLive(s) && s.content[lang])
    .sort((a, b) => a.item - b.item)
    .map((s) => ({ id: s.id, title: s.content[lang].title, desc: m[s.id], path: pathFor('service', lang, s.id), img: s.image }));
}

export default function MegaMenu({ open }) {
  const { t, lang } = useLang();
  const m = MENU_TEXT[lang];
  const [area, setArea] = useState(null);
  const [hot, setHot] = useState(null);
  const listRef = useRef(null);
  const tilesRef = useRef(null);

  // a menu chiuso si riparte dalle tre aree
  useEffect(() => { if (!open) { setArea(null); setHot(null); } }, [open]);
  // scelta un'area, il focus va alla prima voce; tornando indietro, alla tessera dell'area
  const choose = (a) => { setHot(null); setArea(a); requestAnimationFrame(() => listRef.current?.querySelector('a')?.focus({ preventScroll: true })); };
  const back = () => { const prev = area; setArea(null); requestAnimationFrame(() => tilesRef.current?.querySelector(`[data-area="${prev}"]`)?.focus({ preventScroll: true })); };

  const items = area ? itemsFor(area, lang, t, m) : [];
  const img = (hot && items.find((x) => x.id === hot)?.img) || (area && COVER[area]);

  return (
    <div className={'mega' + (area ? ' step2' : '')} id="mega" hidden={!open}>
      <div className="mega-inner">
        {!area ? (
          <ul className="mega-areas" ref={tilesRef}>
            {AREAS.map((a) => (
              <li key={a}>
                <button type="button" data-area={a} onClick={() => choose(a)} style={{ '--accent': PILLARS[a].accent }}>
                  <img src={COVER[a]} alt="" loading="lazy" decoding="async" />
                  <span className="mega-area-text">
                    <span className="mega-area-name">{PILLARS[a].title}</span>
                    <span className="mega-area-desc">{t[a].desc}</span>
                  </span>
                  <span className="mega-arrow" aria-hidden="true">→</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mega-detail" style={{ '--accent': PILLARS[area].accent }}>
            <div className="mega-list">
              <button type="button" className="mega-back" onClick={back}>← {t.navServices}</button>
              <p className="mega-head">{PILLARS[area].title}</p>
              <ul ref={listRef} onMouseLeave={() => setHot(null)}>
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
              <span className="mega-caption">{(hot && items.find((x) => x.id === hot)?.title) || PILLARS[area].title}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
