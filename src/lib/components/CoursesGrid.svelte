<script lang="ts">
  import { COURSES, INSTITUTE, badgeClass, type Course } from '$lib/data';
  import ArrowRight from '$lib/icons/ArrowRight.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import SectionHeading from './SectionHeading.svelte';
  import SkeletonImage from './SkeletonImage.svelte';

  let { onEnquire, onDetails }: { onEnquire: (title: string) => void; onDetails: (c: Course) => void } = $props();

  const categories = ['All', ...new Set(COURSES.map((c) => c.category))];
  let filter = $state('All');
  const visible = $derived(filter === 'All' ? COURSES : COURSES.filter((c) => c.category === filter));
</script>

<section id="courses" class="mx-auto max-w-md px-5 py-16 md:max-w-6xl md:py-24">
  <div class="md:flex md:items-end md:justify-between md:gap-8">
    <SectionHeading eyebrow="Courses" title="What we teach" subtitle="Small batches and a free demo class for every course." class="mb-6 md:mb-8" />

    <div class="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:shrink-0 md:px-0">
      {#each categories as cat (cat)}
        <button
          type="button"
          aria-pressed={filter === cat}
          onclick={() => (filter = cat)}
          class="min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-fluid-xs font-bold transition active:scale-95 {filter === cat
            ? 'border-ink bg-ink text-white shadow-md shadow-ink/20'
            : 'border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink'}"
        >
          {cat}
        </button>
      {/each}
    </div>
  </div>

  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
    {#each visible as course (course.id)}
      <article
        class="group relative flex flex-col rounded-[1.75rem] border border-line bg-white p-2 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/10"
      >
        <div class="relative">
          <SkeletonImage
            src={course.img}
            alt="{course.title} course at {INSTITUTE.name}, {INSTITUTE.city}"
            emoji={course.emoji}
            class="aspect-[16/10] shrink-0 rounded-[1.35rem]"
            imgClass="group-hover:scale-[1.03]"
          />
          <span
            class="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ring-1 ring-white/70 {badgeClass(course.category)}"
          >
            {course.category}
          </span>
        </div>

        <div class="flex flex-1 flex-col gap-3 px-3 pb-3 pt-4">
          <div class="flex items-start gap-2.5">
            <span aria-hidden="true" class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper text-lg ring-1 ring-line">{course.emoji}</span>
            <h3 class="pt-0.5 font-display text-fluid-lg font-bold tracking-tight text-ink">
              <button
                type="button"
                data-card-link
                onclick={() => onDetails(course)}
                class="text-left after:absolute after:inset-0 after:rounded-[1.75rem] after:content-[''] focus-visible:outline-none after:focus-visible:ring-2 after:focus-visible:ring-indigo-500"
              >
                {course.title}
              </button>
            </h3>
          </div>
          <p class="text-fluid-xs text-ink-muted">{course.desc}</p>
          <p class="inline-flex items-center gap-1.5 text-fluid-xs font-semibold text-ink-soft">
            <Clock class="h-3.5 w-3.5 text-indigo-500" />{course.schedule}
          </p>
          <div class="relative z-10 mt-auto grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onclick={() => onDetails(course)}
              aria-label="View details: {course.title}"
              class="tap-target h-11 rounded-xl border border-line bg-white text-fluid-sm font-bold text-ink transition hover:border-ink/30 active:scale-[0.97]"
            >
              View details
            </button>
            <button
              type="button"
              onclick={() => onEnquire(course.title)}
              aria-haspopup="dialog"
              class="tap-target flex h-11 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-fluid-sm font-bold text-white transition hover:bg-indigo-700 active:scale-[0.97]"
            >
              Join now <ArrowRight class="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    {/each}
  </div>

  <p class="mt-8 text-center text-fluid-xs font-semibold text-ink-muted">Showing {visible.length} of {COURSES.length} courses</p>
</section>
