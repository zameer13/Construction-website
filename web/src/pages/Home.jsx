import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { ease, SplitText, Reveal, Button, Counter, ScrollWords, useOverflow, Kicker } from '../ui.jsx';
import { introDelay } from '../Layout.jsx';
import { builds, plans, gallery, img, inr } from '../data.js';

function Hero() {
  const d = introDelay();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section className="hero" ref={ref} aria-labelledby="hero-h">
      <motion.div className="hero__media" initial={{ clipPath: 'inset(14% 8% 14% 8% round 40px)' }} animate={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: d - 0.2 }}>
        <motion.picture style={{ scale }}>
          <source media="(max-width: 700px)" srcSet={img('crane-800x1000')} />
          <motion.img src={img('crane-1920')} srcSet={`${img('crane-1200')} 1200w, ${img('crane-1920')} 1920w`} sizes="100vw"
            alt="A tower crane rising into an orange evening sky" initial={{ scale: 1.35 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease, delay: d - 0.2 }} />
        </motion.picture>
      </motion.div>
      <motion.div className="wrap hero__inner" style={{ y: textY, opacity: fade }}>
        <motion.div className="hero__top" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: d + 0.5 }}>
          <Kicker light>Varkaro Builders</Kicker>
          <span>Homes · Apartments · Villas · Decor</span>
        </motion.div>
        <SplitText as="h1" className="display display--hero" onLoad delay={d + 0.15} step={0.08}
          lines={['Turning visions', [{ t: 'into' }, { t: 'reality.', em: true }]]} />
        <motion.div className="hero__foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: d + 0.75 }}>
          <p className="lead">Let&rsquo;s build something remarkable: quality construction, personal service and spaces that inspire.</p>
          <div className="btn-row">
            <Button href="pricing.html" variant="light">See the plans</Button>
            <a className="link link--light" href="about.html">Read more</a>
          </div>
        </motion.div>
      </motion.div>
      <motion.div className="hero__scroll" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + 1.2 }}>
        <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>↓</motion.span> Scroll
      </motion.div>
    </section>
  );
}

function Statement() {
  return (
    <section className="section statement" aria-label="What we do">
      <div className="wrap">
        <Kicker>Since day one</Kicker>
        <ScrollWords className="statement__text" parts={[
          'We create', { img: img('home_inti-960') }, 'spaces that not only meet but',
          { em: 'exceed expectations.' }, { img: img('villa3-500') }, 'Every home is built on quality, innovation and', { img: img('img5-960') }, 'trust.',
        ]} />
      </div>
    </section>
  );
}

function Builds() {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.5 });
  const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
  return (
    <section className="section builds" id="build" aria-labelledby="build-h">
      <div className="wrap">
        <div className="head">
          <div><Kicker>What we build</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Four ways to' }], [{ t: 'build', em: true }, { t: 'with us' }]]} /></div>
          <Reveal as="p" className="head__aside">Pick a build, then a plan. Every rate is per square foot of built-up area.</Reveal>
        </div>
        <ul className="rows" onPointerMove={move} onPointerLeave={() => setActive(null)}>
          {builds.map((b, i) => (
            <Reveal as="li" key={b.no} delay={i * 0.08}>
              <a className="row" href={b.href} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
                <span className="row__no">{b.no}</span>
                <img className="row__thumb" src={b.img} alt="" loading="lazy" />
                <span className="row__name">{b.name}</span>
                <span className="row__price">from <b>₹{inr(b.from)}</b> / sq ft</span>
                <span className="row__arrow" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
      <motion.div className="preview" aria-hidden="true" style={{ x: sx, y: sy }}
        animate={{ scale: active === null ? 0 : 1, opacity: active === null ? 0 : 1 }} transition={{ duration: 0.45, ease }}>
        <motion.div className="preview__reel" animate={{ y: `${-(active ?? 0) * 100}%` }} transition={{ duration: 0.6, ease }}>
          {builds.map((b) => <img key={b.no} src={b.img} alt="" />)}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Numbers() {
  const items = [
    { n: 15, suffix: '+', label: 'Years in residential and commercial building' },
    { n: 4, label: 'Plans, from Silver to Platinum' },
    { n: 1600, prefix: '₹', label: 'Starting rate per sq ft' },
    { n: 3, label: 'Kinds of build: homes, apartments, villas' },
  ];
  return (
    <section className="section numbers" aria-labelledby="numbers-h">
      <div className="wrap">
        <Kicker light>Varkaro in numbers</Kicker>
        <h2 id="numbers-h" className="sr-only">Varkaro in numbers</h2>
        <div className="numbers__grid">
          {items.map((it, i) => (
            <Reveal className="number" key={it.label} delay={i * 0.1}>
              <strong><Counter to={it.n} prefix={it.prefix} suffix={it.suffix} /></strong>
              <span>{it.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const ref = useRef(null);
  const track = useRef(null);
  const dist = useOverflow(track);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const sx = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <section className="gallery" ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} aria-labelledby="gallery-h">
      <div className="gallery__sticky">
        <div className="wrap head">
          <div><Kicker>Spaces that inspire</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Homes made to' }], [{ t: 'be' }, { t: 'lived in', em: true }]]} /></div>
          <Reveal as="p" className="head__aside">Villas, family homes and interiors, finished down to the last tile.</Reveal>
        </div>
        <motion.div className="gallery__track" ref={track} style={{ x: sx }}>
          {gallery.map((g, i) => (
            <motion.figure key={i} className={`gallery__item gallery__item--${g.w}`} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 1, ease, delay: (i % 3) * 0.08 }}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PlanCard({ p, i, n, progress }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i) * 0.04]);
  return (
    <div className="stack__slot">
      <motion.article className={`stack__card tone--${p.tone}`} style={{ scale, top: `calc(14vh + ${i * 26}px)` }}>
        <div className="stack__text">
          <p className="stack__tier"><span>0{i + 1}</span>{p.name}</p>
          <p className="stack__price">₹{inr(p.rates.home)}<small>per sq ft, for a home</small></p>
          <ul>{p.feats.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className="link" href={`pricing.html#plans`}>Explore {p.short}</a>
        </div>
        <div className="stack__pic"><img src={p.img} alt={p.alt} loading="lazy" /></div>
      </motion.article>
    </div>
  );
}

function Plans() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="section plans" id="plans" aria-labelledby="plans-h">
      <div className="wrap">
        <div className="head">
          <div><Kicker>Pricing</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Four plans,' }], [{ t: 'one' }, { t: 'standard', em: true }]]} /></div>
          <Reveal as="p" className="head__aside">Same steel and cement in every plan. The finishes go up with each tier.</Reveal>
        </div>
        <div className="stack" ref={ref}>
          {plans.map((p, i) => <PlanCard key={p.key} p={p} i={i} n={plans.length} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Builds />
      <Numbers />
      <Gallery />
      <Plans />
    </>
  );
}
