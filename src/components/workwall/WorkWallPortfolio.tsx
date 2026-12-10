import type { FormEvent } from 'react';
import Navigation13 from '../navigation-13';
import PersonalVideoHero from './PersonalVideoHero';
import PortfolioAmbientVideo from './PortfolioAmbientVideo';
import SignatureIntro from './SignatureIntro';
import Team2 from '../team-2';
import Showcase1 from '../showcase-1';
import Contact7 from '../contact-7';
import Footer14 from '../footer-14';

const whatsapp = 'https://wa.me/523331890526';

export default function WorkWallPortfolio() {
  function startInquiry(event: FormEvent<HTMLFormElement>) {
    const businessInput = event.currentTarget.elements.namedItem('business') as HTMLInputElement;
    const noteInput = event.currentTarget.elements.namedItem('note') as HTMLTextAreaElement;
    const business = businessInput.value.trim();
    const note = noteInput.value.trim();

    businessInput.setCustomValidity(business ? '' : 'Escribe el nombre de tu negocio.');
    noteInput.setCustomValidity(note ? '' : 'Cuéntame qué te gustaría resolver.');
    if (!event.currentTarget.reportValidity()) return;

    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const service = String(form.get('service') || 'Otro proyecto');
    const lines = [
      'Hola Jose Antonio, quiero platicar sobre un proyecto web.',
      `Servicio: ${service}.`,
      business ? `Negocio: ${business}.` : '',
      note ? `Qué necesito: ${note}` : '',
    ].filter(Boolean);
    window.location.assign(`${whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`);
  }

  return (
    <div className="workwall dark" id="arriba">
      <SignatureIntro />
      <PortfolioAmbientVideo />
      <Navigation13 />

      <main id="contenido">
        <PersonalVideoHero />

        <Team2 />
        <Showcase1 />
        <Contact7 onSubmit={startInquiry} />
      </main>
      <Footer14 />
    </div>
  );
}
