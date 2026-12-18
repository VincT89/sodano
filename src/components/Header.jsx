import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { MEDIA, PILLARS } from '../config/media.js';
import { Link, useRouter } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import MegaMenu from './MegaMenu.jsx';
import { CAREERS_TEXT } from '../content/careers.js';

export default function Header() {
  const { t, lang } = useLang();
  const { route } = useRouter();
  const home = pathFor('home', lang);
  // il modulo contatti: nella pagina servizio c'è il suo, altrove si va a quello della home
  const contact = (route.page === 'service' ? route.path : home) + '#contact';
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(null); // categoria con il sottomenu aperto: 'dev', 'sys' o null
  const megaTimer = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // sottomenu delle categorie: si apre al passaggio del mouse (con un attimo di tolleranza) o al clic
  const hover = (area) => {
    if (!window.matchMedia('(hover:hover) and (min-width:1001px)').matches) return;
    clearTimeout(megaTimer.current);
    megaTimer.current = setTimeout(() => setMega(area), area ? 60 : 180);
  };
  useEffect(() => { setMega(null); }, [route.path]);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e) => { if (e.key === 'Escape') { document.querySelector(`[aria-controls="mega-${mega}"]`)?.focus(); setMega(null); } };
    const onDown = (e) => { if (!e.target.closest('.mega-wrap')) setMega(null); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [mega]);

  // menu su telefono: si chiude con Esc o scegliendo una voce
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className={'site-header' + (scrolled ? ' scrolled' : '') + (menu ? ' menu-open' : '')} id="top">
      <Link className="brand" to={home} aria-label="Sodano Consulting">
        <img src={MEDIA.logo} alt="" width="36" height="38" />
        <span>Sodano<em> Consulting</em></span>
      </Link>
      <nav className="nav" id="site-nav" aria-label="Menu" onClick={(e) => { if (e.target.closest('a')) { setMenu(false); setMega(null); } }}>
        <Link to={pathFor('company', lang)}>About</Link>
        {['dev', 'sys', 'sol'].map((a) => (
          <div key={a} className={'mega-wrap' + (mega === a ? ' open' : '')} onMouseEnter={() => hover(a)} onMouseLeave={() => hover(null)}>
            <button type="button" className="mega-btn" aria-expanded={mega === a} aria-controls={'mega-' + a} onClick={() => setMega((m) => (m === a ? null : a))}>
              {PILLARS[a].title}<span className="mega-chev" aria-hidden="true" />
            </button>
            <MegaMenu open={mega === a} area={a} />
          </div>
        ))}
        <Link to={pathFor('careers', lang)}>{CAREERS_TEXT[lang].cta}</Link>
        <Link className="btn btn-primary nav-cta" to={contact}>{t.cta1}</Link>
      </nav>
      <div className="header-right">
        <Link className="btn btn-primary btn-sm header-cta" to={contact}>{t.cta1}</Link>
        <LanguageSwitcher />
        <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu((m) => !m)}>
          {menu ? t.menuClose : t.menuOpen}
        </button>
      </div>
      <span className="page-progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}
