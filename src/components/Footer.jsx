import { useLang } from '../i18n/LanguageContext.jsx';
import { useConsent } from '../consent/ConsentContext.jsx';
import { MEDIA, COMPANY, CONTACTS, OFFICE_PHONES, PILLARS } from '../config/media.js';
import { Link } from '../router/Router.jsx';
import { pathFor, liveServices, liveSolutions } from '../router/routes.js';
import { CAREERS_TEXT } from '../content/careers.js';

export default function Footer() {
  const { t, lang } = useLang();
  const services = liveServices(lang);
  const solutions = liveSolutions(lang);
  const { openPreferences } = useConsent();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src={MEDIA.logo} alt="" width="34" height="36" />
          <div>
            <p className="footer-name">{COMPANY.name}</p>
            <p>{COMPANY.address}</p>
            <p>{t.vat} {COMPANY.vat} · {t.capital} {COMPANY.capital}{COMPANY.rea ? ` · REA ${COMPANY.rea}` : ''}</p>
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-head">{t.navContact}</p>
          <a href={'mailto:' + CONTACTS.email}>{CONTACTS.email}</a>
          <a href={'mailto:' + CONTACTS.pec}>PEC {CONTACTS.pec}</a>
          {OFFICE_PHONES.map((o) => <a key={o.key} href={o.phoneHref}>{o.city} · {o.phone}</a>)}
          <Link to={pathFor('careers', lang)}>{CAREERS_TEXT[lang].cta}</Link>
        </div>
        {services.length > 0 && (
          <div className="footer-col footer-services">
            <p className="footer-head">{t.navServices}</p>
            {/* servizi raggruppati per area, in righe compatte */}
            {['dev', 'sys'].map((area) => {
              const list = services.filter((x) => x.pillar === area);
              return list.length > 0 && (
                <div className="footer-area" key={area}>
                  <span className="footer-area-name">{PILLARS[area].title}</span>
                  <span className="footer-area-links">
                    {list.map((x) => <Link key={x.id} to={pathFor('service', lang, x.id)}>{x.content[lang].title}</Link>)}
                  </span>
                </div>
              );
            })}
            {solutions.length > 0 && (
              <div className="footer-area">
                {/* una sola voce: dalla pagina delle soluzioni si sceglie il prodotto */}
                <Link className="footer-area-name" to={pathFor('solutions', lang)}>{t.navSolutions}</Link>
              </div>
            )}
          </div>
        )}
        <div className="footer-col">
          <p className="footer-head">{t.legal}</p>
          <Link to={pathFor('privacy', lang)}>{t.legalPrivacy}</Link>
          <Link to={pathFor('cookie', lang)}>{t.legalCookie}</Link>
          <button type="button" className="footer-link" onClick={openPreferences}>{t.ckManage}</button>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY.name} · {t.rights}</span>
        <span>Developer · Solutions · System</span>
      </div>
    </footer>
  );
}
