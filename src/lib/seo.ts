import type { Metadata } from 'next';
import { SITE_URL, site } from './site';

export const abs = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}): Metadata {
  const url = abs(path);
  const og = `${SITE_URL}/og/?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: 'es_CO',
      images: [{ url: og, width: 1200, height: 630, alt: title }],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

export const orgId = `${SITE_URL}/#organization`;

export function organizationSchema() {
  const sameAs = [...Object.values(site.social).filter(Boolean), site.google.mapsUrl];
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LegalService'],
    '@id': orgId,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.tagline,
    description:
      'Firma de abogados en Bogotá para empresas y personas: planes jurídicos por suscripción, deudas, centrales de riesgo, pensiones, trámites desde el exterior y arriendos.',
    knowsAbout: ['Derecho laboral', 'Contratos comerciales', 'Cobro de cartera', 'Insolvencia de persona natural', 'Centrales de riesgo', 'Pensiones', 'Derecho del consumidor', 'Arrendamientos'],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-avenza-lex.png`,
    image: `${SITE_URL}/brand/logo-avenza-lex.png`,
    taxID: site.nit,
    email: site.email,
    telephone: site.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: 'Bogotá',
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: [{ '@type': 'City', name: 'Bogotá' }, { '@type': 'Country', name: 'Colombia' }],
    hasMap: site.google.mapsUrl,
    openingHoursSpecification: site.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    founder: [{ '@type': 'Person', name: site.legalRep, jobTitle: 'Socio y representante legal' }],
    priceRange: '$$',
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function serviceSchema(s: {
  name: string;
  description: string;
  path: string;
  offers?: { name: string; price: number }[];
  offerDescription?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { '@id': orgId },
    areaServed: { '@type': 'Country', name: 'Colombia' },
    ...(s.offers
      ? {
          offers: s.offers.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            price: o.price,
            priceCurrency: 'COP',
            description: s.offerDescription ?? 'Valor mensual desde, antes de IVA',
          })),
        }
      : {}),
  };
}
