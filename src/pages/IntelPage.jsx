import { Fragment, useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import { INTEL_TEXT, CHAT_IMGS, MKT_IMGS, intelImg } from '../content/r4intel.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';
import DemoVideo from '../components/DemoVideo.jsx';

/* Pagina R4 Intelligence: cosa fa la dashboard, mostrato con i fotogrammi della demo */

const Shot = ({ name, alt, eager }) => {
  const i = intelImg(name);
  return <img src={i.src} alt={alt} width={i.w} height={i.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
};

// schema a colonne collegate da flussi di dati (in colonna su telefono)
function Flow({ title, cols, note }) {
  const label = cols.map((c) => c.hub || c.nodes.map((n) => n.t).join(', ')).join(' → ');
  return (
    <figure className="flow-box">
      <figcaption className="flow-title">{title}</figcaption>
      <div className="flow" role="img" aria-label={title + ': ' + label}>
        {cols.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="flow-link" aria-hidden="true" style={{ '--i': i }}><i /><i /></span>}
            <div className={'flow-col' + (c.hub ? ' hub' : '')} aria-hidden="true">
              {c.hub ? (
                <div className="flow-hub"><span className="flow-orb"><b>{c.hub}</b></span>{c.d && <small>{c.d}</small>}</div>
              ) : c.nodes.map((n) => (
                <div className="flow-node" key={n.t}>
                  <b>{n.t}</b>{n.v && <strong>{n.v}</strong>}{n.d && <small>{n.d}</small>}
                </div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
      {note && <p className="flow-note">{note}</p>}
    </figure>
  );
}

// vetrina: elenco a sinistra, immagine a destra; scorre da sola e si ferma mentre la si guarda
function Showcase({ items, imgs, label }) {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setOn((a) => (a + 1) % items.length), 5200);
    return () => clearInterval(id);
  }, [hold, items.length]);
  return (
    <div className="ri-show" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <ul className="ri-show-list" aria-label={label}>
        {items.map((it, i) => (
          <li key={it.q}>
            <button type="button" className={i === on ? 'on' : ''} aria-pressed={i === on} onClick={() => setOn(i)}>
              <span className="ri-show-q">{it.q}</span>
              <span className="ri-show-a">{it.a}</span>
              {i === on && !hold && <span key={'b' + on} className="ri-show-bar" aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
      <div className="ri-show-media">
        {imgs.map((n, i) => (
          <div key={n} className={'ri-frame' + (i === on ? ' on' : '')} aria-hidden={i !== on}>
            <Shot name={n} alt={items[i].q} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function IntelPage() {
  const { t, lang } = useLang();
  const c = INTEL_TEXT[lang];
  const contact = pathFor('home', lang) + '#contact';

  return (
    <main className="intel">
      <section className="ri-hero">
        <div className="wrap">
          <Reveal className="ri-head">
            <Link className="back page-back" to={pathFor('solutions', lang)}>← {c.back}</Link>
            <p className="r4-kicker">{c.kicker}</p>
            <h1 aria-label={c.title}><Split text={c.title} /></h1>
            <p className="lead">{c.lead}</p>
            <div className="ri-actions">
              <Link className="btn btn-primary" to={contact}>{t.cta1}</Link>
              <a className="btn btn-ghost" href="#demo">{c.demo}</a>
            </div>
          </Reveal>
          <div id="demo" className="ri-demo"><DemoVideo label={c.video} /></div>
        </div>
      </section>

      <section className="r4-sec">
        <div className="wrap">
          <Reveal className="r4-sec-head">
            <h2>{c.integ.title}</h2>
            <p className="lead">{c.integ.lead}</p>
          </Reveal>
          <Reveal><Flow title={c.flows.howTitle} cols={c.flows.how} /></Reveal>
          <ul className="r4-points">
            {c.integ.points.map((p) => <li key={p.t}><h3>{p.t}</h3><p>{p.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="r4-sec ri-split">
        <div className="wrap ri-row rev">
          <Reveal className="ri-text">
            <h2>{c.dash.title}</h2>
            <p className="lead">{c.dash.lead}</p>
          </Reveal>
          <Reveal className="ri-frame on ri-still"><Shot name="panoramica" alt={c.dash.alt} /></Reveal>
        </div>
      </section>

      <section className="r4-sec ri-chat">
        <div className="wrap">
          <Reveal className="r4-sec-head">
            <h2>{c.chat.title}</h2>
            <p className="lead">{c.chat.lead}</p>
          </Reveal>
          <Reveal><Flow title={c.flows.askTitle} cols={c.flows.ask} note={c.flows.demoData} /></Reveal>
          <Showcase items={c.chat.items} imgs={CHAT_IMGS} label={c.chat.title} />
        </div>
      </section>

      <section className="r4-sec ri-split">
        <div className="wrap ri-row">
          <Reveal className="ri-text">
            <h2>{c.fav.title}</h2>
            <p className="lead">{c.fav.lead}</p>
          </Reveal>
          <Reveal className="ri-frame on ri-still"><Shot name="preferiti" alt={c.fav.alt} /></Reveal>
        </div>
      </section>

      <section className="r4-sec ri-mkt">
        <div className="wrap">
          <Reveal className="r4-sec-head">
            <h2>{c.mkt.title}</h2>
            <p className="lead">{c.mkt.lead}</p>
          </Reveal>
          <Reveal><Flow title={c.flows.mktTitle} cols={c.flows.mkt} note={c.flows.demoData} /></Reveal>
          <Showcase items={c.mkt.items} imgs={MKT_IMGS} label={c.mkt.title} />
          <p className="ri-note">{c.note}</p>
        </div>
      </section>

      <section className="r4-cta">
        <div className="wrap">
          <Reveal className="r4-cta-in">
            <div>
              <h2>{c.ctaTitle}</h2>
              <p className="lead">{c.ctaText}</p>
            </div>
            <Link className="btn btn-primary" to={contact}>{t.cta1}</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
