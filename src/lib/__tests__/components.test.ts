import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import { COURSES, INSTITUTE } from '$lib/data';
import ContactSheet from '$lib/components/ContactSheet.svelte';
import CourseSheet from '$lib/components/CourseSheet.svelte';
import CoursesGrid from '$lib/components/CoursesGrid.svelte';
import SkeletonImage from '$lib/components/SkeletonImage.svelte';
import Page from '../../routes/+page.svelte';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe('SkeletonImage', () => {
  it('fades lazy images in once loaded', async () => {
    render(SkeletonImage, { src: '/x.webp', alt: 'x' });
    const img = screen.getByAltText('x');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveClass('opacity-0');
    await fireEvent.load(img);
    expect(img).toHaveClass('opacity-100');
  });

  it('shows eager images straight away with high priority', () => {
    render(SkeletonImage, { src: '/x.webp', alt: 'x', eager: true });
    const img = screen.getByAltText('x');
    expect(img).toHaveClass('opacity-100');
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('fetchpriority', 'high');
  });

  it('falls back to the emoji on error', async () => {
    const { container } = render(SkeletonImage, { src: '/x.webp', alt: 'x', emoji: '🐍' });
    await fireEvent.error(screen.getByAltText('x'));
    expect(screen.queryByAltText('x')).toBeNull();
    expect(container.textContent).toContain('🐍');
  });
});

describe('CoursesGrid', () => {
  it('filters by category', async () => {
    render(CoursesGrid, { onEnquire: vi.fn(), onDetails: vi.fn() });
    expect(screen.getAllByRole('article')).toHaveLength(COURSES.length);
    const chip = screen.getByRole('button', { name: 'Programming' });
    await fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByText(`Showing 3 of ${COURSES.length} courses`)).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getAllByRole('article')).toHaveLength(COURSES.length);
  });

  it('opens details and enquiries', async () => {
    const onEnquire = vi.fn();
    const onDetails = vi.fn();
    render(CoursesGrid, { onEnquire, onDetails });
    await fireEvent.click(screen.getByRole('button', { name: `View details: ${COURSES[0].title}` }));
    expect(onDetails).toHaveBeenCalledWith(COURSES[0]);
    await fireEvent.click(screen.getAllByRole('button', { name: 'Join now' })[0]);
    expect(onEnquire).toHaveBeenCalledWith(COURSES[0].title);
  });
});

describe('ContactSheet', () => {
  it('renders nothing when closed', () => {
    render(ContactSheet, { open: false, onClose: vi.fn() });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('encodes the course into the WhatsApp link', () => {
    const title = 'AI Tools & Prompt Engineering + C++ #1';
    render(ContactSheet, { open: true, course: title, onClose: vi.fn() });
    const wa = screen.getByRole('link', { name: /Chat on WhatsApp/ });
    const href = wa.getAttribute('href')!;
    expect(href.startsWith(`https://wa.me/${INSTITUTE.whatsappNumber}?text=`)).toBe(true);
    expect(decodeURIComponent(new URL(href).search.slice(6))).toContain(`"${title}"`);
    expect(wa).toHaveAttribute('target', '_blank');
    expect(wa.getAttribute('rel')).toContain('noreferrer');
    expect(screen.getByRole('link', { name: /Call us/ })).toHaveAttribute('href', `tel:${INSTITUTE.phoneE164}`);
    expect(screen.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', INSTITUTE.instagramUrl);
  });

  it('closes on Escape and locks scroll while open', async () => {
    const onClose = vi.fn();
    render(ContactSheet, { open: true, onClose });
    expect(document.body.style.overflow).toBe('hidden');
    await fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});

describe('CourseSheet', () => {
  it('renders nothing without a course', () => {
    render(CourseSheet, { course: null, onClose: vi.fn(), onEnquire: vi.fn() });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows the course details', () => {
    const c = COURSES[0];
    render(CourseSheet, { course: c, onClose: vi.fn(), onEnquire: vi.fn() });
    expect(screen.getByRole('dialog', { name: `${c.title} course details` })).toBeInTheDocument();
    for (const h of ["What you'll learn", "Who it's for", 'After this course'])
      expect(screen.getByRole('heading', { name: h })).toBeInTheDocument();
  });
});

describe('Page', () => {
  it('has one h1 and resets a course enquiry for a general one', async () => {
    render(Page);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).not.toMatch(/educrum|₹/i);

    await fireEvent.click(screen.getAllByRole('button', { name: 'Join now' })[0]);
    expect(screen.getByRole('dialog', { name: 'Contact options' })).toHaveTextContent(`Enquiring about ${COURSES[0].title}`);
    await fireEvent.click(screen.getByRole('button', { name: 'Close contact sheet' }));
    await wait(350);
    expect(screen.queryByRole('dialog')).toBeNull();

    await fireEvent.click(screen.getByRole('button', { name: 'Book a free demo' }));
    expect(screen.getByRole('dialog', { name: 'Contact options' })).toHaveTextContent('We reply within minutes');
  });

  it('goes from course details to a course enquiry', async () => {
    render(Page);
    await fireEvent.click(screen.getByRole('button', { name: `View details: ${COURSES[1].title}` }));
    await fireEvent.click(screen.getByRole('button', { name: 'Enquire about this course' }));
    expect(screen.getByRole('dialog', { name: 'Contact options' })).toHaveTextContent(`Enquiring about ${COURSES[1].title}`);
  });
});
