"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [.22, 1, .36, 1];

const steps = [
  { title: "Muestra lo que haces.", body: "Una estructura clara pone el servicio, su contexto y su valor al frente." },
  { title: "Ordena la decisión.", body: "La información acompaña la lectura para que cada persona encuentre lo que necesita." },
  { title: "Haz visible el siguiente paso.", body: "Contactar, pedir o agendar: la acción se adapta al recorrido de cada negocio." },
];

export default function Features19() {
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="agenda" aria-labelledby={`${id}-heading`} className="workwall__scroll-story">
      <div className="workwall__scroll-story-inner">
        <header className="workwall__scroll-heading">
          <p className="workwall__eyebrow"><span>02</span> / LANDING PARA SERVICIOS</p>
          <motion.h2 id={`${id}-heading`} initial={{ opacity: 0, y: reduce ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, ease: EASE }}>
            Una página que guía la mirada.
          </motion.h2>
          <p>Del primer vistazo a una acción clara, con el contenido en el orden correcto.</p>
        </header>

        <div className="workwall__scroll-layout">
          <ol className="workwall__scroll-steps">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                onViewportEnter={() => setActive(index)}
                viewport={{ margin: "-48% 0px -48% 0px" }}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: .55, ease: EASE, delay: index * .04 }}
                className={`workwall__scroll-step${active === index ? " is-active" : ""}`}
              >
                <span className="workwall__scroll-number">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="workwall__scroll-visual-wrap">
            <motion.figure className="workwall__scroll-visual" initial={{ opacity: 0, scale: reduce ? 1 : .985 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .7, ease: EASE }}>
              <img src="/cases/ibsa.webp" alt="Captura del sitio de IBSA Nutrición" width="1440" height="900" loading="lazy" decoding="async" />
              <span className="workwall__scroll-image-index">0{active + 1} <i /> 03</span>
              <motion.figcaption key={active} initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .35, ease: EASE }}>
                <small>LANDING / SERVICIOS</small>
                <strong>{steps[active].title}</strong>
                <a href="https://www.ibsa-nutricion.com/" target="_blank" rel="noopener noreferrer" className="workwall__cursor-link">Ver sitio <ArrowUpRight size={15} aria-hidden="true" /></a>
              </motion.figcaption>
            </motion.figure>
            <p className="workwall__scroll-caption">IBSA NUTRICIÓN <span>·</span> MUESTRA DE SITIO</p>
          </div>
        </div>
      </div>
    </section>
  );
}
