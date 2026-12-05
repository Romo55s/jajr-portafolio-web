"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const projects = [
  {
    name: "Total Property Builders",
    type: "Landing + agenda",
    summary: "Un recorrido web para presentar el negocio y facilitar el siguiente paso: agendar.",
    image: "/cases/total.webp",
    alt: "Captura del sitio de Total Property Builders",
    href: "https://totalpropertybuildersnvmx.com/?lang=en",
    action: "Visitar sitio",
  },
  {
    name: "Kuni Cocinas y Closets",
    type: "Catálogo + contacto",
    summary: "Un catálogo web de cocinas y closets con una ruta de contacto visible.",
    image: "/cases/kuni.webp",
    alt: "Captura del catálogo de Kuni Cocinas y Closets",
    href: "https://kuni-rho.vercel.app/",
    action: "Visitar sitio",
  },
];

export default function Showcase10() {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState<number | null>(0);
  const headerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onHeaderKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown") next = (index + 1) % projects.length;
    if (event.key === "ArrowUp") next = (index + projects.length - 1) % projects.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = projects.length - 1;
    if (next === null) return;
    event.preventDefault();
    headerRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby={`${id}-title`} className="workwall__showcase">
      <MotionConfig reducedMotion="user">
        <div className="workwall__showcase-inner">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="workwall__showcase-heading"
          >
            <p className="workwall__eyebrow"><span>04</span> / OTROS PROYECTOS</p>
            <h2 id={`${id}-title`}>Trabajo hecho para usarse.</h2>
            <p className="workwall__showcase-lede">Recorridos web pensados para que cada negocio explique lo que ofrece y muestre el siguiente paso.</p>
          </motion.header>

          <ul className="workwall__showcase-list">
            {projects.map((project, index) => {
              const isOpen = open === index;
              const headerId = `${id}-head-${index}`;
              const panelId = `${id}-panel-${index}`;
              return (
                <motion.li
                  key={project.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.08 + index * 0.05 }}
                  className={`workwall__showcase-item${isOpen ? " is-open" : ""}`}
                >
                  <h3>
                    <button
                      ref={(node) => { headerRefs.current[index] = node; }}
                      id={headerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      onKeyDown={(event) => onHeaderKey(event, index)}
                      className="workwall__showcase-trigger"
                    >
                      <span className="workwall__showcase-name">{project.name}</span>
                      <span className="workwall__showcase-type">{project.type}</span>
                      <span aria-hidden="true" className="workwall__showcase-icon">
                        <motion.span initial={false} animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
                          <Plus size={17} strokeWidth={1.7} />
                        </motion.span>
                      </span>
                    </button>
                  </h3>

                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                    className="workwall__showcase-panel"
                  >
                    <div className="workwall__showcase-detail">
                      <motion.p
                        initial={false}
                        animate={{ opacity: isOpen ? 1 : 0 }}
                        transition={isOpen ? { duration: 0.35, ease: "easeOut", delay: 0.1 } : { duration: 0.12 }}
                      >
                        {project.summary}
                      </motion.p>
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        {project.action}<ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                      </a>
                    </div>
                    <motion.a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isOpen ? 0 : -1}
                      aria-label={`${project.action}: ${project.name}`}
                      className="workwall__showcase-image"
                      initial={false}
                      animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 1.025 }}
                      transition={isOpen ? { duration: 0.6, ease: EASE, delay: 0.12 } : { duration: 0.16 }}
                    >
                      <img src={project.image} alt={project.alt} width="1440" height="900" loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                      <span aria-hidden="true">↗</span>
                    </motion.a>
                  </motion.div>
                </motion.li>
              );
            })}
          </ul>
          <p className="workwall__showcase-note">Sitios enlazados como muestras de trabajo; no son testimonios ni avales.</p>
        </div>
      </MotionConfig>
    </section>
  );
}
