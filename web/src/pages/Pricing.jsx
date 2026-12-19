import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { ease, SplitText, Reveal, Photo, Kicker } from '../ui.jsx';
import { PageHero, WidePhoto } from './About.jsx';
import { plans, planRows, specs, decor, img, inr } from '../data.js';

const kinds = [{ key: 'home', label: 'Home' }, { key: 'apartment', label: 'Apartment' }, { key: 'villa', label: 'Villa' }];

function Price({ value }) {
  return (
    <span className="price-roll">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value ?? 'none'} initial={{ y: '100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease }}>
          {value ? `₹${inr(value)}` : 'Not offered'}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Plans() {
  const [kind, setKind] = useState('home');
  return (
    <section className="section" id="plans" aria-labelledby="plans-h">
      <div className="wrap">
        <div className="head">
          <div><Kicker>The plans</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Silver to' }], [{ t: 'Platinum', em: true }]]} /></div>
          <Reveal className="tabs" role="group" aria-label="Show rates for">
            <LayoutGroup id="kinds">
              {kinds.map((k) => (
                <button key={k.key} type="button" className="tab" aria-pressed={kind === k.key} onClick={() => setKind(k.key)}>
                  {kind === k.key && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span>{k.label}</span>
                </button>
              ))}
            </LayoutGroup>
          </Reveal>
        </div>
        <div className="plan-grid">
          {plans.map((p, i) => (
            <motion.article key={p.key} id={p.key} className={`plan tone--${p.tone}`} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1, ease, delay: i * 0.1 }} whileHover={{ y: -10 }}>
              <div className="plan__pic"><img src={p.img} alt={p.alt} loading="lazy" /></div>
              <p className="plan__tier">{p.name}</p>
              <p className="plan__price"><Price value={p.rates[kind]} /><small>per sq ft</small></p>
              <ul>{p.feats.map((f) => <li key={f}>{f}</li>)}</ul>
            </motion.article>
          ))}
        </div>
        <Reveal as="p" className="note">Villas are built on the Diamond and Platinum plans. Each plan includes everything in the one before it.</Reveal>
      </div>
    </section>
  );
}

function Compare() {
  const cell = (v) => (v === true ? <span className="yes" aria-label="Included" /> : v === false ? <span className="no" aria-label="Not included">–</span> : v);
  return (
    <section className="section compare" aria-labelledby="compare-h">
      <div className="wrap">
        <div className="head"><div><Kicker>Compare</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'What each' }], [{ t: 'plan', em: true }, { t: 'adds' }]]} /></div></div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th scope="col"><span className="sr-only">Feature</span></th>{plans.map((p) => <th scope="col" key={p.key}>{p.short}</th>)}</tr></thead>
            <tbody>
              {planRows.map((r, i) => (
                <motion.tr key={r.label} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease, delay: i * 0.07 }}>
                  <th scope="row">{r.label}</th>{r.vals.map((v, j) => <td key={j}>{cell(v)}</td>)}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Materials() {
  return (
    <section className="section" aria-labelledby="materials-h">
      <div className="wrap split">
        <div>
          <Kicker>In every plan</Kicker>
          <SplitText as="h2" className="display" lines={[[{ t: 'Materials' }], [{ t: 'we', em: true }, { t: 'build with', em: true }]]} />
          <ul className="specs">
            {specs.map(([a, b], i) => (
              <motion.li key={a} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: (i % 6) * 0.05 }}>
                <span>{a}</span><b>{b}</b>
              </motion.li>
            ))}
          </ul>
        </div>
        <Photo src={img('img4-960')} alt="A worker in gloves cutting a steel bar with a grinder, sparks flying" className="photo--tall" />
      </div>
    </section>
  );
}

function Decor() {
  return (
    <section className="section decor" id="decor" aria-labelledby="decor-h">
      <div className="wrap">
        <div className="head">
          <div><Kicker light>Additional decor</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Gardens' }], [{ t: 'and', em: true }, { t: 'pools' }]]} /></div>
          <Reveal as="p" className="head__aside">Add them to any plan, priced per square foot.</Reveal>
        </div>
        <ul className="decor__grid">
          {decor.map((d, i) => (
            <motion.li key={d.name} className="decor__card" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1, ease, delay: i * 0.1 }}>
              <img src={d.img} alt={d.alt} loading="lazy" />
              <div><h3>{d.name}</h3><p>₹{d.price}<small> per sq ft</small></p></div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <>
      <PageHero kicker="Pricing" lines={['Crafting your', [{ t: 'perfect' }, { t: 'living space.', em: true }]]}
        lead="Four plans, from ₹1,600 per sq ft. The right balance of luxury and practicality." />
      <WidePhoto src={img('villa2-1800')} alt="A modern house with a dark roof over a planted front garden" />
      <Plans />
      <Compare />
      <Materials />
      <Decor />
    </>
  );
}
