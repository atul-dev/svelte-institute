<script lang="ts">
  import { COURSES, HERO, INSTITUTE } from '$lib/data';
  import Check from '$lib/icons/Check.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import Logo from './Logo.svelte';
  import SkeletonImage from './SkeletonImage.svelte';

  let { onContact }: { onContact: () => void } = $props();
</script>

<section id="home" class="relative overflow-hidden">
  <!-- Background: dot grid + soft colour washes -->
  <div aria-hidden="true" class="pointer-events-none absolute inset-0">
    <div class="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"></div>
    <div class="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-indigo-200/50 blur-3xl"></div>
    <div class="absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl"></div>
  </div>

  <!-- Phone brand row -->
  <div class="relative z-10 pt-safe md:hidden">
    <div class="mx-auto flex max-w-md items-center justify-between px-5 py-4">
      <Logo />
      <button
        type="button"
        onclick={onContact}
        aria-haspopup="dialog"
        class="tap-target h-11 rounded-full bg-ink px-5 text-fluid-xs font-bold text-white transition active:scale-95"
      >
        Enquire
      </button>
    </div>
  </div>

  <div
    class="relative mx-auto grid max-w-md gap-10 px-5 pb-16 pt-4 md:min-h-[min(92vh,820px)] md:max-w-6xl md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:pb-20 md:pt-28"
  >
    <div>
      <p
        class="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-fluid-xs font-bold text-ink shadow-sm ring-1 ring-line"
      >
        <span class="grid h-5 w-5 place-items-center rounded-full bg-indigo-600 text-white"><Check class="h-3 w-3" /></span>
        Certified &amp; authorized training centre
      </p>

      <h1 class="mt-6">
        <span class="block text-fluid-sm font-bold text-indigo-700">
          Computer &amp; Digital Marketing Courses in {INSTITUTE.city}
        </span>
        <span class="mt-3 block font-display text-fluid-4xl font-extrabold tracking-tight text-ink">
          Learn calmly.<br />Grow
          <span class="relative whitespace-nowrap text-indigo-600"
            >confidently.<svg
              aria-hidden="true"
              viewBox="0 0 300 14"
              preserveAspectRatio="none"
              class="absolute -bottom-1.5 left-0 h-3 w-full text-amber-400"
              ><path d="M3 10C60 3 140 2 297 8" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" /></svg
            ></span
          >
        </span>
      </h1>

      <p class="mt-6 max-w-lg text-fluid-base text-ink-soft">
        Small-batch computer, digital marketing &amp; AI courses in {INSTITUTE.city} — patient teaching, practical
        skills, and a quiet space that helps you focus.
      </p>

      <div class="mt-8 grid grid-cols-2 gap-3 md:max-w-md">
        <button
          type="button"
          onclick={onContact}
          aria-haspopup="dialog"
          class="tap-target flex h-12 items-center justify-center rounded-2xl bg-indigo-600 px-3 text-fluid-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 active:scale-[0.97]"
        >
          Enquire / Join now
        </button>
        <a
          href="#courses"
          class="tap-target flex h-12 items-center justify-center rounded-2xl border border-line bg-white px-3 text-fluid-sm font-bold text-ink transition hover:border-ink/30 active:scale-[0.97]"
        >
          See courses →
        </a>
      </div>

      <dl class="mt-9 grid max-w-md grid-cols-3 divide-x divide-line rounded-2xl bg-white/70 py-3 ring-1 ring-line backdrop-blur">
        <div class="px-3 text-center">
          <dt class="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Courses</dt>
          <dd class="font-display text-fluid-lg font-bold text-ink">{COURSES.length}</dd>
        </div>
        <div class="px-3 text-center">
          <dt class="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Demo class</dt>
          <dd class="font-display text-fluid-lg font-bold text-ink">Free</dd>
        </div>
        <div class="px-3 text-center">
          <dt class="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">Batches</dt>
          <dd class="font-display text-fluid-lg font-bold text-ink">2 / day</dd>
        </div>
      </dl>
    </div>

    <figure class="relative mx-1 md:mx-0">
      <div aria-hidden="true" class="absolute -inset-3 rotate-2 rounded-[2.25rem] bg-indigo-600/10"></div>
      <SkeletonImage
        eager
        src={HERO.HERO_IMG}
        srcset={HERO.HERO_SRCSET}
        sizes={HERO.HERO_SIZES}
        alt="Students learning together at {INSTITUTE.name}"
        emoji="🎓"
        class="relative aspect-[4/3] rounded-[2rem] shadow-2xl shadow-indigo-950/15 ring-1 ring-black/5 md:aspect-[5/4]"
      />
      <div
        class="absolute -bottom-5 left-4 flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-indigo-950/10 ring-1 ring-line"
      >
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-amber-400 text-lg" aria-hidden="true">🎓</span>
        <span>
          <span class="block text-sm font-bold text-ink">Free demo class</span>
          <span class="block text-xs text-ink-muted">Try before you join</span>
        </span>
      </div>
      <div
        class="absolute -top-4 right-4 hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white shadow-lg sm:flex"
      >
        <Clock class="h-4 w-4 text-amber-300" /> Morning &amp; evening batches
      </div>
    </figure>
  </div>
</section>
