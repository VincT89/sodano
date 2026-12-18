import { useEffect, useRef, useState } from 'react';
import { STEPS } from '../content/company.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';

/* Roadmap: una navicella vola da sola da un pianeta (anno) all'altro; arrivata, il pianeta si accende
   e sotto compare il testo della tappa. Con le frecce (pulsanti o tastiera) la si guida a mano:
   accelera, frena da sola e, passando su un pianeta, ne mostra la tappa. */

const N = STEPS.length;
const W = 1400, H = 400;
const SIZES = [28, 22, 32, 24, 36, 26, 34, 28, 44]; // diametro dei pianeti, in px
const PTS = STEPS.map((_, i) => [70 + (i * (W - 140)) / (N - 1), [260, 125, 240, 110, 230, 115, 235, 120, 205][i]]);
const NODES = [[-60, 340], ...PTS, [W + 80, 70]]; // ingresso da sinistra, uscita in alto a destra
const SEGS = NODES.slice(1).map((b, i) => {
  const a = NODES[i], dx = (b[0] - a[0]) * 0.55;
  return [a, [a[0] + dx, a[1]], [b[0] - dx, b[1]], b];
});
const bez = ([a, b, c, d], t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
};
const LENS = SEGS.map((s) => {
  let l = 0, p = s[0];
  for (let i = 1; i <= 60; i++) { const q = bez(s, i / 60); l += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; }
  return l;
});
const AT = LENS.reduce((acc, l) => [...acc, acc[acc.length - 1] + l], [0]); // pianeta i a AT[i + 1]
const TOTAL = AT[AT.length - 1];
const START = AT[1] - 140;
const locate = (len) => {
  let i = 0;
  while (i < LENS.length - 1 && len > AT[i + 1]) i++;
  return [i, Math.min(1, Math.max(0, (len - AT[i]) / LENS[i]))];
};
function cut([a, b, c, d], t) {
  const l = (p, q) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const ab = l(a, b), bc = l(b, c), cd = l(c, d), abc = l(ab, bc), bcd = l(bc, cd), m = l(abc, bcd);
  return [[a, ab, abc, m], [m, bcd, cd, d]];
}
// tratto di rotta tra due posizioni
function route(from, to) {
  if (to - from < 0.5) return '';
  const [i0, t0] = locate(from), [i1, t1] = locate(to);
  const parts = [];
  for (let i = i0; i <= i1; i++) {
    const a = i === i0 ? t0 : 0, b = i === i1 ? t1 : 1;
    const right = cut(SEGS[i], a)[1];
    parts.push(cut(right, a >= 1 ? 0 : (b - a) / (1 - a))[0]);
  }
  return 'M' + parts[0][0] + parts.map(([, b, c, d]) => ` C${b} ${c} ${d}`).join('');
}
// stelle fisse, sempre uguali
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return [(r(1) * 100).toFixed(2), (r(2) * 100).toFixed(2), r(3) < 0.15 ? 2 : 1, (0.15 + r(4) * 0.45).toFixed(2)];
});

const SPEED = 0.6;   // unità di rotta al millisecondo
const STOP = 1800;   // sosta su ogni pianeta, per leggere
const TAIL = 260;
const ACC = 0.0009;  // accelerazione in guida manuale
const VMAX = 0.42;   // velocità massima in guida manuale
const NEAR = 45;     // distanza entro cui si "atterra" su un pianeta

export default function Roadmap({ text }) {
  const [pos, setPos] = useState(START);       // la navicella entra e raggiunge il primo pianeta
  const [target, setTarget] = useState(0);     // pianeta verso cui va (N = uscita)
  const [shown, setShown] = useState(-1);      // tappa mostrata nel testo
  const [state, setState] = useState('idle');  // idle, run, pause, done
  const [size, setSize] = useState({ w: W, h: H });
  const [still, setStill] = useState(false);
  const stageRef = useRef(null);
  const posRef = useRef(START);
  const targetRef = useRef(0);
  const waitRef = useRef(0);
  const dirRef = useRef(0);   // freccia tenuta premuta: -1, 0, 1
  const velRef = useRef(0);
  const [vel, setVel] = useState(0);
  const inView = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    if (prefersReducedMotion()) {
      setStill(true);
      posRef.current = AT[1]; setPos(AT[1]); setShown(0); setState('done');
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      if (e.isIntersecting) setState((s) => (s === 'idle' ? 'run' : s));
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); ro.disconnect(); };
  }, []);

  useEffect(() => {
    if (state !== 'run') return;
    let raf = 0, last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last); last = now;
      if (waitRef.current > 0) {
        waitRef.current -= dt;
        if (waitRef.current <= 0) { targetRef.current += 1; setTarget(targetRef.current); }
      } else {
        const goal = targetRef.current >= N ? TOTAL : AT[targetRef.current + 1];
        const dir = Math.sign(goal - posRef.current) || 1;
        // più è lontana la meta, più va veloce; rallenta arrivando
        let p = posRef.current + dir * Math.max(SPEED, Math.abs(goal - posRef.current) / 400) * dt;
        if ((dir > 0 && p >= goal) || (dir < 0 && p <= goal)) {
          p = goal;
          if (targetRef.current >= N) { posRef.current = p; setPos(p); setState('done'); return; }
          setShown(targetRef.current);
          waitRef.current = targetRef.current === N - 1 ? 1400 : STOP;
        }
        posRef.current = p; setPos(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  // guida manuale
  useEffect(() => {
    if (state !== 'manual') return;
    let raf = 0, last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last); last = now;
      const dir = dirRef.current;
      let v = velRef.current;
      v = dir ? v + dir * ACC * dt : v * Math.pow(0.993, dt);
      v = Math.max(-VMAX, Math.min(VMAX, v));
      if (!dir && Math.abs(v) < 0.004) v = 0;
      let p = posRef.current + v * dt;
      if (p < START) { p = START; v = 0; }
      if (p > AT[N]) { p = AT[N]; v = 0; }
      velRef.current = v; posRef.current = p;
      setPos(p); setVel(v);
      for (let i = 0; i < N; i++) if (Math.abs(p - AT[i + 1]) < NEAR) { setShown(i); break; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const steer = (d) => {
    if (still) { const i = Math.max(0, Math.min(N - 1, (shown < 0 ? 0 : shown) + (d || 0))); if (d) goTo(i); return; }
    dirRef.current = d;
    if (d) { waitRef.current = 0; setState('manual'); }
  };
  // frecce della tastiera, solo mentre la roadmap è sullo schermo
  const steerRef = useRef(steer);
  steerRef.current = steer;
  useEffect(() => {
    const down = (e) => {
      if (!inView.current || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); if (!e.repeat) steerRef.current(e.key === 'ArrowRight' ? 1 : -1); }
    };
    const up = (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') steerRef.current(0); };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);
  // dal punto in cui si trova, il pilota automatico riparte verso il pianeta successivo
  const autopilot = () => {
    dirRef.current = 0; velRef.current = 0; setVel(0);
    let i = 0;
    while (i < N && AT[i + 1] < posRef.current - 1) i++;
    if (i >= N) i = N - 1;
    targetRef.current = i; setTarget(i); waitRef.current = 0;
    setState('run');
  };
  const hold = (d) => ({
    onPointerDown: (e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); steer(d); },
    onPointerUp: () => steer(0),
    onPointerCancel: () => steer(0),
    onLostPointerCapture: () => steer(0),
    onKeyDown: (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); steer(d); } },
    onKeyUp: (e) => { if (e.key === ' ' || e.key === 'Enter') steer(0); },
    onContextMenu: (e) => e.preventDefault()
  });

  const goTo = (i) => {
    if (still) { posRef.current = AT[i + 1]; setPos(AT[i + 1]); setShown(i); return; }
    targetRef.current = i; setTarget(i); waitRef.current = 0;
    setState('run');
  };
  const replay = () => { waitRef.current = 0; posRef.current = START; setPos(START); targetRef.current = 0; setTarget(0); setShown(-1); setState('run'); };

  // posizione e direzione della navicella sullo schermo
  const [si, st] = locate(Math.max(0, pos));
  const ship = bez(SEGS[si], st);
  const ahead = bez(SEGS[si], Math.min(1, st + 0.02)), behind = bez(SEGS[si], Math.max(0, st - 0.02));
  const sx = size.w / W, sy = size.h / H;
  const back = state === 'manual' && vel < 0;
  const angle = Math.atan2((ahead[1] - behind[1]) * sy, (ahead[0] - behind[0]) * sx) * 180 / Math.PI + (back ? 180 : 0);
  const visited = (i) => pos >= AT[i + 1] - 0.5;
  const parked = target < N && Math.abs(pos - AT[target + 1]) < 0.5;
  const manual = state === 'manual';
  const flying = (state === 'run' && !parked) || (manual && Math.abs(vel) > 0.01);
  const boost = manual ? Math.min(1, Math.abs(vel) / VMAX) : 0.6;
  const gone = pos >= TOTAL - 1;

  return (
    <div className={'roadmap ' + state}>
      <div className="road-stage">
        <div className="space" ref={stageRef}>
          <div className="stars" aria-hidden="true">
            {STARS.map(([x, y, r, o], i) => <i key={i} style={{ left: x + '%', top: y + '%', width: r, height: r, opacity: o }} />)}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs><filter id="trail-blur" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="4" /></filter></defs>
            <path d={route(START, TOTAL)} className="orbit-line" />
            <path d={route(START, Math.max(START, pos))} className="route-done" />
            {flying && <path d={back ? route(pos, Math.min(TOTAL, pos + TAIL)) : route(Math.max(0, pos - TAIL), pos)} className="route-trail" filter="url(#trail-blur)" />}
          </svg>
          <ol className="planets">
            {STEPS.map((s, i) => (
              <li key={s.key} style={{ left: (PTS[i][0] / W) * 100 + '%', top: (PTS[i][1] / H) * 100 + '%', '--d': SIZES[i] + 'px' }}
                className={(visited(i) ? 'seen' : '') + (i === shown ? ' on' : '')}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === shown ? 'step' : undefined} aria-label={text.steps[s.key].date}>
                  <span className="planet" aria-hidden="true" />
                  <span className="planet-year" aria-hidden="true">{s.year}</span>
                </button>
              </li>
            ))}
          </ol>
          {!gone && (
            <span className={'ship' + (flying ? ' moving' : '')} aria-hidden="true"
              style={{ left: (ship[0] / W) * 100 + '%', top: (ship[1] / H) * 100 + '%', transform: `translate(-50%,-50%) rotate(${angle}deg)`, '--boost': boost }}>
              <span className="ship-flame" />
              <svg viewBox="0 0 40 20" width="34" height="17"><path d="M38 10 L8 1 L13 10 L8 19 Z" fill="#F5F3F0" /><path d="M13 10 L8 1 L4 10 L8 19 Z" fill="#9C9AA3" /><circle cx="23" cy="10" r="2.2" fill="#E30000" /></svg>
            </span>
          )}
        </div>
        <div className="road-controls">
          <button type="button" className="road-arrow" aria-label={text.ctlBack} {...hold(-1)}><span aria-hidden="true">←</span></button>
          {state === 'done' && !still
            ? <button type="button" className="road-auto" onClick={replay}><span aria-hidden="true" className="ico-play" />{text.replay}</button>
            : <button type="button" className={'road-auto' + (state === 'run' ? ' on' : '')} aria-pressed={state === 'run'} disabled={still} onClick={() => (state === 'run' ? setState('manual') : autopilot())}>
                <span aria-hidden="true" className={state === 'run' ? 'ico-pause' : 'ico-play'} />{text.ctlAuto}
              </button>}
          <button type="button" className="road-arrow" aria-label={text.ctlFwd} {...hold(1)}><span aria-hidden="true">→</span></button>
        </div>
      </div>
      <p className="road-hint">{text.ctlHint}</p>
      <div className="road-panel" aria-live="polite">
        {STEPS.map((s, i) => (
          <div key={s.key} className={'road-card' + (i === shown ? ' on' : '')} aria-hidden={i !== shown}>
            <p className="road-date">{text.steps[s.key].date}</p>
            <p className="road-text">{text.steps[s.key].text}</p>
            {i === N - 1 && <p className="road-end">{text.roadEnd}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
