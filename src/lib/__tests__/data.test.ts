import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COURSES, FEATURES, INSTITUTE, LOCATION, mapsDirectionsUrl, mapsEmbedUrl, mapsOpenUrl } from '$lib/data';
import { postalAddress, structuredData } from '$lib/seo';
import reference from '../../../docs/data/structured-data.json';

describe('institute', () => {
  it('has the right name and no old brand', () => {
    expect(INSTITUTE.name).toBe('Digitrum Computer & Digital Marketing Academy');
    expect(INSTITUTE.name.startsWith(INSTITUTE.shortName)).toBe(true);
    expect(JSON.stringify({ INSTITUTE, COURSES, FEATURES })).not.toMatch(/educrum/i);
  });

  it('uses one phone number in three formats', () => {
    expect(INSTITUTE.phoneE164).toMatch(/^\+\d{10,15}$/);
    expect(INSTITUTE.whatsappNumber).toMatch(/^\d{10,15}$/);
    expect(INSTITUTE.phoneE164.slice(1)).toBe(INSTITUTE.whatsappNumber);
    expect(INSTITUTE.phoneDisplay.replace(/\D/g, '')).toBe(INSTITUTE.whatsappNumber);
  });

  it('has a consistent Instagram handle, address, hours and message', () => {
    const path = new URL(INSTITUTE.instagramUrl).pathname.replace(/\//g, '');
    expect(INSTITUTE.instagramUrl.startsWith('https://')).toBe(true);
    expect(INSTITUTE.instagramHandle.toLowerCase()).toBe(`@${path}`.toLowerCase());
    expect(INSTITUTE.address.length).toBeGreaterThan(10);
    expect(INSTITUTE.hours.length).toBeGreaterThan(0);
    for (const h of INSTITUTE.hours) expect(h.day && h.time).toBeTruthy();
    expect(INSTITUTE.whatsappDefaultMessage).toContain(INSTITUTE.shortName);
  });
});

describe('courses', () => {
  it('have unique ids and titles and every required field', () => {
    expect(COURSES.length).toBeGreaterThan(0);
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
    expect(new Set(COURSES.map((c) => c.title)).size).toBe(COURSES.length);
    for (const c of COURSES) {
      for (const k of ['id', 'title', 'category', 'emoji', 'desc', 'duration', 'schedule', 'img'] as const) {
        expect(typeof c[k]).toBe('string');
        expect(c[k].length).toBeGreaterThan(0);
      }
      expect(c.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('have no prices', () => {
    for (const c of COURSES) {
      expect(c).not.toHaveProperty('fee');
      expect(JSON.stringify(c)).not.toMatch(/₹|Rs\.|Rs \d/);
    }
  });

  it('use local images that exist in static/', () => {
    for (const c of COURSES) {
      expect(c.img).toMatch(/^\/images\/courses\/[a-z0-9-]+\.(webp|jpe?g|png|avif)$/);
      expect(existsSync(`static${c.img}`)).toBe(true);
    }
  });

  it('have full details', () => {
    for (const c of COURSES) {
      expect(c.overview.length).toBeGreaterThan(50);
      expect(c.level).toBeTruthy();
      for (const list of [c.syllabus, c.suitableFor, c.outcomes]) {
        expect(Array.isArray(list)).toBe(true);
        expect(list.length).toBeGreaterThanOrEqual(2);
        expect(new Set(list).size).toBe(list.length);
      }
    }
  });

  it('keep CCC/DCA/ADCA and the languages separate, with no kids course', () => {
    const ids = COURSES.map((c) => c.id);
    for (const id of ['ccc', 'dca', 'adca', 'python', 'java', 'cpp']) expect(ids).toContain(id);
    expect(COURSES.filter((c) => c.category === 'Programming')).toHaveLength(3);
    expect(COURSES.some((c) => /kids/i.test(c.category))).toBe(false);
  });
});

describe('features', () => {
  it('are unique and exclude removed claims', () => {
    expect(FEATURES.length).toBeGreaterThan(0);
    expect(new Set(FEATURES).size).toBe(FEATURES.length);
    expect(FEATURES).not.toContain('AI-enabled learning in every course');
    expect(FEATURES).not.toContain('Small batches of max 12 students');
  });
});

describe('location', () => {
  it('derives the Maps URLs', () => {
    const target = encodeURIComponent(`${LOCATION.lat},${LOCATION.lng}`);
    expect(LOCATION.address).toBe(INSTITUTE.address);
    expect(Math.abs(LOCATION.lat)).toBeLessThanOrEqual(90);
    expect(Math.abs(LOCATION.lng)).toBeLessThanOrEqual(180);
    expect(mapsDirectionsUrl).toBe(`https://www.google.com/maps/dir/?api=1&destination=${target}`);
    expect(mapsEmbedUrl).toContain(`q=${target}`);
    expect(mapsEmbedUrl).toContain('output=embed');
    expect(mapsOpenUrl).toBe(LOCATION.mapsLink);
    expect(mapsOpenUrl.startsWith('https://maps.app.goo.gl/')).toBe(true);
  });
});

describe('seo', () => {
  it('parses the address without the plus code', () => {
    expect(postalAddress(INSTITUTE.address)).toEqual({
      '@type': 'PostalAddress',
      streetAddress: 'New Canal Rd, Mothrowala',
      addressLocality: 'Dehradun',
      addressRegion: 'Uttarakhand',
      postalCode: '248121',
      addressCountry: 'IN',
    });
  });

  it('builds the same JSON-LD as the reference', () => {
    expect(structuredData()).toEqual(reference);
  });
});
