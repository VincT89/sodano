import { useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { Link } from '../router/Router.jsx';
import { pathFor } from '../router/routes.js';
import { CAREERS_TEXT, CV_MAX_MB, CV_TYPES } from '../content/careers.js';
import Reveal from '../components/Reveal.jsx';
import Split from '../components/Split.jsx';

/* Candidature spontanee: il modulo invia dati e CV a public/careers.php, che li manda per email */
const EMPTY = { name: '', email: '', phone: '', area: '', message: '', consent: false, website: '' };
const AREAS = ['dev', 'sys', 'sales', 'marketing', 'admin', 'other'];
const EXT = CV_TYPES.split(',');

export default function CareersPage() {
  const { t, lang } = useLang();
  const c = CAREERS_TEXT[lang];
  const [data, setData] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const startedAt = useRef(Date.now());
  const formRef = useRef(null);
  const fileRef = useRef(null);

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function fileError(f) {
    if (!f) return t.fRequired;
    if (!EXT.some((x) => f.name.toLowerCase().endsWith(x))) return c.cvType;
    if (f.size > CV_MAX_MB * 1024 * 1024) return c.cvSize;
  }

  function pick(e) {
    const f = e.target.files[0] || null;
    setFile(f);
    setErrors((er) => ({ ...er, cv: f ? fileError(f) : undefined }));
  }

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!data.name.trim()) er.name = t.fRequired;
    if (!data.email.trim()) er.email = t.fRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) er.email = t.fInvalidEmail;
    const fe = fileError(file);
    if (fe) er.cv = fe;
    if (!data.consent) er.consent = t.fConsentRequired;
    setErrors(er);
    if (Object.keys(er).length) {
      formRef.current.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    setStatus('sending');
    const body = new FormData();
    for (const [k, v] of Object.entries(data)) body.append(k, k === 'area' ? (v ? c.areas[v] : '') : v);
    body.append('lang', lang);
    body.append('elapsed', String(Date.now() - startedAt.current));
    body.append('cv', file);
    try {
      const r = await fetch('/careers.php', { method: 'POST', body });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || r.status);
      setStatus('ok');
      setData(EMPTY);
      setFile(null);
    } catch {
      setStatus('error');
    }
  }

  const field = (k, lbl, props = {}) => (
    <label className={errors[k] ? 'has-error' : ''}>
      <span>{lbl}</span>
      {props.as === 'textarea'
        ? <textarea name={k} rows="5" value={data[k]} onChange={set(k)} />
        : <input name={k} value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? k + '-err' : undefined} {...props} />}
      {errors[k] && <em className="field-error" id={k + '-err'}>{errors[k]}</em>}
    </label>
  );

  return (
    <main className="company careers">
      <section className="section company-head">
        <div className="wrap">
          <Link className="back page-back" to={pathFor('company', lang)}>← {t.navAbout}</Link>
          <div className="grid-2">
            <Reveal>
              <h1 aria-label={c.title}><Split text={c.title} /></h1>
              <p className="lead">{c.lead}</p>
              <p className="muted">{c.body}</p>
            </Reveal>

            <Reveal className="form-wrap">
              {status === 'ok' ? (
                <div className="form form-done" role="status">
                  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" fill="none" stroke="#E30000" strokeWidth="2.5" /><path d="M17 29l7 7 15-16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw" /></svg>
                  <p className="lead">{c.success}</p>
                  <button type="button" className="btn btn-ghost" onClick={() => { setStatus('idle'); startedAt.current = Date.now(); }}>{c.again}</button>
                </div>
              ) : (
                <form ref={formRef} className="form" onSubmit={submit} noValidate>
                  {field('name', t.fName + ' *', { type: 'text', autoComplete: 'name' })}
                  <div className="row">
                    {field('email', 'Email *', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
                    {field('phone', t.fPhone, { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
                  </div>
                  <fieldset className="chips">
                    <legend>{c.areaLabel}</legend>
                    {AREAS.map((k) => (
                      <label key={k} className={'chip' + (data.area === k ? ' on' : '')}>
                        <input type="radio" name="area" value={k} checked={data.area === k} onChange={set('area')} />
                        {c.areas[k]}
                      </label>
                    ))}
                  </fieldset>
                  {field('message', c.msg, { as: 'textarea' })}

                  <div className={'cv-field' + (errors.cv ? ' has-error' : '')}>
                    <span className="cv-label" id="cv-label">{c.cv} *</span>
                    <div className="cv-row">
                      <button type="button" name="cv" className="btn btn-ghost" aria-describedby="cv-label cv-hint" onClick={() => fileRef.current.click()}>{c.cvPick}</button>
                      <span className="cv-name">{file ? file.name : c.cvNone}</span>
                    </div>
                    <input ref={fileRef} className="cv-input" type="file" accept={CV_TYPES} onChange={pick} tabIndex={-1} aria-hidden="true" />
                    <span className="cv-hint" id="cv-hint">{c.cvHint}</span>
                    {errors.cv && <em className="field-error" role="alert">{errors.cv}</em>}
                  </div>

                  {/* trappola anti-spam: invisibile alle persone, i bot la compilano */}
                  <div className="hp" aria-hidden="true">
                    <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} /></label>
                  </div>

                  <label className={'consent' + (errors.consent ? ' has-error' : '')}>
                    <input type="checkbox" name="consent" checked={data.consent} onChange={set('consent')} aria-invalid={!!errors.consent} />
                    <span>{t.fConsentPre} <a href={pathFor('privacy', lang)} target="_blank" rel="noopener">{t.legalPrivacy}</a> {c.consentPost} *</span>
                  </label>
                  {errors.consent && <em className="field-error">{errors.consent}</em>}

                  <button className="btn btn-primary magnetic" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? t.fSending : c.send}
                  </button>
                  {status === 'error' && <p className="form-error" role="alert">{t.fError}</p>}
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
