"use client";

import { motion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import StaggeredMenu from "./react-bits/staggered-menu";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const links = [
  { label: "Sobre mí", href: "#about" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

const menuItems = [
  { label: "Sobre mí", ariaLabel: "Ir a la sección Sobre mí", link: "#about" },
  { label: "Proyectos", ariaLabel: "Ir a la sección Proyectos", link: "#proyectos" },
  { label: "Contacto", ariaLabel: "Ir a la sección Contacto", link: "#contacto" },
];

const rollTop: Variants = {
  rest: { y: "0%" },
  hover: { y: "-100%" },
};

const rollBottom: Variants = {
  rest: { y: "100%" },
  hover: { y: "0%" },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950";

function RollLink({ label, href }: { label: string; href: string }) {
  return (
    <motion.a
      href={href}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className={`rounded-sm text-sm font-medium ${focusRing}`}
    >
      <span className="relative block overflow-hidden">
        <motion.span
          variants={rollTop}
          transition={{ duration: 0.4, ease: EASE }}
          className="block text-neutral-600 will-change-transform dark:text-neutral-400"
        >
          {label}
        </motion.span>
        <motion.span
          variants={rollBottom}
          transition={{ duration: 0.4, ease: EASE }}
          aria-hidden="true"
          className="absolute inset-0 block text-neutral-950 will-change-transform dark:text-white"
        >
          {label}
        </motion.span>
      </span>
    </motion.a>
  );
}

export default function Navigation13() {
  return (
    <>
      <header className="workwall__navigation hidden w-full min-h-0 bg-white dark:bg-neutral-950 lg:block">
        <div className="w-full">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="border-b border-neutral-200 px-4 sm:px-6 lg:px-8 dark:border-neutral-800"
            aria-label="Navegación principal"
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 py-3">
              <a href="#arriba" className="workwall__nav-brand" aria-label="Inicio">
                <span className="workwall__nav-signature">
                  <img src="/firma-logo-navbar.svg" alt="" width="112" height="42" />
                </span>
              </a>
              <div className="flex items-center gap-8">
                {links.map((link) => (
                  <RollLink key={link.href} label={link.label} href={link.href} />
                ))}
                <a
                  href="#contacto"
                  className={`workwall__nav-cta inline-flex h-10 items-center gap-2 bg-neutral-950 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 ${focusRing}`}
                >
                  Hablemos
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </motion.nav>
        </div>
      </header>

      <div className="workwall__mobile-nav-spacer" aria-hidden="true" />
      <StaggeredMenu
        position="right"
        items={menuItems}
        colors={["#4b1018", "#671721", "#84232e", "#a8323e"]}
        displaySocials={false}
        displayItemNumbering={true}
        logoUrl="/firma-logo-navbar.svg"
        menuButtonColor="#f4f3ef"
        openMenuButtonColor="#ffffff"
        changeMenuColorOnOpen={false}
        accentColor="#c34a54"
        isFixed={true}
        closeOnClickAway={true}
        className="workwall__mobile-staggered-menu"
      />
    </>
  );
}
