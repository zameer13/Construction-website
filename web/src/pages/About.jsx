import { motion } from 'motion/react';
import { ease, SplitText, Reveal, Photo, Counter, Kicker } from '../ui.jsx';
import { introDelay } from '../Layout.jsx';
import { values, img } from '../data.js';

export function PageHero({ kicker, lines, lead, children }) {
  const d = introDelay();
  return (
    <section className="page-hero" aria-labelledby="hero-h">
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: d + 0.3 }}><Kicker>{kicker}</Kicker></motion.div>
        <SplitText as="h1" className="display display--page" onLoad delay={d} step={0.08} lines={lines} />
        <motion.div className="page-hero__foot" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: d + 0.55 }}>
          <p className="lead">{lead}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function WidePhoto({ src, alt }) {
  return <div className="wrap"><Photo className="photo--wide" src={src} alt={alt} amount={8} eager /></div>;
}

export default function About() {
  return (
    <>
      <PageHero kicker="About us" lines={[[{ t: 'Who' }, { t: 'are we?', em: true }]]}
        lead="Over 15 years in construction, built on quality, innovation and customer satisfaction." />
      <WidePhoto src={img('team-1920')} alt="Two builders reading a drawing spread out on a workbench" />

      <section className="section story" aria-labelledby="story-h">
        <div className="wrap story__grid">
          <div className="story__sticky">
            <Kicker>Welcome to Varkaro Builders</Kicker>
            <SplitText as="h2" className="display" lines={[[{ t: 'Your vision,' }], [{ t: 'our', em: true }, { t: 'craft', em: true }]]} />
          </div>
          <div className="story__body">
            <Reveal as="p" className="lead lead--ink">We bring over 15 years of experience to residential and commercial construction. Our work is defined by a commitment to quality, innovation and customer satisfaction.</Reveal>
            <Reveal as="p" className="lead lead--ink" delay={0.1}>We have completed a wide range of homes and commercial buildings, each one built to reflect our core values of trust and excellence.</Reveal>
            <Photo src={img('img5-960')} alt="Two workers in hard hats fixing a steel beam high above the ground" className="photo--tall" />
            <div className="story__stats">
              <Reveal className="number number--ink"><strong><Counter to={15} suffix="+" /></strong><span>Years of building</span></Reveal>
              <Reveal className="number number--ink" delay={0.1}><strong><Counter to={4} /></strong><span>Plans to choose from</span></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section values" aria-labelledby="values-h">
        <div className="wrap">
          <div className="head">
            <div><Kicker light>What we stand for</Kicker><SplitText as="h2" className="display" lines={[[{ t: 'Built on' }], [{ t: 'four', em: true }, { t: 'values' }]]} /></div>
          </div>
          <div className="values__grid">
            {values.map((v, i) => (
              <motion.article className="value" key={v.name} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.9, ease, delay: i * 0.1 }} whileHover={{ y: -8 }}>
                <span className="value__no">0{i + 1}</span>
                <h3>{v.name}</h3>
                <p>{v.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
