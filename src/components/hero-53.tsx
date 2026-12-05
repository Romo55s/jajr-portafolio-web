"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const LIFE = 1500;
const SHELF = 8;

type Photo = {
  src: string;
  alt: string;
};

const photos: Photo[] = [
  { src: "/tony-retrato-transparente.png", alt: "Retrato de Jose Antonio" },
  { src: "/cases/kuni.webp", alt: "Proyecto Kuni Cocinas y Closets" },
  { src: "/cases/ibsa.webp", alt: "Proyecto IBSA Nutrición" },
  { src: "/cases/total.webp", alt: "Proyecto Total Property Builders" },
  { src: "/cases/casa-del-borrego.webp", alt: "Concepto de menú digital Casa del Borrego" },
  { src: "/cases/casa-del-borrego-landing.jpg", alt: "Vista extendida del concepto Casa del Borrego" },
  { src: "/cases/tech.webp", alt: "Proyecto web de servicios tecnológicos" },
  { src: "/cases/birria.webp", alt: "Menú digital de birria" },
  { src: "/cases/ibsa.webp", alt: "Servicios de IBSA Nutrición" },
  { src: "/cases/kuni.webp", alt: "Catálogo de Kuni Cocinas y Closets" },
  { src: "/cases/total.webp", alt: "Sitio de Total Property Builders" },
  { src: "/cases/casa-del-borrego.webp", alt: "Menú de Casa del Borrego" },
  { src: "/cases/tech.webp", alt: "Página de servicios digitales" },
  { src: "/cases/birria.webp", alt: "Carta digital" },
  { src: "/cases/kuni.webp", alt: "Diseño de catálogo" },
  { src: "/cases/ibsa.webp", alt: "Página de servicios profesionales" },
];

const round = (value: number) => Math.round(value * 100) / 100;

const shelfVisibility = (index: number) =>
  index >= 6 ? "hidden lg:block" : index >= 4 ? "hidden md:block" : "block";

type Box = { x: number; y: number; w: number; h: number };

type Grid = {
  columns: number[];
  rows: number[];
  cw: number;
  ch: number;
  copy: Box;
};

const emptyGrid: Grid = { columns: [], rows: [], cw: 0, ch: 0, copy: { x: 0, y: 0, w: 0, h: 0 } };

export default function Hero53() {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const [grid, setGrid] = useState<Grid>(emptyGrid);
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLUListElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lit = useRef(new Map<string, number>());
  const next = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const shelf = shelfRef.current;
    if (!section || !copy || !shelf) return;
    const view = section.ownerDocument.defaultView ?? window;
    const measure = () => {
      const outer = section.getBoundingClientRect();
      const frame = (shelf.offsetParent ?? section).getBoundingClientRect();
      const cells = Array.from(shelf.children)
        .map((child) => child as HTMLElement)
        .filter((cell) => cell.offsetWidth > 0)
        .map((cell) => ({
          left: frame.left - outer.left + cell.offsetLeft,
          top: frame.top - outer.top + cell.offsetTop,
          width: cell.offsetWidth,
          height: cell.offsetHeight,
        }));
      if (cells.length < 2) return;
      const cw = cells[0].width;
      const ch = cells[0].height;
      const gap = cells[1].left - (cells[0].left + cw);
      const top = cells[0].top;
      const rows: number[] = [];
      for (let y = top - ch - gap; y >= 24; y -= ch + gap) rows.push(round(y));
      const inner = copy.getBoundingClientRect();
      setGrid({
        columns: cells.map((cell) => round(cell.left)),
        rows,
        cw: round(cw),
        ch: round(ch),
        copy: {
          x: inner.left - outer.left,
          y: inner.top - outer.top,
          w: inner.width,
          h: inner.height,
        },
      });
    };
    const observer = new view.ResizeObserver(measure);
    observer.observe(section);
    observer.observe(copy);
    measure();
    return () => observer.disconnect();
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const section = sectionRef.current;
    if (!section || !grid.columns.length) return;
    const bounds = section.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const col = grid.columns.findIndex((left) => x >= left && x <= left + grid.cw);
    const row = grid.rows.findIndex((top) => y >= top && y <= top + grid.ch);
    if (col < 0 || row < 0) return;
    const left = grid.columns[col];
    const top = grid.rows[row];
    const { copy } = grid;
    const pad = 16;
    if (
      left < copy.x + copy.w + pad &&
      left + grid.cw > copy.x - pad &&
      top < copy.y + copy.h + pad &&
      top + grid.ch > copy.y - pad
    ) {
      return;
    }
    const key = `${col}-${row}`;
    const now = event.timeStamp;
    if ((lit.current.get(key) ?? 0) > now) return;
    const element = trailRefs.current[next.current % trailRefs.current.length];
    if (!element) return;
    next.current += 1;
    lit.current.set(key, now + LIFE * 0.8);
    const at = `translate3d(${left}px, ${top}px, 0)`;
    element.getAnimations().forEach((animation) => animation.cancel());
    element.animate(
      [
        { offset: 0, opacity: 0, transform: `${at} scale(0.94)`, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        { offset: 0.3, opacity: 1, transform: `${at} scale(1)` },
        { offset: 0.62, opacity: 1, transform: `${at} scale(1)`, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        { offset: 1, opacity: 0, transform: `${at} scale(0.98)` },
      ],
      { duration: LIFE, fill: "forwards" },
    );
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby={id}
      onPointerMove={onPointerMove}
      className="workwall__hero-block relative isolate flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-neutral-950"
    >
      <MotionConfig reducedMotion="user">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate">
          {photos.slice(SHELF).map((photo, index) => (
            <div
              key={`${photo.src}-${index}`}
              ref={(node) => {
                trailRefs.current[index] = node;
              }}
              style={{ width: grid.cw, height: grid.ch }}
              className="absolute left-0 top-0 overflow-hidden rounded-[14px] bg-neutral-100 opacity-0 ring-1 ring-neutral-950/[0.04] will-change-transform dark:bg-neutral-900 dark:ring-white/10"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={360}
                height={480}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 sm:px-6 lg:px-8">
          <div className="flex flex-1 items-center py-16 sm:py-20">
            <div ref={copyRef} className="workwall__hero-block-copy max-w-4xl">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, ease: EASE }}
                className="workwall__eyebrow mb-5"
              >
                PORTAFOLIO PERSONAL <span>·</span> AGUASCALIENTES, MX
              </motion.p>
              <motion.h1
                id={id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, ease: EASE }}
                className="workwall__hero-block-title max-w-[12em] text-balance text-4xl font-medium leading-[.93] tracking-tight text-neutral-950 sm:text-6xl lg:text-7xl xl:text-8xl dark:text-white"
              >
                Hola, soy Jose Antonio. Diseño para que te elijan.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, ease: EASE, delay: 0.06 }}
                className="workwall__hero-block-intro mt-6 max-w-lg text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
              >
                Creo menús digitales para pedir por WhatsApp y páginas para agendar o cotizar un servicio.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.12 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a href="#proyectos" className="workwall__hero-primary">
                  Ver proyectos <span aria-hidden="true">↘</span>
                </a>
                <a href="#contacto" className="workwall__hero-secondary">Hablemos <span aria-hidden="true">↗</span></a>
              </motion.div>
            </div>
          </div>

          <ul
            ref={shelfRef}
            aria-hidden="true"
            className="grid grid-cols-4 gap-3 pb-10 sm:gap-4 sm:pb-12 md:grid-cols-6 lg:grid-cols-8 lg:pb-16"
          >
            {photos.slice(0, SHELF).map((photo, index) => (
              <motion.li
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.3 + index * 0.04 }}
                className={`aspect-[3/4] overflow-hidden rounded-[14px] bg-neutral-100 ring-1 ring-neutral-950/[0.04] dark:bg-neutral-900 dark:ring-white/10 ${shelfVisibility(index)}`}
              >
                <img
                src={photo.src}
                  alt={photo.alt}
                  width={360}
                  height={480}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </motion.li>
            ))}
          </ul>
        </div>
      </MotionConfig>
    </section>
  );
}
