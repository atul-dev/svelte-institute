<script lang="ts">
  import { FEATURES, INSTITUTE, mapsOpenUrl } from '$lib/data';
  import ArrowRight from '$lib/icons/ArrowRight.svelte';
  import Check from '$lib/icons/Check.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import Instagram from '$lib/icons/Instagram.svelte';
  import MapPin from '$lib/icons/MapPin.svelte';
  import LocationMap from './LocationMap.svelte';
  import SectionHeading from './SectionHeading.svelte';

  let { onContact }: { onContact: () => void } = $props();
</script>

<section id="about" class="mx-auto max-w-md px-5 py-16 md:max-w-6xl md:py-24">
  <div class="grid items-start gap-10 md:grid-cols-2 md:gap-14">
    <div>
      <SectionHeading
        eyebrow="Why {INSTITUTE.shortName}"
        title="A calm place to learn"
        subtitle="We keep batches small and teaching practical — so every student gets real attention."
      />
      <ul class="grid gap-3 sm:grid-cols-2">
        {#each FEATURES as feature, i (feature)}
          <li
            class="flex items-center gap-3 rounded-2xl bg-white p-4 text-fluid-sm font-semibold text-ink ring-1 ring-line {i === FEATURES.length - 1 ? 'sm:col-span-2' : ''}"
          >
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
              <Check class="h-4 w-4" />
            </span>
            {feature}
          </li>
        {/each}
      </ul>
    </div>

    <div class="space-y-6 rounded-[1.75rem] border border-line bg-white p-6 shadow-sm md:p-7">
      <h3 class="font-display text-fluid-lg font-bold tracking-tight text-ink">Visit us</h3>

      <div class="flex gap-3">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><MapPin class="h-5 w-5" /></span>
        <div class="min-w-0">
          <p class="text-fluid-xs font-bold uppercase tracking-wider text-ink-muted">Address</p>
          <a
            href={mapsOpenUrl}
            target="_blank"
            rel="noreferrer"
            class="text-fluid-sm font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-indigo-400"
            >{INSTITUTE.address}</a
          >
        </div>
      </div>

      <LocationMap />

      <div class="flex gap-3">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Clock class="h-5 w-5" /></span>
        <div class="min-w-0 flex-1">
          <p class="text-fluid-xs font-bold uppercase tracking-wider text-ink-muted">Timings</p>
          <ul class="mt-1 space-y-1">
            {#each INSTITUTE.hours as h (h.day)}
              <li class="flex justify-between gap-3 text-fluid-sm">
                <span class="text-ink-soft">{h.day}</span>
                <span class="font-bold text-ink">{h.time}</span>
              </li>
            {/each}
          </ul>
        </div>
      </div>

      <a
        href={INSTITUTE.instagramUrl}
        target="_blank"
        rel="noreferrer"
        class="tap-target -mx-2 flex items-center gap-3 rounded-2xl p-2 transition hover:bg-paper"
      >
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white">
          <Instagram class="h-5 w-5" />
        </span>
        <span class="min-w-0 flex-1">
          <span class="block text-fluid-xs font-bold uppercase tracking-wider text-ink-muted">Instagram</span>
          <span class="block text-fluid-sm font-semibold text-ink">{INSTITUTE.instagramHandle}</span>
        </span>
        <ArrowRight class="h-4 w-4 text-ink-muted" />
      </a>
    </div>
  </div>

  <div class="relative mt-16 overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-center md:px-12 md:py-16">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0">
      <div class="absolute inset-0 bg-dots-light"></div>
      <div class="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-500/40 blur-3xl"></div>
      <div class="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl"></div>
    </div>
    <div class="relative">
      <h3 class="font-display text-fluid-xl font-bold tracking-tight text-white">Not sure which course fits you?</h3>
      <p class="mx-auto mt-3 max-w-md text-fluid-sm text-slate-300">Take a free demo class — no pressure, just learning.</p>
      <button
        type="button"
        onclick={onContact}
        aria-haspopup="dialog"
        class="tap-target mx-auto mt-7 flex h-12 items-center justify-center gap-2 rounded-2xl bg-amber-400 px-7 text-fluid-sm font-bold text-ink shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 active:scale-[0.97]"
      >
        Book a free demo <ArrowRight class="h-4 w-4" />
      </button>
    </div>
  </div>
</section>
