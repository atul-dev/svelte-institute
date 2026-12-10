// Single entry point for site content. Edit the JSON files next to this one.
import instituteJson from './institute.json';
import featuresJson from './features.json';
import coursesJson from './courses.json';
import locationJson from './location.json';
import heroJson from './hero-image.json';
import type { Course, Institute } from './types';

export type { Course, Institute };

export const INSTITUTE: Institute = instituteJson;
export const FEATURES: string[] = featuresJson;
export const COURSES: Course[] = coursesJson;
export const HERO = heroJson;

// Location + derived Google Maps URLs (no API key needed)
const { lat, lng, address, mapsLink, showMap } = locationJson;
const target = lat != null && lng != null ? `${lat},${lng}` : address;
export const LOCATION = { address, mapsLink, lat, lng, showMap };
export const mapsOpenUrl =
  mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target)}`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(target)}&z=16&output=embed`;

// Contact links
export const telHref = `tel:${INSTITUTE.phoneE164}`;
export function whatsappHref(course = ''): string {
  const msg = course
    ? `Hi ${INSTITUTE.shortName}! I'd like to join the "${course}" course. Please share the details.`
    : INSTITUTE.whatsappDefaultMessage;
  return `https://wa.me/${INSTITUTE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export const CATEGORY_BADGE: Record<string, string> = {
  Computer: 'bg-sky-100 text-sky-700',
  'Digital & AI': 'bg-violet-100 text-violet-700',
  Accounting: 'bg-emerald-100 text-emerald-700',
  Programming: 'bg-accent-100 text-accent-800',
};
export const badgeClass = (category: string) => CATEGORY_BADGE[category] ?? 'bg-stone-100 text-stone-600';
