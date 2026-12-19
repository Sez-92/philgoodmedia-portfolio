import { ProjectLink } from './ProjectRequest.jsx';

const offers = [
  ['Logo & Corporate Design', 'Vom ersten Logo bis zur visuellen Identität: Farben, Typografie und Gestaltungselemente, die auf allen Medien zusammenpassen.'],
  ['Print & Packaging', 'Speisekarten, Flyer, Poster und Verpackungen – gestaltet für den Moment, in dem deine Marke tatsächlich in der Hand liegt.'],
  ['Social Media & Kampagnen', 'Wiedererkennbare Grafiken, Kampagnenmotive und individuell gestaltete Vorlagen für deinen digitalen Auftritt.'],
  ['Messe & Raumgrafik', 'Visuelle Konzepte für den Raum, damit deine Marke auch außerhalb des Bildschirms eine klare Präsenz zeigt.'],
];
const work = [
  { title: 'Frühschicht', type: 'Branding · Packaging · Interior', note: 'Freies Konzeptprojekt', image: '/fruehschicht/01-storefront.jpg', alt: 'Frühschicht – Bäckereikonzept mit cremefarbener Wortmarke auf rotem Schild', href: '/#fruehschicht' },
  { title: 'Glutenfry', type: 'Brand Design · Packaging · Print', image: '/gf_brand.png', alt: 'Glutenfry – farbenfrohe visuelle Markenidentität', href: '/#glutenfry' },
  { title: 'Vereinssport', type: 'Social Media · Vereinsdesign', image: '/vereinssport/hero_vereinssport_1920x1080.jpg', alt: 'Social-Media-Gestaltung für Fußballvereine im Ruhrgebiet', href: '/vereinssport/' },
];

export default function LocalDesign() {
  return <article className="local-design">
    <header className="local-hero">
      <div className="section-top"><span>Philgood Media · Philip Spiekermann</span><span>Recklinghausen / Ruhrgebiet</span></div>
      <h1>Mediendesign &amp;<br/>Grafikdesign in <span>Recklinghausen.</span></h1>
      <div className="local-hero-bottom">
        <p>Ein eigener Charakter für deine Marke. Ich gestalte Logos, visuelle Identitäten und Medien für Unternehmen, Gastronomie und Vereine – von der ersten Idee bis zur finalen Gestaltung.</p>
        <ProjectLink className="pill dark">Projekt besprechen ↗</ProjectLink>
      </div>
    </header>
    <figure className="local-feature">
      <div className="local-feature-images"><img src="/fruehschicht/01-storefront.jpg" alt="Frühschicht – Wortmarke und Außenauftritt einer Bäckerei" width="1728" height="2304" fetchpriority="high"/><img src="/fruehschicht/02-interior.jpg" alt="Frühschicht – Innenraum mit Holz, Glasbausteinen und roten Sitzbänken" width="1728" height="2304" loading="lazy"/></div>
      <figcaption><span>Frühschicht · Freies Konzeptprojekt</span><a href="/#fruehschicht">Projekt ansehen ↗</a></figcaption>
    </figure>
    <section className="local-section" aria-labelledby="local-services">
      <div className="local-lead"><h2 id="local-services">Gestaltung mit Substanz.</h2><p>Ob neue Marke, frischer Auftritt oder einzelne Kampagne: Als Grafikdesigner aus Recklinghausen entwickle ich Gestaltung, die zu deinem Vorhaben passt und über verschiedene Medien hinweg funktioniert.</p></div>
      <div className="local-offers">{offers.map(([title,copy])=><div className="local-offer" key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div>
    </section>
    <section className="local-section local-work" aria-labelledby="local-work">
      <div className="local-lead"><h2 id="local-work">So kann das aussehen.</h2><p>Ausgewählte Arbeiten aus Branding, Packaging und Vereinsdesign.</p></div>
      <div className="local-work-grid">{work.map(p=><a className="local-work-card" href={p.href} key={p.title}><div className="local-work-image"><img src={p.image} alt={p.alt} loading="lazy" decoding="async"/></div><div className="local-work-caption"><h3>{p.title}</h3><span aria-hidden="true">↗</span></div><p>{p.type}{p.note&&<> · {p.note}</>}</p></a>)}</div>
    </section>
    <section className="local-section local-process" aria-labelledby="local-process">
      <div className="local-lead"><h2 id="local-process">Direkt zusammenarbeiten.</h2><p>Ich bin Philip, Art Director und Grafikdesigner aus Recklinghausen. Du arbeitest direkt mit mir – für Projekte im Kreis Recklinghausen, im Ruhrgebiet und darüber hinaus auch digital.</p></div>
      <ol className="local-steps">
        <li><h3>Kennenlernen</h3><p>Wir klären Ziel, Umfang und Anforderungen an dein Projekt.</p></li>
        <li><h3>Konzept &amp; Design</h3><p>Ich entwickle eine gestalterische Richtung und arbeite sie mit deinem Feedback aus.</p></li>
        <li><h3>Umsetzung</h3><p>Du erhältst die abgestimmte Gestaltung in den für dein Projekt passenden Formaten.</p></li>
      </ol>
      <a className="local-text-link" href="/#ueber">Mehr über mich ↗</a>
    </section>
  </article>;
}
