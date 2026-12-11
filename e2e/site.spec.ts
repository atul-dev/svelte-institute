import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import courses from '../src/lib/data/courses.json' with { type: 'json' };
import institute from '../src/lib/data/institute.json' with { type: 'json' };

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 768;
const dialog = (page: Page, name = 'Contact options') => page.getByRole('dialog', { name });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('page basics', () => {
  test('title, lang, one h1, no forbidden text', async ({ page }) => {
    await expect(page).toHaveTitle('Computer & Digital Marketing Courses in Dehradun | Digitrum');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Digitrum/);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const id of ['home', 'courses', 'about']) await expect(page.locator(`section#${id}`)).toHaveCount(1);
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/educrum|₹/i);
  });

  test('no errors, no remote images, no broken requests', async ({ page, baseURL }) => {
    const errors: string[] = [];
    const remoteImages: string[] = [];
    const broken: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !/google|maps|gstatic/i.test(m.text()) && errors.push(m.text()));
    page.on('request', (r) => {
      if (r.resourceType() === 'image' && r.frame() === page.mainFrame() && !r.url().startsWith(baseURL!))
        remoteImages.push(r.url());
    });
    page.on('response', (r) => r.url().startsWith(baseURL!) && r.status() >= 400 && broken.push(`${r.status()} ${r.url()}`));
    await page.reload();
    // scroll through the page so lazy images load (mouse.wheel is unsupported on mobile WebKit)
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await page.waitForLoadState('networkidle');
    const imgs = await page.locator('img').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).currentSrc || (e as HTMLImageElement).src));
    for (const src of imgs) expect(new URL(src).origin).toBe(new URL(baseURL!).origin);
    expect(errors).toEqual([]);
    expect(broken).toEqual([]);
    expect(remoteImages.filter((u) => !/google|gstatic/.test(u))).toEqual([]);
  });
});

test.describe('hero', () => {
  test('logo, h1 and CTA in the first screen', async ({ page }) => {
    const logo = page.getByRole('link', { name: institute.name }).filter({ visible: true }).first();
    await expect(logo.locator('svg')).toHaveCount(2);
    await expect(logo).toHaveText('');
    await expect(logo).not.toContainText('Institute');
    await expect(page.locator('h1')).toContainText('Computer & Digital Marketing Courses in Dehradun');
    await expect(page.locator('h1')).toBeInViewport();
    await expect(page.getByRole('button', { name: 'Enquire / Join now' })).toBeInViewport();
  });

  test('hero image loads inside #home', async ({ page }) => {
    const img = page.locator('#home').getByAltText(/^Students learning together/);
    await expect(img).toHaveClass(/opacity-100/);
    expect(await img.evaluate((e) => (e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  });

  test('no batch-start badge and no durations', async ({ page }) => {
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/New batch starts/i);
    expect(text).not.toMatch(/morning (&|and) evening/i);
    expect(text).not.toMatch(/\b\d+[- ]months?\b/i);
  });

  test('visible Enquire is not covered and opens the dialog', async ({ page }) => {
    const enquire = page.getByRole('button', { name: 'Enquire', exact: true }).filter({ visible: true });
    const box = (await enquire.boundingBox())!;
    const onTop = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.closest('button')?.textContent?.trim(),
      [box.x + box.width / 2, box.y + box.height / 2],
    );
    expect(onTop).toBe('Enquire');
    await enquire.click();
    await expect(dialog(page)).toBeVisible();
  });

  test('See courses jumps to #courses', async ({ page }) => {
    await page.getByRole('link', { name: 'See courses →' }).click();
    await expect(page.getByRole('heading', { name: 'What we teach' })).toBeInViewport();
    await expect(page).toHaveURL(/#courses$/);
  });
});

test.describe('courses', () => {
  test('filter chips', async ({ page }) => {
    const cards = page.locator('#courses article');
    await expect(cards).toHaveCount(courses.length);
    await page.getByRole('button', { name: 'Programming', exact: true }).click();
    await expect(cards).toHaveCount(3);
    await expect(page.getByText(`Showing 3 of ${courses.length} courses`)).toBeVisible();
    await page.getByRole('button', { name: 'All', exact: true }).click();
    await expect(cards).toHaveCount(courses.length);
  });

  test('all card images load', async ({ page }) => {
    for (const img of await page.locator('#courses article img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveClass(/opacity-100/);
    }
  });

  test('card photo, title and View details open the course; Join now opens contact', async ({ page }) => {
    const c = courses[0];
    const card = page.locator('#courses article').first();
    // the title's ::after overlay covers the photo, so click through it at the photo's position
    await card.locator('img').click({ force: true });
    await expect(dialog(page, `${c.title} course details`)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.getByRole('button', { name: `View details: ${c.title}` }).click();
    await expect(dialog(page, `${c.title} course details`)).toBeVisible();
    await page.getByRole('button', { name: 'Close course details' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await card.getByRole('button', { name: 'Join now', exact: true }).click();
    await expect(dialog(page)).toContainText(`Enquiring about ${c.title}`);
    await expect(page.getByRole('dialog')).toHaveCount(1);
  });

  test('desktop: first row Join now buttons line up', async ({ page }) => {
    test.skip(!isDesktop(page));
    const tops = await Promise.all(
      [0, 1, 2].map(async (i) => (await page.getByRole('button', { name: 'Join now', exact: true }).nth(i).boundingBox())!.y),
    );
    expect(new Set(tops).size).toBe(1);
  });
});

test.describe('sheets', () => {
  test('details → enquire, sticky footer', async ({ page }) => {
    const c = courses[3];
    await page.getByRole('button', { name: `View details: ${c.title}` }).click();
    const enquire = page.getByRole('button', { name: 'Enquire about this course' });
    await expect(enquire).toBeInViewport();
    await enquire.click();
    await expect(dialog(page)).toContainText(`Enquiring about ${c.title}`);
  });

  test('contact closes on Escape, X and backdrop; scroll lock', async ({ page }) => {
    const open = () => page.getByRole('button', { name: 'Book a free demo' }).click();
    await open();
    await expect(dialog(page)).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    await open();
    await page.getByRole('button', { name: 'Close contact sheet' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await open();
    await page.waitForTimeout(350);
    await page.mouse.click(10, 10);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('general enquiry after a course enquiry resets the course', async ({ page }) => {
    await page.getByRole('button', { name: 'Join now', exact: true }).first().click();
    await expect(dialog(page)).toContainText('Enquiring about');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.getByRole('button', { name: 'Book a free demo' }).click();
    await expect(dialog(page)).toContainText('We reply within minutes');
  });

  test('desktop: contact dialog is centred', async ({ page }) => {
    test.skip(!isDesktop(page));
    await page.getByRole('banner').getByRole('button', { name: 'Enquire' }).click();
    const panel = dialog(page).locator('.pointer-events-auto');
    await page.waitForTimeout(400);
    const box = (await panel.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(2);
    expect(vp.height - (box.y + box.height)).toBeGreaterThan(10);
  });
});

test.describe('navigation', () => {
  test('phones: bottom nav', async ({ page }) => {
    test.skip(isDesktop(page));
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
    await nav.getByRole('button', { name: 'About' }).click();
    await expect(nav.getByRole('button', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    await nav.getByRole('button', { name: 'Home' }).click();
    await expect(nav.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    await nav.getByRole('button', { name: 'Contact' }).click();
    await expect(dialog(page)).toBeVisible();
  });

  test('phones: copyright ends above the bottom bar', async ({ page }) => {
    test.skip(isDesktop(page));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    const copy = (await page.getByText(/All rights reserved/).boundingBox())!;
    const bar = (await page.getByRole('navigation', { name: 'Primary' }).boundingBox())!;
    expect(copy.y + copy.height).toBeLessThanOrEqual(bar.y);
  });

  test('desktop: top nav, dropdown and phone link', async ({ page }) => {
    test.skip(!isDesktop(page));
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();
    await expect(page.getByRole('banner').getByRole('link', { name: institute.phoneDisplay })).toHaveAttribute('href', `tel:${institute.phoneE164}`);
    await nav.getByRole('link', { name: 'About' }).click();
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    await page.waitForTimeout(800);
    const h = (await page.getByRole('heading', { name: 'A calm place to learn' }).boundingBox())!;
    expect(h.y).toBeGreaterThanOrEqual(72);

    await nav.getByRole('link', { name: 'Courses' }).hover();
    const items = nav.locator('ul li');
    await expect(items).toHaveCount(courses.length);
    await items.nth(4).getByRole('button').click();
    await expect(dialog(page, `${courses[4].title} course details`)).toBeVisible();
  });
});

test.describe('location and footer', () => {
  test('map and links', async ({ page }) => {
    await expect(page.locator('iframe[title^="Map showing"]')).toHaveAttribute('src', /output=embed/);
    await expect(page.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', /google\.com\/maps\/dir\/\?api=1&destination=30\.26/);
    await expect(page.getByRole('link', { name: /Open in Maps/ })).toHaveAttribute('href', /maps\.app\.goo\.gl/);
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText(institute.name);
    await expect(footer).toContainText(String(new Date().getFullYear()));
    await expect(footer.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /wa\.me/);
    await expect(footer.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', institute.instagramUrl);
  });
});

test.describe('responsive and accessibility', () => {
  test('no sideways scroll', async ({ page }) => {
    for (const width of [320, 360, 390, 440, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test('phones: tap targets ≥ 44px', async ({ page }) => {
    test.skip(isDesktop(page));
    const small = await page.locator('button:visible, .tap-target:visible').evaluateAll((els) =>
      els
        .filter((e) => !e.hasAttribute('data-card-link'))
        .map((e) => ({ t: e.textContent?.trim() || e.getAttribute('aria-label'), r: e.getBoundingClientRect() }))
        .filter(({ r }) => r.width < 44 || r.height < 44)
        .map(({ t, r }) => `${t} ${r.width}x${r.height}`),
    );
    expect(small).toEqual([]);
  });

  test('links and images', async ({ page }) => {
    for (const a of await page.locator('a[target="_blank"]').all()) expect(await a.getAttribute('rel')).toContain('noreferrer');
    for (const img of await page.locator('img').all()) expect(await img.getAttribute('alt')).not.toBeNull();
  });

  test('axe: no serious or critical issues', async ({ page }) => {
    const check = async () => {
      const { violations } = await new AxeBuilder({ page }).exclude('iframe').analyze();
      return violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`);
    };
    expect(await check()).toEqual([]);
    await page.getByRole('button', { name: 'Book a free demo' }).click();
    await page.waitForTimeout(400);
    expect(await check()).toEqual([]);
  });
});
