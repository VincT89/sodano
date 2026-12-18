import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { STATS } from '../config/media.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';
import Reveal from './Reveal.jsx';
import Split from './Split.jsx';
import { CLIENTS } from '../content/clients.js';

const BELT = CLIENTS.filter((c) => !c.top);
import { COMPANY_TEXT } from '../content/company.js';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setN(value); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 1600);
        setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <strong ref={ref}>{n}{suffix}</strong>;
}

export default function About() {
  const { t, lang } = useLang();
  return (
    <section className="section about" id="about">
      <div className="wrap grid-2">
        <Reveal>
          <p className="label">{t.navAbout}</p>
          <h2 aria-label={t.aboutTitle}><Split text={t.aboutTitle} /></h2>
        </Reveal>
        <Reveal>
          <p className="lead">{t.aboutBody}</p>
          <p className="muted">{t.aboutBody2}</p>
          <Link className="about-more" to={pathFor('company', lang)}>{COMPANY_TEXT[lang].moreCompany} →</Link>
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.key}>
                <Counter value={s.value} suffix={s.suffix} />
                <span>{t[s.key]}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="clients" aria-label={t.clientsLabel} role="group">
        <ul className="sr-only">{CLIENTS.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
        {/* un solo nastro con tutti i clienti, ripetuto due volte per un giro continuo: sullo schermo ogni logo compare una volta */}
        <ul className="clients-top wrap" aria-hidden="true">
          {CLIENTS.filter((c) => c.top).map((c) => (
            <li key={c.name}><img src={c.src} alt="" width={c.w} height={c.h} style={{ '--h': c.size + 'px' }} decoding="async" /></li>
          ))}
        </ul>
        <div className="belt" aria-hidden="true">
          <div className="belt-track">
            {[...BELT, ...BELT].map((c, i) => (
              <div className="belt-cell" key={i}>
                <img src={c.src} alt="" width={c.w} height={c.h} style={{ '--h': c.size + 'px' }} decoding="async" />
                {c.caption && <span>{c.caption}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
