import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { ease, Reveal, Button, Photo, Kicker } from '../ui.jsx';
import { PageHero } from './About.jsx';
import { plans, img } from '../data.js';

const builds = ['Home', 'Apartment', 'Villa', 'Decor'];

function Chips({ name, options, value, onChange }) {
  return (
    <LayoutGroup id={name}>
      <div className="chips" role="radiogroup" aria-label={name}>
        {options.map((o) => (
          <label key={o} className="chip">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            {value === o && <motion.span layoutId={`${name}-pill`} className="chip__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span>{o}</span>
          </label>
        ))}
      </div>
    </LayoutGroup>
  );
}

function Field({ id, label, type = 'text', textarea, ...rest }) {
  const C = textarea ? 'textarea' : 'input';
  return (
    <div className="field">
      <C id={id} name={id} type={textarea ? undefined : type} placeholder=" " {...rest} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default function Contact() {
  const [build, setBuild] = useState('Home');
  const [plan, setPlan] = useState('Not sure');
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nBuild: ${build}\nPlan: ${plan}\n\n${f.get('message') || ''}`;
    window.location.href = `mailto:hello@varkaro.example?subject=${encodeURIComponent(`New ${build.toLowerCase()} project`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <>
      <PageHero kicker="Contact" lines={[[{ t: "Let's get" }], [{ t: 'in touch.', em: true }]]}
        lead="Have a project in mind? Contact us today for expert construction and reliable service." />
      <section className="section contact" aria-labelledby="form-h">
        <div className="wrap split split--form">
          <Reveal className="contact__card">
            <h2 id="form-h" className="title">Tell us what you want to build</h2>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" className="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  <svg viewBox="0 0 52 52" aria-hidden="true"><motion.circle cx="26" cy="26" r="24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease }} />
                    <motion.path d="M15 27l7 7 15-16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease, delay: 0.6 }} /></svg>
                  <p>Your email app should now open with the message filled in. Send it from there.</p>
                  <button type="button" className="link" onClick={() => setSent(false)}>Write another</button>
                </motion.div>
              ) : (
                <motion.form key="form" className="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="form__row">
                    <Field id="name" label="Your name" autoComplete="name" required />
                    <Field id="email" label="Email" type="email" autoComplete="email" required />
                  </div>
                  <fieldset><legend>What are you building?</legend><Chips name="Build" options={builds} value={build} onChange={setBuild} /></fieldset>
                  <fieldset><legend>Which plan?</legend><Chips name="Plan" options={['Not sure', ...plans.map((p) => p.short)]} value={plan} onChange={setPlan} /></fieldset>
                  <Field id="message" label="About your project" textarea rows={4} />
                  <Button type="submit" variant="clay">Send message</Button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
          <div className="contact__side">
            <Photo src={img('villa1-960')} alt="A white villa with clean flat walls under a blue sky" className="photo--tall" />
            <Reveal as="p" className="note">This is a concept site. The form opens your own email app, addressed to a stand-in address.</Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
