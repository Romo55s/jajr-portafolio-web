"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import VerticalCutReveal from "./fancy/text/vertical-cut-reveal";

interface ShowcaseItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  video: string;
  href: string;
  alt: string;
}

const items: ShowcaseItem[] = [
  {
    id: 1,
    title: "Kuni Cocinas y Closets",
    subtitle: "CATÁLOGO + CONTACTO",
    image: "/cases/kuni.webp",
    video: "/cases/kuni-preview.webm",
    href: "https://kuni-rho.vercel.app/",
    alt: "Vista de la página de Kuni Cocinas y Closets",
  },
  {
    id: 2,
    title: "IBSA Nutrición",
    subtitle: "SERVICIOS + AGENDA",
    image: "/cases/ibsa.webp",
    video: "/cases/ibsa-preview.webm",
    href: "https://www.ibsa-nutricion.com/",
    alt: "Vista de la página de IBSA Nutrición",
  },
  {
    id: 3,
    title: "Total Property Builders",
    subtitle: "LANDING + AGENDA",
    image: "/cases/total.webp",
    video: "/cases/total-preview.webm",
    href: "https://totalpropertybuildersnvmx.com/?lang=en",
    alt: "Vista de Total Property Builders",
  },
  {
    id: 4,
    title: "Casa del Borrego",
    subtitle: "BIRRERIA · MENÚ DIGITAL",
    image: "/cases/casa-del-borrego.webp",
    video: "/cases/borrego-preview.webm",
    href: "https://casa-del-borrego.vercel.app/",
    alt: "Vista del menú digital de Casa del Borrego",
  },
];

export function Showcase1() {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [canPlayPreview, setCanPlayPreview] = useState(false);
  const [warmVideos, setWarmVideos] = useState(false);
  const [readyVideos, setReadyVideos] = useState<Set<number>>(() => new Set());
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (min-width: 761px)");
    const update = () => setCanPlayPreview(query.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !canPlayPreview ||
      !section ||
      typeof IntersectionObserver === "undefined"
    ) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setWarmVideos(true);
      observer.disconnect();
    }, { rootMargin: "1600px 0px" });

    observer.observe(section);
    return () => observer.disconnect();
  }, [canPlayPreview]);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];
  const playVideo = hasInteracted && canPlayPreview && !reduce;
  const activeVideoReady = playVideo && readyVideos.has(activeItem.id);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (playVideo && items[index]?.id === activeId) {
        video.playbackRate = 1.2;
        void video.play().catch(() => {});
      } else {
        video.pause();
        if (video.currentTime > 0) video.currentTime = 0;
      }
    });
  }, [activeId, playVideo, readyVideos]);

  const selectItem = (itemId: number) => {
    setActiveId(itemId);
    setHasInteracted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      data-video-tone="dark"
      aria-labelledby={`${id}-title`}
      className="workwall__projects workwall__showcase1 relative flex w-full items-start overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:items-center lg:px-8 lg:py-28 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="workwall__projects-heading">
          <p className="workwall__eyebrow">PORTAFOLIO PERSONAL <span>·</span> 04 PROYECTOS</p>
          <h2 id={`${id}-title`}>
            <VerticalCutReveal
              autoStart={false}
              revealOnView
              staggerDuration={0.035}
              transition={{ type: "spring", stiffness: 190, damping: 24 }}
            >
              Proyectos hechos para el siguiente paso.
            </VerticalCutReveal>
          </h2>
        </div>

        <div className="workwall__showcase1-grid grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="workwall__showcase1-list relative flex flex-col">
            {items.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => selectItem(item.id)}
                onMouseEnter={() => selectItem(item.id)}
                onFocus={() => selectItem(item.id)}
                aria-pressed={activeId === item.id}
                aria-label={`Mostrar proyecto ${index + 1}: ${item.title}, ${item.subtitle}`}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                className={`workwall__showcase1-row relative w-full cursor-pointer py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:py-6 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 ${activeId === item.id ? "is-active" : ""}`}
              >
                {activeId === item.id && (
                  <motion.span
                    layoutId={`${id}-active-background`}
                    aria-hidden="true"
                    className="workwall__showcase1-active absolute inset-0"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="workwall__showcase1-row-content relative flex items-center justify-between gap-4 px-4 sm:px-6">
                  <span className="workwall__showcase1-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="workwall__showcase1-title">{item.title}</span>
                    <span className="workwall__showcase1-subtitle">{item.subtitle}</span>
                  </span>
                  {activeId === item.id && (
                    <motion.span
                      layoutId={`${id}-active-indicator`}
                      aria-hidden="true"
                      className="workwall__showcase1-indicator"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 25 }}
                    />
                  )}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="workwall__showcase1-media relative order-first mb-5 w-full overflow-hidden bg-neutral-100 lg:order-last lg:mb-0 dark:bg-neutral-900">
            <AnimatePresence initial={false}>
              {activeItem && (
                <motion.div
                  key={activeItem.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={reduce ? { opacity: 1 } : { opacity: activeVideoReady ? 0 : 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0.12 : 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 z-0"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            {warmVideos && canPlayPreview && !reduce && items.map((item, index) => (
              <video
                key={item.id}
                ref={(element) => { videoRefs.current[index] = element; }}
                src={item.video}
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onLoadedData={() => setReadyVideos((current) => new Set(current).add(item.id))}
                className="absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-100"
                style={{ opacity: playVideo && activeId === item.id && readyVideos.has(item.id) ? 1 : 0 }}
              />
            ))}
            <a
              href={activeItem.href}
              target="_blank"
              rel="noopener noreferrer"
              className="workwall__showcase1-open"
            >
              Abrir proyecto <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="workwall__showcase1-note">SELECCIONA UN PROYECTO PARA VER SU RECORRIDO</p>
      </div>
    </section>
  );
}

export default Showcase1;
