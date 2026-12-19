import { PageHero } from './About.jsx';
import { Reveal } from '../ui.jsx';

export default function Credits() {
  return (
    <>
      <PageHero kicker="Credits" lines={[[{ t: 'Photograph' }, { t: 'credits', em: true }]]}
        lead="Where the photographs on this concept site come from." />
      <section className="section section--tight">
        <div className="wrap prose">
          <Reveal as="p">The photographs of houses, villas, interiors, cranes and building work come from <a className="link" href="https://unsplash.com">Unsplash</a>, under the <a className="link" href="https://unsplash.com/license">Unsplash License</a>.</Reveal>
          <Reveal as="p" delay={0.1}>They are stand-ins: Varkaro Builders is a made-up company and did not build these homes.</Reveal>
          <Reveal as="p" delay={0.2}><a className="link" href="index.html">Back to the home page</a></Reveal>
        </div>
      </section>
    </>
  );
}
