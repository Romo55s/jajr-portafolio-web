import { useRef } from 'react';
import GlareHover from '../react-bits/GlareHover';
import SplitText from '../react-bits/SplitText';
import SpotlightCard from '../react-bits/SpotlightCard';
import ChapterIndex from './ChapterIndex';
import { Action, CaseShot, Icon, NewTab, Reveal, TicketPreview } from './PortfolioPrimitives';
import { usePortraitMotion } from './usePortraitMotion';

const nameFrom = { opacity:.75, yPercent:16 };
const nameTo = { opacity:1, yPercent:0 };

export default function PortraitPortfolio() {
  const root = useRef<HTMLDivElement>(null);
  usePortraitMotion(root);
  return (
<div className="portrait-shell" id="arriba" ref={root}>
<header className="top wrap"><a className="brand" href="#arriba"><svg className="monogram" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="5" stroke="currentColor"/><path pathLength="1" d="M8 10h16m-8 0v12m3-7h3a2.5 2.5 0 0 1 0 5h-3m2.5 0 3 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>Jose Antonio</a><nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#servicios">Servicios</a><a href="#contacto">Contacto</a></nav></header>
<main className="wrap" id="contenido">
<section className="hero" aria-labelledby="intro"><div><p className="meta accent">Diseño + desarrollo · Aguascalientes</p><h1 id="intro"><span className="hero-greeting">Hola, soy</span><SplitText tag="span" text="Jose Antonio." className="hero-name" splitType="chars" trigger="load" mask duration={.74} delay={24} textAlign="left" from={nameFrom} to={nameTo}/><span className="hero-tagline">Diseño para que te elijan.</span></h1><p className="lead">Hago menús para pedir por WhatsApp y páginas para agendar una cita o cotizar un servicio.</p><div className="buttons"><Action className="btn" href="#proyectos">Ver proyectos <Icon name="down" /></Action><Action className="btn ghost" href="#contacto">Hablemos</Action></div></div>
<figure className="portrait"><GlareHover className="frame portrait-glare" width="100%" borderRadius="8px" borderColor="#817e84" glareColor="#f0dfff" glareOpacity={.16} glareSize={34} transitionDuration={840}><img src="/tony-retrato-transparente.png" alt="Retrato en blanco y negro de Jose Antonio" width="845" height="1024" fetchPriority="high" decoding="async" /><span className="stamp meta" aria-hidden="true">TR / 01</span></GlareHover><figcaption><span className="meta">Jose Antonio</span><span className="meta">Portafolio independiente</span></figcaption></figure></section>
<ChapterIndex />
<section id="proyectos" aria-labelledby="work"><header className="work-head"><div><Reveal><p className="meta accent">Proyectos seleccionados</p><h2 id="work">De la visita a la acción.</h2></Reveal></div><p className="meta">Tres recorridos · Una demo y tres sitios reales</p></header>
<div className="journey"><ChapterIndex rail />
<div className="chapters">
<article className="chapter" id="pedir"><header><Reveal distance={19} stagger={.055}><p className="meta accent"><Icon name="menu" />01 / Para restaurantes</p><h2>Pedir sin vueltas.</h2><p className="lead">Abres el menú, armas tu carrito y ves cómo quedaría el mensaje en WhatsApp. La demo no envía pedidos.</p></Reveal></header>
<div className="feature"><figure><CaseShot src="/cases/casa-del-borrego-landing.jpg" alt="Captura del menú de demostración Casa del Borrego" href="/demo-birria/" label="Abrir demo de Casa del Borrego" /><figcaption className="case-top"><span>Casa del Borrego <span className="meta accent">· Propuesta no oficial</span></span><NewTab className="case-link demo-link" href="/demo-birria/">Probar demo <Icon name="open" /></NewTab></figcaption></figure>
<TicketPreview /></div>
<div className="steps"><span>01 · Abre por QR o NFC</span><span>02 · Arma tu carrito</span><span>03 · Envía por WhatsApp</span></div></article>
<article className="chapter" id="reservar"><header><Reveal distance={19} stagger={.055}><p className="meta accent"><Icon name="date" />02 / Para servicios</p><h2>Reservar a tu manera.</h2><p className="lead">Dos formas de usar Cal.com: abrir la agenda en otra pestaña o elegir horario en la misma página.</p></Reveal></header>
<div className="duo">
<article><CaseShot href="https://www.ibsa-nutricion.com/" label="Ver IBSA Nutrición en otra pestaña" src="/cases/ibsa.webp" alt="Captura de la página de IBSA Nutrición" /><div className="case-caption"><p className="meta accent">A / Enlace externo</p><h3>IBSA Nutrición</h3><p>El botón de la página lleva a la agenda de Cal.com.</p><NewTab className="case-link" href="https://www.ibsa-nutricion.com/">Ver sitio <Icon name="open" /></NewTab></div></article>
<article><CaseShot href="https://totalpropertybuildersnvmx.com/?lang=en" label="Ver Total Property Builders en otra pestaña" src="/cases/total.webp" alt="Captura de Total Property Builders" /><div className="case-caption"><p className="meta accent">B / Agenda integrada</p><h3>Total Property Builders</h3><p>La agenda se consulta desde la propia página.</p><NewTab className="case-link" href="https://totalpropertybuildersnvmx.com/?lang=en">Ver sitio <Icon name="open" /></NewTab></div></article></div></article>
<article className="chapter" id="cotizar"><header><Reveal distance={19} stagger={.055}><p className="meta accent"><Icon name="chat" />03 / Para trabajos a medida</p><h2>Cotizar con algo en mente.</h2><p className="lead">Una galería para que la gente vea lo que haces y te escriba con una idea más clara.</p></Reveal></header>
<div className="quote-grid"><CaseShot href="https://kuni-rho.vercel.app/" label="Ver Kuni en otra pestaña" src="/cases/kuni.webp" alt="Captura del catálogo de Kuni Cocinas y Closets" /><div><p className="meta accent">Sitio real / Catálogo</p><h3>Kuni Cocinas y Closets</h3><p>Fotos de cocinas y closets con un acceso directo a WhatsApp para pedir cotización.</p><NewTab className="case-link" href="https://kuni-rho.vercel.app/">Ver sitio <Icon name="open" /></NewTab></div></div></article>
</div></div></section>
<section className="services" id="servicios" aria-labelledby="offer"><div><p className="meta accent">Servicios</p><h2 id="offer">Qué puedo hacer por tu negocio.</h2><p>La página se diseña con tus fotos, tus colores y la forma en que atiendes a tus clientes.</p></div><Reveal className="ledger" stagger={.09}>
<div className="row"><span className="meta accent">01</span><div><h3>Menú digital con carrito</h3><p>Una sola liga para tu negocio. El cliente arma y envía su pedido por WhatsApp.</p></div></div>
<div className="row"><span className="meta accent">02</span><div><h3>Stand con QR + NFC</h3><p>Opcional, personalizado y listo para abrir la misma liga en el local.</p></div></div>
<div className="row"><span className="meta accent">03</span><div><h3>Página de servicios</h3><p>Una landing para mostrar tu trabajo, recibir cotizaciones o integrar Cal.com.</p></div></div>
</Reveal></section>
<section className="delivery-area" aria-labelledby="ownership"><Reveal><SpotlightCard className="delivery" spotlightColor="#d1c3fa" intensity={.08} borderGlow={.15} proximity={0} flare={false}><div><p className="meta accent">Entrega y soporte</p><h2 id="ownership">Tu sitio se queda contigo.</h2><p>Yo te lo dejo funcionando. Si algún día cambias de proveedor, tu dominio y tus archivos se quedan contigo.</p></div><ol><li>Vemos una demo y acordamos el alcance.</li><li>La adapto a tu marca y revisamos juntos.</li><li>Publico en tus cuentas y te entrego los archivos.</li><li>Si luego necesitas contenido nuevo o funciones extra, se cotizan aparte.</li></ol></SpotlightCard></Reveal></section>
<section className="close" id="contacto"><Reveal stagger={.07} distance={13}><p className="meta">Hablemos de tu negocio</p><h2>¿Qué quieres que hagan tus clientes?</h2><p className="lead">Cuéntame qué vendes o qué servicio das y vemos qué les haría más fácil el siguiente paso.</p><div className="buttons"><Action className="btn" href="https://www.linkedin.com/in/tony55s/" external>Hablemos en LinkedIn <Icon name="open" /></Action></div></Reveal></section>
</main><footer className="wrap"><span className="meta">Jose Antonio · Diseño y desarrollo</span><span className="meta"><NewTab href="https://www.tonyromo.org/">Portafolio técnico <Icon name="open" /></NewTab></span></footer></div>
  );
}
