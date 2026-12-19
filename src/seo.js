export const siteUrl = 'https://www.philgoodmedia.de';
export const localPath = '/mediendesign-recklinghausen/';
export const homeMeta = {
  path: '/', title: 'Philgood Media | Art Direction & Grafikdesign aus Recklinghausen',
  description: 'Portfolio von Philip Spiekermann, Art Director und Grafikdesigner aus Recklinghausen. Branding, Packaging, Print und Social-Media-Design für Marken, Gastronomie und Sport.',
  image: '/icon-512.png',
};
export const localMeta = {
  path: localPath, title: 'Mediendesign Recklinghausen | Philgood Media',
  description: 'Mediendesign und Grafikdesign in Recklinghausen: individuelle Logos, Corporate Design, Print, Packaging und Social-Media-Design. Direkt mit Philip zusammenarbeiten.',
  image: '/fruehschicht/01-storefront.jpg',
};
export const sportsMeta = {
  path: '/vereinssport/', title: 'Social Media Design für Sportvereine in Recklinghausen | Philgood Media',
  description: 'Social-Media-Vorlagen im Poster-Look für Sportvereine im Kreis Recklinghausen. Spieltag, Ergebnis und Tor – in euren Vereinsfarben und selbst in Canva befüllbar.',
  image: '/vereinssport/hero_vereinssport_1920x1080.jpg',
};
export const pageMeta = route => route === 'vereinssport' ? sportsMeta : route === 'local' ? localMeta : homeMeta;
