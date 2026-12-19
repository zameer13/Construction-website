import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { ease, easeInOut, Button, SplitText, Kicker } from './ui.jsx';

const links = [
  { href: 'index.html', label: 'Home', key: 'home' },
  { href: 'about.html', label: 'About', key: 'about' },
  { href: 'pricing.html', label: 'Pricing', key: 'pricing' },
  { href: 'contact.html', label: 'Contact', key: 'contact' },
];

export const Logo = ({ light }) => (
  <a className={`logo${light ? ' logo--light' : ''}`} href="index.html" aria-label="Asas Builders, home">
    <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" /><path d="M9 24V15a7 7 0 0 1 14 0v9" /></svg>
    <span>Asas</span>
  </a>
);

function Nav({ page }) {
  const [hover, setHover] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setSolid(y > 40);
  });
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); }, [open]);
  const shown = hover ?? page;
  return (
    <>
      <motion.header className={`nav${solid ? ' nav--solid' : ''}`} animate={{ y: hidden ? '-120%' : '0%' }} transition={{ duration: 0.5, ease }}>
        <a className="skip" href="#main">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {links.map((l) => (
            <a key={l.key} href={l.href} aria-current={l.key === page ? 'page' : undefined} onMouseEnter={() => setHover(l.key)} onFocus={() => setHover(l.key)}>
              {shown === l.key && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav__cta"><Button href="contact.html" variant="clay">Get in touch</Button></div>
        <button className="nav__menu" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <motion.i animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
          <motion.i animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
        </button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" className="menu" initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: 0.7, ease: easeInOut }}>
            <nav aria-label="Menu">
              {links.map((l, i) => (
                <div className="split-mask" key={l.key}>
                  <motion.a href={l.href} aria-current={l.key === page ? 'page' : undefined} onClick={() => setOpen(false)}
                    initial={{ y: '110%' }} animate={{ y: '0%' }} exit={{ y: '110%' }} transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.07 }}>
                    <small>0{i + 1}</small>{l.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.p className="menu__foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }}>
              Homes, apartments, villas and decor. From ₹1,600 per sq ft.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* A clay panel lifts off as the page opens, and drops back over it before the next page loads. */
function Curtain() {
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const first = !sessionStorage.getItem('asas-seen');
  useEffect(() => { sessionStorage.setItem('asas-seen', '1'); }, []);
  useEffect(() => {
    if (reduce) return;
    const onClick = (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname) || (url.pathname === location.pathname && url.hash)) return;
      e.preventDefault();
      setLeaving(true);
      setTimeout(() => { location.href = url.href; }, 620);
    };
    document.addEventListener('click', onClick);
    const onShow = (e) => { if (e.persisted) setLeaving(false); };
    window.addEventListener('pageshow', onShow);
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('pageshow', onShow); };
  }, [reduce]);
  if (reduce) return null;
  return (
    <>
      <motion.div className="curtain" aria-hidden="true" initial={{ y: '0%' }} animate={{ y: '-100%' }}
        transition={{ duration: first ? 1.1 : 0.8, ease: easeInOut, delay: first ? 0.55 : 0.05 }}>
        {first && <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>Asas</motion.span>}
      </motion.div>
      <AnimatePresence>
        {leaving && <motion.div className="curtain" aria-hidden="true" initial={{ y: '100%' }} animate={{ y: '0%' }} transition={{ duration: 0.6, ease: easeInOut }} />}
      </AnimatePresence>
    </>
  );
}
export const introDelay = () => (sessionStorage.getItem('asas-seen') ? 0.55 : 1.2);

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

export function Closing() {
  return (
    <section className="closing" aria-labelledby="close-h">
      <div className="wrap closing__inner">
        <Kicker light>Have a project in mind?</Kicker>
        <SplitText as="h2" className="display display--xl" lines={["Let's build", [{ t: 'something' }, { t: 'remarkable.', em: true }]]} />
        <div className="closing__row">
          <p className="lead">Contact us today for expert construction and reliable service.</p>
          <Button href="contact.html" variant="clay">Get in touch</Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const letters = 'Asas'.split('');
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand"><Logo light /><p>Asas is Arabic for foundation. Homes, apartments, villas and decor, built on one.</p></div>
          <div><h3>Pages</h3><ul>{links.map((l) => <li key={l.key}><a href={l.href}>{l.label}</a></li>)}</ul></div>
          <div><h3>Plans</h3><ul>
            <li><a href="pricing.html#plans">Silver Essence</a></li><li><a href="pricing.html#plans">Gold Horizon</a></li>
            <li><a href="pricing.html#plans">Diamond Elite</a></li><li><a href="pricing.html#plans">Platinum Legacy</a></li>
          </ul></div>
        </div>
        <p className="footer__word" aria-hidden="true">
          {letters.map((c, i) => (
            <span className="split-mask" key={i}>
              <motion.span initial={{ y: '100%' }} whileInView={{ y: '0%' }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: i * 0.05 }}>{c}</motion.span>
            </span>
          ))}
        </p>
        <div className="footer__legal">
          <span>© 2026 Asas Builders. A concept site: Asas Builders is not a real company.</span>
          <a href="credits.html">Photographs via Unsplash</a>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ page, children, closing = true }) {
  return (
    <>
      <Curtain />
      <Progress />
      <Nav page={page} />
      <main id="main">{children}</main>
      {closing && <Closing />}
      <Footer />
    </>
  );
}
