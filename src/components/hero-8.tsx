"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rows = [
  [
    { url: "/cases/total.webp", aspectRatio: 1.7 },
    { url: "/cases/ibsa.webp", aspectRatio: 1.35 },
    { url: "/cases/kuni.webp", aspectRatio: 1.55 },
  ],
  [
    { url: "/cases/casa-del-borrego.webp", aspectRatio: 1.55 },
    { url: "/cases/birria.webp", aspectRatio: 1.4 },
    { url: "/cases/casa-del-borrego-landing.jpg", aspectRatio: 1.75 },
  ],
];

function MediaWordRow({ left, right, images, delay = 0 }: {
  left: string;
  right: string;
  images: typeof rows[number];
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setReady(true), 180 + delay * 800);
    return () => window.clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (reduce || images.length < 2) return;
    const interval = window.setInterval(() => setActive((index) => (index + 1) % images.length), 4800);
    return () => window.clearInterval(interval);
  }, [images.length, reduce]);

  const photo = images[active];
  return (
    <span className="workwall__hero-word-row" aria-hidden="true">
      <motion.span initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: EASE, delay }}>{left}</motion.span>
      <motion.span
        layout={!reduce}
        className="workwall__hero-inline-media"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: ready ? `clamp(5.5rem, ${photo.aspectRatio * 6.2}vw, ${photo.aspectRatio * 10}rem)` : 0, opacity: ready ? 1 : 0 }}
        transition={{ width: { duration: reduce ? 0 : .65, ease: EASE }, opacity: { duration: .35 } }}
      >
        <motion.img key={photo.url} src={photo.url} alt="" width="700" height="430" loading="lazy" decoding="async" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : .5 }} />
      </motion.span>
      <motion.span initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: EASE, delay: delay + .08 }}>{right}</motion.span>
    </span>
  );
}

export function Hero8() {
  const reduce = useReducedMotion();

  return (
    <section className="workwall__pro-hero" aria-labelledby="menu-title">
      <div className="workwall__pro-hero-inner">
        <p className="workwall__eyebrow"><span>01</span> / MENÚS + SITIOS PARA NEGOCIOS</p>
        <h1 id="menu-title" className="workwall__hero-title">
          <span className="sr-only">Menos vueltas para pedir. Más claro para elegir.</span>
          <MediaWordRow left="Menos vueltas" right="para pedir." images={rows[0]} />
          <MediaWordRow left="Más claro" right="para elegir." images={rows[1]} delay={.12} />
        </h1>
        <motion.p className="workwall__hero-intro" initial={{ opacity: 0, y: reduce ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: EASE, delay: .28 }}>
          Diseño y desarrollo web para explicar lo que haces y guiar a tus clientes al siguiente paso.
        </motion.p>
        <motion.div className="workwall__hero-actions" initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: EASE, delay: .38 }}>
          <a className="workwall__hero-primary workwall__cursor-link" href="/demo-birria/">Ver menú demo <span aria-hidden="true">↗</span></a>
          <a className="workwall__hero-secondary workwall__cursor-link" href="#trabajo">Explorar proyectos <span aria-hidden="true">↓</span></a>
        </motion.div>
        <motion.a className="workwall__hero-main-image workwall__cursor-link" href="/demo-birria/" initial={{ opacity: 0, y: reduce ? 0 : 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: EASE, delay: .42 }}>
          <img src="/cases/casa-del-borrego-landing.jpg" alt="Vista de una propuesta no oficial de menú digital para Casa del Borrego" width="1600" height="900" fetchPriority="high" decoding="async" />
          <span className="workwall__hero-image-label">CONCEPTO NO OFICIAL · CASA DEL BORREGO</span>
          <span className="workwall__hero-image-arrow" aria-hidden="true">↗</span>
        </motion.a>
      </div>
    </section>
  );
}

export default Hero8;
