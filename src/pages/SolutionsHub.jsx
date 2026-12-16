import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor, liveSolutions } from '../router/routes.js';
import { R4_TEXT, R4_VIDEO, kindOf } from '../content/r4core.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';
import Ph from './Ph.jsx';
import { LOGO_PATH } from '../components/logoPath.js';

/* r4-core: la famiglia dei gestionali. In apertura una "costellazione": il nucleo AI al centro,
   le versioni e r4 Intelligence intorno, collegati da flussi di dati; poi le versioni e il video. */

// posizioni dei nodi in frazioni del riquadro: largo (desktop) e stretto (telefono)
const WIDE = [[0.22, 0.13], [0.78, 0.13], [0.22, 0.87], [0.78, 0.87]];
const NARROW = [[0.26, 0.11], [0.74, 0.11], [0.26, 0.89], [0.74, 0.89]];

// un collegamento a una pagina passa dal router; un'ancora nella stessa pagina resta un link normale
const Go = ({ to, ...p }) => (to.startsWith('#') ? <a href={to} {...p} /> : <Link to={to} {...p} />);

// logo S nel colore che ha dentro ciascun gestionale
const LOGO_COLOR = { r4parking: '#8B8CF8', r4insurance: '#0B488C' };
const STEP = 4200;

function Constellation({ nodes, r, head }) {
  const stage = useRef(null);
  const [size, setSize] = useState({ w: 680, h: 620 });
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false); // fermo mentre il puntatore o il focus sono sullo schema

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);

  // il nucleo "parla" a turno con ogni versione; si ferma mentre l'utente la sta guardando
  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setActive((a) => (a + 1) % nodes.length), STEP);
    return () => clearInterval(id);
  }, [hold, nodes.length]);

  const narrow = size.w < 560;
  const pos = narrow ? NARROW : WIDE;
  const cx = size.w / 2;
  const cy = size.h / 2;
  const half = narrow ? 30 : 36; // metà altezza della scheda: la linea parte dal suo bordo
  const R = Math.min(size.w, size.h);
  const f = (n) => n.toFixed(1);
  const links = nodes.map((_, i) => {
    const x = pos[i][0] * size.w;
    const y = pos[i][1] * size.h + (pos[i][1] < 0.5 ? half : -half);
    const my = (y + cy) / 2;
    return `M${f(x)} ${f(y)} C${f(x)} ${f(my)} ${f(cx + (x - cx) * 0.3)} ${f(cy)} ${f(cx)} ${f(cy)}`;
  });
  const a = nodes[active];

  return (
    <div className="r4-const">
      {head}
      <div className="r4-stage-wrap" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        <div className={'r4-stage' + (hold ? ' hold' : '')} ref={stage}>
          <svg className="r4-links" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
            <defs>
              <radialGradient id="r4-glow"><stop offset="0" stopColor="#E30000" stopOpacity=".35" /><stop offset="1" stopColor="#E30000" stopOpacity="0" /></radialGradient>
            </defs>
            <circle cx={cx} cy={cy} r={R * 0.42} fill="url(#r4-glow)" />
            <g className="r4-orbits" style={{ transformOrigin: `${f(cx)}px ${f(cy)}px` }}>
              <circle cx={cx} cy={cy} r={R * 0.24} />
              <circle cx={cx} cy={cy} r={R * 0.34} className="far" />
            </g>
            {/* onda che parte dal nucleo a ogni cambio di versione */}
            <circle key={'w' + active} className="r4-wave" cx={cx} cy={cy} r={R * 0.08} />
            {links.map((d, i) => (
              <g key={i} className={i === active ? 'on' : ''}>
                <path className="r4-link" d={d} />
                <circle className="r4-pulse" r="3">
                  <animateMotion dur={i === active ? '1.4s' : '2.8s'} begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
                </circle>
                <circle className="r4-pulse r4-pulse-back" r="2.5">
                  <animateMotion dur="2.8s" begin={`${i * 0.6 + 1.4}s`} repeatCount="indefinite" path={d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
                </circle>
              </g>
            ))}
          </svg>

          <div className="r4-core" aria-hidden="true">
            <span className="r4-orb" />
            <svg className="r4-rings" viewBox="-60 -60 120 120">
              <ellipse rx="56" ry="18" />
              <ellipse rx="56" ry="18" transform="rotate(60)" />
              <ellipse rx="56" ry="18" transform="rotate(-60)" />
            </svg>
            <span className="r4-core-name">r4-core</span>
          </div>

          {nodes.map((n, i) => (
            <Go
              key={n.id}
              to={n.to}
              className={'r4-node' + (i === active ? ' on' : '')}
              style={{ left: pos[i][0] * 100 + '%', top: pos[i][1] * 100 + '%' }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="r4-node-icon" aria-hidden="true">
                <svg viewBox="0 0 486 514"><path d={LOGO_PATH} fill={LOGO_COLOR[n.id] || '#E30000'} fillRule="evenodd" /></svg>
              </span>
              <span className="r4-node-text">
                <span className="r4-node-kind">{r[n.kind]}</span>
                <span className="r4-node-name">{n.name}</span>
              </span>
              {/* barra del tempo: mostra che fra poco tocca alla versione successiva */}
              {i === active && <span key={'b' + active} className="r4-node-bar" style={{ animationDuration: STEP + 'ms' }} aria-hidden="true" />}
            </Go>
          ))}
        </div>
      </div>

      <div className="r4-panel" aria-live="polite">
        <p className="r4-panel-kind">{r[a.kind]} · {a.name}</p>
        <p className="r4-panel-text">{a.note}</p>
        <Go className="r4-panel-link" to={a.to}>{r.open} {a.name} →</Go>
      </div>
    </div>
  );
}

function DemoVideo({ label }) {
  const box = useRef(null);
  const ref = useRef(null);
  // parte da solo (senza audio) quando è in vista e si ferma quando esce; i comandi restano per audio e pausa
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  // entrando nello schermo lo schermo si raddrizza e si allarga (--p da 0 a 1)
  useEffect(() => {
    const el = box.current;
    if (prefersReducedMotion()) { el.style.setProperty('--p', 1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.6)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="r4-video-stage" ref={box}>
      <div className="r4-video">
        <video ref={ref} src={R4_VIDEO.src} poster={R4_VIDEO.poster} width={R4_VIDEO.w} height={R4_VIDEO.h} muted loop playsInline autoPlay controls preload="metadata" aria-label={label} />
      </div>
    </div>
  );
}

export default function SolutionsHub() {
  const { t, lang } = useLang();
  const r = R4_TEXT[lang];
  const items = liveSolutions(lang);
  const nodes = [
    ...items.slice(0, 3).map((s) => ({ id: s.id, name: s.content[lang].name, kind: kindOf(s.id), note: r.notes[s.id], to: pathFor('solution', lang, s.id) })),
    { id: 'intel', name: r.intel.name, kind: 'ai', note: r.intel.lead, to: '#r4-intelligence' }
  ];

  return (
    <main className="sol-hub r4">
      <section className="r4-hero">
        <div className="wrap">
          <Constellation nodes={nodes} r={r} head={
            <Reveal className="r4-head">
              <Link className="back page-back" to={pathFor('home', lang)}>← {t.backHome}</Link>
              <p className="r4-kicker">{r.kicker}</p>
              <h1 aria-label={r.title}><Split text={r.title} /></h1>
              <p className="lead">{r.lead}</p>
            </Reveal>
          } />
        </div>
      </section>

      <section className="r4-sec r4-versions" aria-labelledby="r4-versions-title">
        <div className="wrap">
          <Reveal className="r4-sec-head">
            <h2 id="r4-versions-title">{r.versionsTitle}</h2>
            <p className="lead">{r.versionsLead}</p>
          </Reveal>
          <ul className="r4-cards">
            {items.map((s) => {
              const c = s.content[lang];
              return (
                <li key={s.id}>
                  <Link to={pathFor('solution', lang, s.id)}>
                    {c.hero && <span className="r4-shot"><img src={c.hero.src} alt="" width={c.hero.w} height={c.hero.h} loading="lazy" decoding="async" /></span>}
                    <span className="r4-card-body">
                      <span className="sol-name">{c.name}</span>
                      <span className="sol-tag"><Ph text={c.tagline} /></span>
                      {r.notes[s.id] && (
                        <span className={'r4-card-note ' + kindOf(s.id)}>
                          <strong>{r[kindOf(s.id)]}</strong>{r.notes[s.id]}
                        </span>
                      )}
                      <span className="sol-more">{r.open} →</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="r4-sec r4-intel" id="r4-intelligence" aria-labelledby="r4-intel-title">
        <div className="wrap">
          <Reveal className="r4-intel-head">
            <div>
              <p className="r4-kicker">{r.intel.kicker}</p>
              <h2 id="r4-intel-title">{r.intel.name}</h2>
            </div>
            <p className="lead">{r.intel.lead}</p>
          </Reveal>
          <DemoVideo label={r.intel.video} />
          <ul className="r4-points">
            {r.intel.points.map((p) => (
              <li key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="r4-cta">
        <div className="wrap">
          <Reveal className="r4-cta-in">
            <div>
              <h2>{r.ctaTitle}</h2>
              <p className="lead">{r.ctaText}</p>
            </div>
            <Link className="btn btn-primary" to={pathFor('home', lang) + '#contact'}>{t.cta1}</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
