"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function SignatureIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoMountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const logoMount = logoMountRef.current;
    if (!overlay || !logoMount) return;

    const previousOverflow = document.body.style.overflow;
    const controller = new AbortController();
    let timeline: gsap.core.Timeline | null = null;
    const context = gsap.context(() => {}, overlay);

    const revealImmediately = () => {
      overlay.style.display = "none";
      document.body.style.overflow = previousOverflow;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealImmediately();
      return () => context.revert();
    }

    document.body.style.overflow = "hidden";

    const animateSignature = async () => {
      try {
        const response = await fetch("/firma-logo-navbar.svg", { signal: controller.signal });
        if (!response.ok) throw new Error(`No se pudo cargar la firma: ${response.status}`);

        const source = await response.text();
        const parsed = new DOMParser().parseFromString(source, "image/svg+xml");
        if (parsed.querySelector("parsererror")) throw new Error("El SVG de la firma no se pudo interpretar");

        const svg = document.importNode(parsed.documentElement, true) as SVGSVGElement;
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.setAttribute("class", "workwall__intro-signature");
        svg.setAttribute("aria-hidden", "true");
        logoMount.replaceChildren(svg);

        const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
        if (!paths.length) throw new Error("La firma no contiene trazos animables");
        const lengths = paths.map((path) => path.getTotalLength());

        context.add(() => {
          gsap.set(paths, {
            fill: "none",
            stroke: "#f4f3ef",
            strokeWidth: 36.56,
            strokeDasharray: (index) => `${lengths[index]} ${lengths[index]}`,
            strokeDashoffset: (index) => lengths[index],
          });

          timeline = gsap.timeline({
            onComplete: () => {
              overlay.style.display = "none";
              document.body.style.overflow = previousOverflow;
            },
          });

          timeline
            .to(paths, { strokeDashoffset: 0, duration: 1.6, stagger: 0.2, ease: "none" })
            .to(overlay, { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "+=0.2");
        });
      } catch {
        if (!controller.signal.aborted) revealImmediately();
      }
    };

    void animateSignature();

    return () => {
      controller.abort();
      timeline?.kill();
      context.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div ref={overlayRef} className="workwall__intro-overlay" aria-hidden="true">
      <div ref={logoMountRef} className="workwall__intro-mark" />
    </div>
  );
}
