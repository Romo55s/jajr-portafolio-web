import type { AnchorHTMLAttributes, ReactNode } from 'react';
import AnimatedContent from '../react-bits/AnimatedContent';
import GlareHover from '../react-bits/GlareHover';
import Magnet from '../react-bits/Magnet';
import SpotlightCard from '../react-bits/SpotlightCard';

const strokes = {
  down: 'M12 4v16m-6-6 6 6 6-6',
  open: 'M7 17 17 7M7 7h10v10',
  menu: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',
  date: 'M3 6h18v15H3zM8 3v6m8-6v6M3 11h18m-13 5h2m4 0h2',
  chat: 'M5 5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-4a2 2 0 0 1-1-1.7V7a2 2 0 0 1 2-2zm3 6h8m-8 3h5',
  chevron: 'm6 9 6 6 6-6',
};
export type IconName = keyof typeof strokes;
export function Icon({ name }: {name: IconName}) {
  return <svg className="tr-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d={strokes[name]}/></svg>;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {href: string};
export function NewTab({children, ...rest}: LinkProps) {
  return <a {...rest} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function Action({children, external = false, ...rest}: LinkProps & {external?: boolean}) {
  const Link = external ? NewTab : 'a';
  return <Magnet padding={14} magnetStrength={6} maxOffset={4} wrapperClassName="bits-action">
    <Link {...rest}>{children}</Link>
  </Magnet>;
}

export function CaseShot({href, label, src, alt}: {href: string; label: string; src: string; alt: string}) {
  return <NewTab className="shot" href={href} aria-label={label}>
    <GlareHover className="case-glare" width="100%" borderRadius="6px" glareColor="#eee4ff" glareOpacity={.21} glareSize={29} transitionDuration={680}>
      <img src={src} alt={alt} width={1280} height={720} loading="lazy" decoding="async" />
    </GlareHover>
  </NewTab>;
}

export function Reveal({children, className, delay = 0, stagger = 0, distance = 15}: {children: ReactNode; className?: string; delay?: number; stagger?: number; distance?: number}) {
  return <AnimatedContent className={className} distance={distance} initialOpacity={.84} duration={.65} threshold={.13} ease="power3.out" delay={delay} stagger={stagger}>{children}</AnimatedContent>;
}

export function TicketPreview() {
  return <SpotlightCard data-bits="spotlight" className="ticket" theme="light" spotlightColor="#9970d8" intensity={.24} borderGlow={.25} proximity={0} flare={false}>
    <p className="meta">Así se prepara el mensaje</p>
    <h3>Tu pedido</h3>
    <div className="mini-item"><span>Taco de birria</span><span>× 2</span></div>
    <details className="ticket-details">
      <summary>Ver mensaje de ejemplo <Icon name="chevron" /></summary>
      <p className="ticket-msg">Hola, Casa del Borrego. Quisiera pedir 2 tacos de birria. ¿Me confirman disponibilidad? <strong>Simulación: no se envía nada.</strong></p>
    </details>
  </SpotlightCard>;
}
