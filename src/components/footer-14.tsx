"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const links = [
  { label: "Sobre mí", href: "#about" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
  { label: "Volver al inicio", href: "#arriba" },
];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Footer14() {
  const id = useId();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <footer data-video-tone="dark" className="workwall__footer relative w-full overflow-hidden border-t border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-950 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.5, ease }}
        className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 sm:py-8"
      >
        <a href="#arriba" aria-label="Jose Antonio, volver al inicio" className="workwall__footer-brand">
          <img src="/firma-logo-navbar.svg" alt="" width="112" height="42" />
        </a>
        <nav aria-label="Navegación del pie" onMouseLeave={() => setHovered(null)}>
          <ul className="workwall__footer-links">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onMouseEnter={() => setHovered(item.label)}
                  onFocus={() => setHovered(item.label)}
                  onBlur={() => setHovered(null)}
                >
                  {item.label}
                  {hovered === item.label && (
                    <motion.span
                      layoutId={`${id}-underline`}
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { duration: 0.28, ease }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
    </footer>
  );
}
