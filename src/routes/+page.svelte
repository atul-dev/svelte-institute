<script lang="ts">
  import { onMount } from 'svelte';
  import type { Course } from '$lib/data';
  import AboutSection from '$lib/components/AboutSection.svelte';
  import BottomNav from '$lib/components/BottomNav.svelte';
  import ContactSheet from '$lib/components/ContactSheet.svelte';
  import CourseSheet from '$lib/components/CourseSheet.svelte';
  import CoursesGrid from '$lib/components/CoursesGrid.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import TopNav from '$lib/components/TopNav.svelte';

  let sheetOpen = $state(false);
  let enquiryCourse = $state('');
  let activeId = $state('home');
  let detailCourse = $state<Course | null>(null);

  // course prefills the WhatsApp message; '' resets it for a general enquiry
  const openContact = (course = '') => {
    enquiryCourse = course;
    sheetOpen = true;
  };
  const closeContact = () => (sheetOpen = false);
  const openDetails = (c: Course) => (detailCourse = c);
  const closeDetails = () => (detailCourse = null);
  const enquireFromDetails = (title: string) => {
    detailCourse = null;
    openContact(title);
  };
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Scroll spy: highlight the nav item for the section in a thin band mid-screen
  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) activeId = e.target.id;
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ['home', 'courses', 'about']) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  });
</script>

<Seo />

<div class="min-h-screen bg-stone-50">
  <TopNav {activeId} onContact={() => openContact()} onDetails={openDetails} />
  <main>
    <Hero onContact={() => openContact()} />
    <CoursesGrid onEnquire={openContact} onDetails={openDetails} />
    <AboutSection onContact={() => openContact()} />
  </main>
  <Footer onDetails={openDetails} />
  <BottomNav {activeId} onNavigate={scrollToSection} onContact={() => openContact()} />
  <CourseSheet course={detailCourse} onClose={closeDetails} onEnquire={enquireFromDetails} />
  <ContactSheet open={sheetOpen} course={enquiryCourse} onClose={closeContact} />
</div>
