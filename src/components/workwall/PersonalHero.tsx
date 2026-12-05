import SplitText from '../react-bits/SplitText';

const nameFrom = { opacity: 0, yPercent: 45 };
const nameTo = { opacity: 1, yPercent: 0 };

export default function PersonalHero() {
  return (
    <section className="workwall__personal-hero" id="menu" aria-labelledby="personal-hero-title">
      <div className="workwall__personal-copy">
        <p className="workwall__eyebrow"><span>DISEÑO + DESARROLLO</span> · AGUASCALIENTES</p>
        <h1 id="personal-hero-title">
          <span className="workwall__personal-greeting">Hola, soy</span>
          <SplitText tag="span" text="Jose Antonio." className="workwall__personal-name" splitType="chars" trigger="load" mask duration={0.72} delay={28} textAlign="left" from={nameFrom} to={nameTo} />
          <span className="workwall__personal-tagline">Diseño para que te elijan.</span>
        </h1>
        <p className="workwall__personal-intro">Hago menús para pedir por WhatsApp y páginas para agendar una cita o cotizar un servicio.</p>
        <div className="workwall__personal-actions">
          <a className="workwall__hero-primary workwall__personal-cta" href="#about">Sobre mí <span aria-hidden="true">↓</span></a>
          <a className="workwall__hero-secondary" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <figure className="workwall__personal-portrait">
        <img src="/tony-retrato-transparente.png" alt="Retrato de Jose Antonio" width="845" height="1024" fetchPriority="high" decoding="async" />
        <figcaption><span>TONY ROMO</span><span>PORTAFOLIO INDEPENDIENTE</span></figcaption>
        <span className="workwall__personal-index" aria-hidden="true">JA / 01</span>
      </figure>
      <a className="workwall__scroll-cue" href="#about"><span aria-hidden="true">↓</span> DESLIZA PARA CONOCERME</a>
    </section>
  );
}
