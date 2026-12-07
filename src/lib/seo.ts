import { COURSES, HERO, INSTITUTE, LOCATION } from '$lib/data';

export const SITE_URL = INSTITUTE.website.replace(/\/+$/, '') + '/';
export const TITLE = 'Computer & Digital Marketing Courses in Dehradun | Digitrum';
export const DESCRIPTION =
  'Digitrum, Dehradun: computer, CCC, DCA, ADCA, digital marketing, AI tools, Power BI, Tally with GST, Python, Java & C++ courses. Free demo class.';
export const SHARE_IMG = SITE_URL + HERO.SHARE_IMG_PATH.replace(/^\//, '');

export function postalAddress(line: string) {
  const parts = line.split(',').map((p) => p.trim()).filter(Boolean);
  const statePin = parts.at(-1)?.match(/^(.+?)\s+(\d{6})$/); // "Uttarakhand 248121"
  if (parts.length < 3 || !statePin)
    return { '@type': 'PostalAddress', streetAddress: line, addressCountry: 'IN' };
  return {
    '@type': 'PostalAddress',
    // drop the Google plus code (727J+4R3): it is not a street address
    streetAddress: parts
      .slice(0, -2)
      .filter((p) => !/^[23456789CFGHJMPQRVWX]{4,}\+/i.test(p))
      .join(', '),
    addressLocality: parts.at(-2),
    addressRegion: statePin[1],
    postalCode: statePin[2],
    addressCountry: 'IN',
  };
}

// Opening hours are deliberately left out until the real hours are confirmed. No prices.
export function structuredData() {
  const orgId = `${SITE_URL}#organization`;
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': orgId,
    name: INSTITUTE.name,
    description: INSTITUTE.tagline,
    url: SITE_URL,
    image: SHARE_IMG,
    logo: `${SITE_URL}apple-touch-icon.png`,
    telephone: INSTITUTE.phoneE164,
    address: postalAddress(INSTITUTE.address),
    ...(LOCATION.lat != null && LOCATION.lng != null
      ? { geo: { '@type': 'GeoCoordinates', latitude: LOCATION.lat, longitude: LOCATION.lng } }
      : {}),
    ...(LOCATION.mapsLink ? { hasMap: LOCATION.mapsLink } : {}),
    areaServed: INSTITUTE.city,
    sameAs: [INSTITUTE.instagramUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Courses',
      itemListElement: COURSES.map((c) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Course',
          name: c.title,
          description: c.overview ?? c.desc,
          teaches: c.syllabus,
          educationalLevel: c.level,
          provider: { '@id': orgId },
        },
      })),
    },
  };
}
