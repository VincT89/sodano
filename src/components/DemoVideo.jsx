import { useEffect, useRef } from 'react';
import { R4_VIDEO } from '../content/r4core.js';
import { prefersReducedMotion } from '../hooks/useReveal.js';

/* Video dimostrativo di R4 Intelligence, usato nella pagina R4-core e nella pagina R4 Intelligence */
export default function DemoVideo({ label }) {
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
