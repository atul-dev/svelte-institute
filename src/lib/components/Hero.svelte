<script lang="ts">
  import { HERO, INSTITUTE } from '$lib/data';
  import Logo from './Logo.svelte';
  import SkeletonImage from './SkeletonImage.svelte';

  let { onContact }: { onContact: () => void } = $props();
</script>

<section id="home" class="relative">
  <!-- The wrapper owns the absolute positioning: the photo must stay out of the page flow -->
  <div class="absolute inset-0">
    <SkeletonImage
      eager
      src={HERO.HERO_IMG}
      srcset={HERO.HERO_SRCSET}
      sizes={HERO.HERO_SIZES}
      alt="Students learning together at {INSTITUTE.name}"
      emoji="🎓"
      class="h-full w-full"
    />
  </div>

  <!-- Phones: fade the photo into the page -->
  <div aria-hidden="true" class="md:hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent from-15% via-white/75 via-55% to-stone-50 to-90%"></div>
    <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 to-transparent"></div>
  </div>
  <!-- Desktop: text on the left, photo on the right -->
  <div aria-hidden="true" class="hidden md:block">
    <div class="absolute inset-0 bg-gradient-to-r from-stone-50 from-25% via-white/80 via-50% to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-stone-50"></div>
  </div>

  <!-- Phone brand row: z-10 keeps it above the full-height content block -->
  <div class="absolute inset-x-0 top-0 z-10 pt-safe md:hidden">
    <div class="mx-auto flex max-w-md items-center justify-between px-5 py-4">
      <Logo class="bg-white/85 shadow-sm ring-1 ring-white/60 backdrop-blur" />
      <button
        type="button"
        onclick={onContact}
        aria-haspopup="dialog"
        class="tap-target h-11 rounded-full border border-blue-200 bg-white/80 px-4 text-fluid-xs font-bold text-blue-700 backdrop-blur transition active:scale-95"
      >
        Enquire
      </button>
    </div>
  </div>

  <div
    class="relative mx-auto flex min-h-[100svh] max-w-md flex-col justify-end px-5 pb-14 pt-safe md:min-h-[min(88vh,760px)] md:max-w-5xl md:justify-center md:pb-20 md:pt-28"
  >
    <div class="md:max-w-xl">
      <p
        class="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-fluid-xs font-bold text-slate-700 shadow-sm ring-1 ring-stone-200 backdrop-blur"
      >
        <span class="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true"></span>
        Admissions open · New batch starts Monday
      </p>
      <h1 class="mt-4 text-slate-900">
        <span class="block text-fluid-sm font-bold text-blue-700">
          Computer &amp; Digital Marketing Courses in {INSTITUTE.city}
        </span>
        <span class="mt-2 block font-display text-fluid-3xl font-semibold">Learn calmly.<br />Grow confidently.</span>
      </h1>
      <p class="mt-4 text-fluid-base text-slate-700">
        Small-batch computer, digital marketing &amp; AI courses in {INSTITUTE.city} — patient teaching, practical
        skills, and a quiet space that helps you focus.
      </p>
      <div class="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:max-w-md">
        <button
          type="button"
          onclick={onContact}
          aria-haspopup="dialog"
          class="tap-target flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-3 text-fluid-sm font-bold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700 active:scale-[0.97]"
        >
          Enquire / Join now
        </button>
        <a
          href="#courses"
          class="tap-target flex h-12 items-center justify-center rounded-2xl border border-stone-300 bg-white/90 px-3 text-fluid-sm font-bold text-slate-800 transition hover:border-blue-300 active:scale-[0.97]"
        >
          See courses →
        </a>
      </div>
    </div>
  </div>
</section>
