import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortraitMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>('.chapter'));
    const links = root.querySelectorAll<HTMLAnchorElement>('.rail a');
    let frame = 0;
    let active = -1;
    const sync = () => {
      frame = 0;
      const threshold = Math.min(220, innerHeight * .26);
      const selected = sections.reduce((index, section, i) => section.getBoundingClientRect().top <= threshold ? i : index, 0);
      if (selected === active) return;
      active = selected;
      links.forEach((link,i) => i===selected ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    sync();

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root);
      gsap.timeline({defaults:{ease:'power3.out'}})
        .fromTo(q('.monogram path'), {strokeDashoffset:1}, {strokeDashoffset:0,duration:.68,clearProps:'strokeDashoffset'})
        .fromTo(q('.frame img'), {y:12,opacity:.76}, {y:0,opacity:1,duration:.83,clearProps:'transform,opacity'}, 0);
      gsap.fromTo(q('.rail-progress'), {scaleX:0}, {
        scaleX:1,ease:'none',scrollTrigger:{trigger:q('.journey')[0],start:'top 38%',end:'bottom 55%',scrub:.26}
      });
    }, root);
    return () => {
      media.revert();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);
}
