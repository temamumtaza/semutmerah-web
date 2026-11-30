import { site } from '../data/site';

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TravelAgency'],
  '@id': `${site.url}/#org`,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: `+${site.whatsapp}`,
  email: site.email,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/og-default.jpg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: ['Kemuning', 'Ngargoyoso', 'Tawangmangu', 'Karanganyar', 'Solo Raya'].map((name) => ({ '@type': 'Place', name })),
  sameAs: Object.values(site.social),
});

export const breadcrumbs = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site.url + it.url })),
});

export const faqPage = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const service = (o: { name: string; description: string; url: string; price?: number }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: o.name,
  description: o.description,
  url: site.url + o.url,
  provider: { '@id': `${site.url}/#org` },
  areaServed: 'Karanganyar, Jawa Tengah',
  ...(o.price
    ? { offers: { '@type': 'Offer', priceCurrency: 'IDR', price: o.price, priceSpecification: { '@type': 'UnitPriceSpecification', price: o.price, priceCurrency: 'IDR', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'orang' } } } }
    : {}),
});

export const article = (o: { title: string; description: string; url: string; date: Date; image: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: o.title,
  description: o.description,
  datePublished: o.date.toISOString(),
  image: o.image,
  url: site.url + o.url,
  author: { '@id': `${site.url}/#org` },
  publisher: { '@id': `${site.url}/#org` },
});
