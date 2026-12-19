// Motion building blocks shared by every page.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion, useInView, useScroll, useTransform, useSpring, useMotionValue, useVelocity,
  useAnimationFrame, useReducedMotion, animate,
} from 'motion/react';

export const ease = [0.22, 1, 0.36, 1];
export const easeInOut = [0.76, 0, 0.24, 1];

/* Fade and rise once, when the block scrolls into view. */
export function Reveal({ as = 'div', delay = 0, y = 36, className, children, ...rest }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.9, ease, delay }} {...rest}>
      {children}
    </C>
  );
}

/* Words rise out of their own line. lines: ['plain line', [{ t: 'a' }, { t: 'b', em: true }]] */
export function SplitText({ as = 'h2', lines, className, onLoad = false, delay = 0, step = 0.06 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = onLoad || inView;
  const Tag = as;
  const segs = (line) => (Array.isArray(line) ? line : [line]).map((s) => (typeof s === 'string' ? { t: s } : s));
  const label = lines.map((l) => segs(l).map((s) => s.t).join(' ')).join(' ');
  let n = 0;
  return (
    <Tag ref={ref} className={className} aria-label={label}>
      {lines.map((line, li) => (
        <span className="split-line" key={li} aria-hidden="true">
          {segs(line).map((s, si) => s.t.split(' ').filter(Boolean).map((w, wi) => {
            const d = delay + (n++) * step;
            return (
              <span className="split-mask" key={`${si}-${wi}`}>
                <motion.span className={s.em ? 'split-word em' : 'split-word'}
                  initial={{ y: '115%', rotate: 4 }} animate={show ? { y: '0%', rotate: 0 } : undefined}
                  transition={{ duration: 1.1, ease, delay: d }}>{w}</motion.span>
              </span>
            );
          }))}
        </span>
      ))}
    </Tag>
  );
}

/* A pill button with a fill that rises from below on hover. */
export function Button({ href, children, variant = 'dark', type, onClick }) {
  const inner = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label">{children}</span>
      <span className="btn__dot" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </>
  );
  return href
    ? <a className={`btn btn--${variant}`} href={href} onClick={onClick}>{inner}</a>
    : <button className={`btn btn--${variant}`} type={type || 'button'} onClick={onClick}>{inner}</button>;
}

/* Counts up once it is seen. */
export function Counter({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return <span ref={ref} aria-label={`${prefix}${to.toLocaleString('en-IN')}${suffix}`}>{prefix}{v.toLocaleString('en-IN')}{suffix}</span>;
}

/* A photograph that opens out of its frame and drifts with the scroll. */
export function Photo({ src, alt, className, amount = 10, eager = false, sizes, srcSet, reveal = true }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <motion.figure ref={ref} className={`photo ${className || ''}`}
      initial={reveal ? { clipPath: 'inset(18% 10% 18% 10% round 28px)' } : false}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.3, ease: easeInOut }}>
      <motion.img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'}
        style={{ y, scale: 1 + (2 * amount) / 100 }} />
    </motion.figure>
  );
}

/* Words (and small inline photographs) light up one by one as the block scrolls through. */
export function ScrollWords({ parts, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] });
  const tokens = [];
  parts.forEach((p) => {
    if (typeof p === 'string') p.split(' ').filter(Boolean).forEach((w) => tokens.push({ w }));
    else if (p.img) tokens.push(p);
    else p.em.split(' ').forEach((w) => tokens.push({ w, em: true }));
  });
  const label = tokens.filter((t) => t.w).map((t) => t.w).join(' ');
  return (
    <p ref={ref} className={className} aria-label={label}>
      {tokens.map((t, i) => <Token key={i} t={t} i={i} n={tokens.length} progress={scrollYProgress} />)}
    </p>
  );
}
function Token({ t, i, n, progress }) {
  const opacity = useTransform(progress, [i / n, (i + 1) / n], [0.14, 1]);
  const scale = useTransform(progress, [i / n, (i + 1) / n], [0.4, 1]);
  if (t.img) {
    return <motion.span className="inline-pic" aria-hidden="true" style={{ opacity, scale }}><img src={t.img} alt="" loading="lazy" /></motion.span>;
  }
  return <motion.span aria-hidden="true" className={t.em ? 'sw em' : 'sw'} style={{ opacity }}>{t.w} </motion.span>;
}

/* Measures an element's scroll distance for the sideways gallery. */
export function useOverflow(ref) {
  const [d, setD] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const measure = () => setD(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [ref]);
  return d;
}

/* A small label with a clay dot. */
export const Kicker = ({ children, light }) => <p className={`kicker${light ? ' kicker--light' : ''}`}>{children}</p>;
