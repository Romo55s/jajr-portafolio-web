import { Icon } from './PortfolioPrimitives';

export const chapters = [
  {id: 'pedir', label: 'Pedir', number: '01'},
  {id: 'reservar', label: 'Reservar', number: '02'},
  {id: 'cotizar', label: 'Cotizar', number: '03'},
] as const;

export default function ChapterIndex({rail = false}: {rail?: boolean}) {
  const labels = chapters.map(({id,label,number}, i) => {
    const link = <a key={id} href={'#'+id} aria-current={rail && i===0 ? 'location' : undefined}>
      <span className={rail ? 'meta' : 'meta accent'} aria-hidden="true">{number}</span>
      {label}
      {!rail && <Icon name="down" />}
    </a>;
    return rail ? link : <li key={id}>{link}</li>;
  });
  return rail ? <nav className="rail" aria-label="Capítulos">
    <p className="meta">Recorrido</p>{labels}<span className="rail-progress" aria-hidden="true" />
  </nav> : <ol className="intro-route" aria-label="Ir a un capítulo">{labels}</ol>;
}
