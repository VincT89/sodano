import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import { CONTACTS, STATS } from '../config/media.js';
import { COMPANY_TEXT, TEAM } from '../content/company.js';
import { CAREERS_TEXT } from '../content/careers.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';
import Roadmap from '../components/Roadmap.jsx';
import { useReveal } from '../hooks/useReveal.js';

function Person({ p, c, lead }) {
  return (
    <div className={'person' + (lead ? ' lead' : '')}>
      <img className="person-mono" src={`/assets/team/${p.avatar}.webp`} alt="" width="160" height="160" loading="lazy" decoding="async" />
      <span className="person-text">
        <span className="person-name">{p.name}</span>
        {p.role && <span className="person-role">{c.roles[p.role]}</span>}
      </span>
    </div>
  );
}

/* Pagina Azienda: storia (roadmap), team (albero) e sedi */
export default function CompanyPage() {
  const { t, lang } = useLang();
  const c = COMPANY_TEXT[lang];
  const treeRef = useReveal(0.25);
  return (
    <main className="company">
      <section className="section company-head">
        <div className="wrap">
          <Link className="back page-back" to={pathFor('home', lang)}>← {t.backHome}</Link>
          <div className="grid-2">
            <Reveal>
              <h1 aria-label={t.aboutTitle}><Split text={t.aboutTitle} /></h1>
            </Reveal>
            <Reveal>
              <p className="lead">{t.aboutBody}</p>
              <p className="muted">{t.aboutBody2}</p>
              <div className="stats">
                {STATS.map((s) => (
                  <div className="stat" key={s.key}>
                    <strong>{s.value}{s.suffix}</strong>
                    <span>{t[s.key]}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section company-road" aria-labelledby="road-title">
        <div className="wrap">
          <Reveal>
            <h2 id="road-title">{c.roadTitle}</h2>
            <p className="lead">{c.roadIntro}</p>
          </Reveal>
          <Roadmap text={c} />
        </div>
      </section>

      <section className="section company-team" aria-labelledby="team-title">
        <div className="wrap">
          <Reveal><h2 id="team-title">{c.teamTitle}</h2></Reveal>
          <div className="tree" ref={treeRef}>
            <div className="tree-root">
              {TEAM[0].people.map((p) => <Person key={p.name} p={{ ...p, area: TEAM[0].area }} c={c} lead />)}
            </div>
            <ul className="tree-branches">
              {TEAM.slice(1).map((g) => (
                <li key={g.area} className="tree-branch">
                  <p className="tree-area">{c.areas[g.area]}</p>
                  <ul className="tree-leaves">
                    {g.people.map((p) => <li key={p.name}><Person p={{ ...p, area: g.area }} c={c} /></li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section company-places" aria-labelledby="places-title">
        <div className="wrap grid-2">
          <Reveal>
            <h2 id="places-title">{c.placesTitle}</h2>
            <div className="cta-row">
              <Link className="btn btn-primary" to={pathFor('home', lang) + '#contact'}>{c.contactCta}</Link>
              <Link className="btn btn-ghost" to={pathFor('careers', lang)}>{CAREERS_TEXT[lang].cta}</Link>
            </div>
          </Reveal>
          <div className="offices">
            {CONTACTS.offices.map((o) => (
              <div className="office" key={o.key}>
                <p className="office-type">{t[o.key]}</p>
                <p className="office-city">{o.city}</p>
                <p className="office-line">{o.address}</p>
                <p className="office-line"><a href={o.phoneHref}>{o.phone}</a></p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
