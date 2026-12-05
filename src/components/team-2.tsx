"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import VerticalCutReveal from "./fancy/text/vertical-cut-reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const details = [
  { label: "BASE", value: "Aguascalientes, México" },
  { label: "QUÉ HAGO", value: "Menús digitales y páginas de servicios" },
  { label: "ENFOQUE", value: "Hacer claro el siguiente paso" },
];

export default function Team2() {
  const id = useId();
  const reduce = useReducedMotion();
  const y = reduce ? 0 : 18;

  return (
    <section id="about" data-video-tone="dark" aria-labelledby={`${id}-title`} className="workwall__about-block relative w-full overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28 dark:bg-neutral-950">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 lg:grid-cols-[1.15fr_0.65fr] lg:gap-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease }}
            className="workwall__eyebrow"
          >
            UN POCO SOBRE MÍ
          </motion.p>
          <motion.h2
            id={`${id}-title`}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
          >
            <VerticalCutReveal
              autoStart={false}
              revealOnView
              staggerDuration={0.035}
              transition={{ type: "spring", stiffness: 190, damping: 24 }}
            >
            Diseño experiencias digitales que hacen más fácil elegir.
            </VerticalCutReveal>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="workwall__about-lede"
          >
            Soy Jose Antonio, diseñador y desarrollador independiente. Creo menús digitales para pedir por WhatsApp y páginas de servicios para agendar o solicitar una cotización.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="workwall__about-copy"
          >
            Cada proyecto parte de cómo funciona el negocio. Ordeno la información para que sus clientes entiendan qué ofrece y sepan qué hacer después.
          </motion.p>

          <motion.dl
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="workwall__about-facts"
          >
            {details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </motion.dl>
          <a className="workwall__text-link" href="#contacto">
            Cuéntame de tu proyecto <span aria-hidden="true">↗</span>
          </a>
        </div>

        <motion.figure
          tabIndex={0}
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.65, ease, delay: 0.08 }}
          className="workwall__about-portrait"
        >
          <img src="/tony-second.jpg" alt="Retrato de Jose Antonio" width="1600" height="1201" loading="lazy" decoding="async" />
          <figcaption><span>JOSE ANTONIO</span><span>AGUASCALIENTES, MX</span></figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
