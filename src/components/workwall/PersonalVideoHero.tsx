import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import VerticalCutReveal from '../fancy/text/vertical-cut-reveal';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function PersonalVideoHero() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="workwall__video-hero" aria-labelledby="workwall-hero-title">
      <MotionConfig reducedMotion="user">
        <div className="workwall__video-hero-copy">
          <h1 id="workwall-hero-title">
            <VerticalCutReveal
              splitBy="lines"
              staggerDuration={reduce ? 0 : 0.1}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 190, damping: 22, delay: 0.05 }}
              containerClassName="workwall__video-hero-fancy-title"
              wordLevelClassName="workwall__video-hero-fancy-line"
            >
              {'Jose Antonio'}
            </VerticalCutReveal>
          </h1>
          <p className="workwall__video-hero-tagline">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={reduce ? 0 : 0.04}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24, delay: 0.12 }}
              containerClassName="workwall__video-hero-fancy-copy"
              wordLevelClassName="workwall__video-hero-fancy-word"
              getWordClassName={(word) => ["Diseño", "web"].includes(word) ? "workwall__accent-keyword" : undefined}
            >
              {'Diseño web independiente · Aguascalientes, MX'}
            </VerticalCutReveal>
          </p>
          <p className="workwall__video-hero-intro">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={reduce ? 0 : 0.018}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24, delay: 0.25 }}
              containerClassName="workwall__video-hero-fancy-copy"
              wordLevelClassName="workwall__video-hero-fancy-word"
              getWordClassName={(word) => ["Menús", "digitales", "WhatsApp", "páginas", "servicios"].includes(word) ? "workwall__accent-keyword" : undefined}
            >
              {'Menús digitales para recibir pedidos por WhatsApp y páginas de servicios para agendar citas o solicitar cotizaciones.'}
            </VerticalCutReveal>
          </p>
          <motion.div
            className="workwall__video-hero-actions"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease, delay: 0.24 }}
          >
            <a href="#proyectos" className="workwall__hero-primary">
              Ver proyectos <span aria-hidden="true">↘</span>
            </a>
            <a href="#contacto" className="workwall__hero-secondary">
              Hablemos <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        </div>
      </MotionConfig>

      <div className="workwall__video-hero-portrait" aria-hidden="true">
        <img
          src="/hero/jose-antonio-portrait.png"
          alt=""
          width={1024}
          height={1536}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <a className="workwall__video-hero-scroll" href="#about" aria-label="Ir a la sección Sobre mí">
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
