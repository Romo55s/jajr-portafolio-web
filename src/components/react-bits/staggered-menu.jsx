import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";
import "./staggered-menu.css";

export default function StaggeredMenu({
  position = "right",
  colors = ["#7b0d16", "#a91521", "#c91f2d"],
  items = [],
  logoUrl = "/firma-logo-navbar.svg",
  menuButtonColor = "#fff",
  openMenuButtonColor = "#fff",
  accentColor = "#ffe3e6",
  isFixed = false,
  closeOnClickAway = true,
  className = "",
  onMenuOpen,
  onMenuClose,
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const rootRef = useRef(null);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const toggleRef = useRef(null);
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    const layers = preLayersRef.current?.querySelectorAll(".sm-prelayer");
    if (!root || !panel || !layers) return undefined;

    const ctx = gsap.context(() => {
      const offscreen = position === "left" ? -100 : 100;
      gsap.set([panel, ...layers], { xPercent: offscreen, autoAlpha: 0 });
      gsap.set(panel.querySelectorAll(".sm-panel-item-label"), { yPercent: 110 });
    }, root);

    return () => {
      timelineRef.current?.kill();
      ctx.revert();
    };
  }, [position]);

  const closeMenu = () => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    onMenuClose?.();

    const panel = panelRef.current;
    const layers = Array.from(preLayersRef.current?.querySelectorAll(".sm-prelayer") ?? []);
    if (!panel) return;

    timelineRef.current?.kill();
    const offscreen = position === "left" ? -100 : 100;
    const duration = reduceMotion ? 0.01 : 0.38;
    timelineRef.current = gsap.to([...layers, panel], {
      xPercent: offscreen,
      autoAlpha: 0,
      duration,
      ease: "power2.inOut",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(panel.querySelectorAll(".sm-panel-item-label"), { yPercent: 110 });
      },
    });
    toggleRef.current?.focus();
  };

  const openMenu = () => {
    if (openRef.current) return;
    openRef.current = true;
    setOpen(true);
    onMenuOpen?.();

    const panel = panelRef.current;
    if (!panel) return;
    const layers = Array.from(preLayersRef.current?.querySelectorAll(".sm-prelayer") ?? []);
    const itemLabels = Array.from(panel.querySelectorAll(".sm-panel-item-label"));
    timelineRef.current?.kill();

    const offscreen = position === "left" ? -100 : 100;
    const layerDuration = reduceMotion ? 0.01 : 0.74;
    const panelDuration = reduceMotion ? 0.01 : 0.78;
    const tl = gsap.timeline();

    if (layers.length) {
      tl.fromTo(
        layers,
        { xPercent: offscreen, autoAlpha: 1 },
        { xPercent: 0, autoAlpha: 1, duration: layerDuration, stagger: reduceMotion ? 0 : 0.05, ease: "power2.inOut" },
        0,
      );
    }
    tl.fromTo(
      panel,
      { xPercent: offscreen, autoAlpha: 1 },
      { xPercent: 0, autoAlpha: 1, duration: panelDuration, ease: "power2.inOut" },
      reduceMotion ? 0 : 0.02,
    );
    if (itemLabels.length) {
      tl.fromTo(
        itemLabels,
        { yPercent: 110 },
        { yPercent: 0, duration: reduceMotion ? 0.01 : 0.62, stagger: reduceMotion ? 0 : 0.05, ease: "power2.inOut" },
        reduceMotion ? 0 : 0.16,
      );
    }
    timelineRef.current = tl;
    window.requestAnimationFrame(() => panel.querySelector(".sm-panel-item")?.focus({ preventScroll: true }));
  };

  const toggleMenu = () => (openRef.current ? closeMenu() : openMenu());

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(panelRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !closeOnClickAway) return undefined;

    const onPointerDown = (event) => {
      if (!panelRef.current?.contains(event.target) && !toggleRef.current?.contains(event.target)) closeMenu();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, closeOnClickAway]);

  const palette = colors.length ? colors.slice(0, 4) : ["#7b0d16", "#a91521"];
  if (palette.length >= 3) palette.splice(Math.floor(palette.length / 2), 1);

  return (
    <div
      ref={rootRef}
      className={`staggered-menu-wrapper${isFixed ? " fixed-wrapper" : ""} ${className}`.trim()}
      style={{ "--sm-accent": accentColor, "--sm-button-color": open ? openMenuButtonColor : menuButtonColor }}
      data-position={position}
      data-open={open || undefined}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {palette.map((color, index) => <div key={`${color}-${index}`} className="sm-prelayer" style={{ backgroundColor: color }} />)}
      </div>

      <header ref={headerRef} className="staggered-menu-header">
        <a className="sm-logo" href="#arriba" aria-label="Volver al inicio" onClick={closeMenu}>
          <img src={logoUrl} alt="" className="sm-logo-img" draggable="false" width="112" height="42" />
        </a>
        <button
          ref={toggleRef}
          className="sm-toggle"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="staggered-menu-panel"
          onClick={toggleMenu}
        >
          <span className="sm-hamburger" aria-hidden="true">
            <span className="sm-hamburger-line sm-hamburger-line-top" />
            <span className="sm-hamburger-line sm-hamburger-line-middle" />
            <span className="sm-hamburger-line sm-hamburger-line-bottom" />
          </span>
        </button>
      </header>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        role="dialog"
        aria-label="Navegación principal"
        aria-modal={open || undefined}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering="true">
            {items.map((item, index) => (
              <li className="sm-panel-item-wrap" key={`${item.label}-${index}`}>
                <a className="sm-panel-item" href={item.link} aria-label={item.ariaLabel} onClick={closeMenu}>
                  <span className="sm-panel-item-label">{item.label}</span>
                  <span className="sm-panel-item-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
