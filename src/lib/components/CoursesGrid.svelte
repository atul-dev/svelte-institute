<script lang="ts">
  import { COURSES, INSTITUTE, badgeClass, type Course } from '$lib/data';
  import Calendar from '$lib/icons/Calendar.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import SectionHeading from './SectionHeading.svelte';
  import SkeletonImage from './SkeletonImage.svelte';

  let { onEnquire, onDetails }: { onEnquire: (title: string) => void; onDetails: (c: Course) => void } = $props();

  const categories = ['All', ...new Set(COURSES.map((c) => c.category))];
  let filter = $state('All');
  const visible = $derived(filter === 'All' ? COURSES : COURSES.filter((c) => c.category === filter));
</script>

<section id="courses" class="mx-auto max-w-md px-5 py-14 md:max-w-5xl">
  <SectionHeading eyebrow="Courses" title="What we teach" subtitle="Small batches and a free demo class for every course." />

  <div class="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
    {#each categories as cat (cat)}
      <button
        type="button"
        aria-pressed={filter === cat}
        onclick={() => (filter = cat)}
        class="min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-fluid-xs font-bold transition active:scale-95 {filter === cat
          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
          : 'border-stone-300 bg-white text-stone-600 hover:border-blue-300'}"
      >
        {cat}
      </button>
    {/each}
  </div>

  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {#each visible as course (course.id)}
      <article
        class="relative flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md"
      >
        <SkeletonImage
          src={course.img}
          alt="{course.title} course at {INSTITUTE.name}, {INSTITUTE.city}"
          emoji={course.emoji}
          class="aspect-[16/10] shrink-0"
        />
        <div class="flex flex-1 flex-col gap-3 p-5">
          <span class="self-start rounded-full px-2.5 py-1 text-fluid-xs font-bold {badgeClass(course.category)}">
            {course.category}
          </span>
          <div class="flex items-start gap-2">
            <span aria-hidden="true" class="text-fluid-lg">{course.emoji}</span>
            <h3 class="font-display text-fluid-lg font-semibold text-slate-900">
              <button
                type="button"
                data-card-link
                onclick={() => onDetails(course)}
                class="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none after:focus-visible:rounded-3xl after:focus-visible:ring-2 after:focus-visible:ring-blue-500"
              >
                {course.title}
              </button>
            </h3>
          </div>
          <p class="text-fluid-xs text-stone-500">{course.desc}</p>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-fluid-xs text-stone-600">
            <span class="inline-flex items-center gap-1.5"><Calendar class="h-3.5 w-3.5 text-blue-500" />{course.duration}</span>
            <span class="inline-flex items-center gap-1.5"><Clock class="h-3.5 w-3.5 text-blue-500" />{course.schedule}</span>
          </div>
          <div class="relative z-10 mt-auto grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onclick={() => onDetails(course)}
              aria-label="View details: {course.title}"
              class="tap-target h-11 rounded-xl border border-stone-300 bg-white text-fluid-sm font-bold text-slate-800 transition hover:border-blue-300 active:scale-[0.97]"
            >
              View details
            </button>
            <button
              type="button"
              onclick={() => onEnquire(course.title)}
              aria-haspopup="dialog"
              class="tap-target h-11 rounded-xl bg-blue-600 text-fluid-sm font-bold text-white transition hover:bg-blue-700 active:scale-[0.97]"
            >
              Join now
            </button>
          </div>
        </div>
      </article>
    {/each}
  </div>

  <p class="mt-6 text-center text-fluid-xs text-stone-500">Showing {visible.length} of {COURSES.length} courses</p>
</section>
