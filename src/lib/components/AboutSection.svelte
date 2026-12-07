<script lang="ts">
  import { FEATURES, INSTITUTE, mapsOpenUrl } from '$lib/data';
  import Check from '$lib/icons/Check.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import Instagram from '$lib/icons/Instagram.svelte';
  import MapPin from '$lib/icons/MapPin.svelte';
  import LocationMap from './LocationMap.svelte';
  import SectionHeading from './SectionHeading.svelte';

  let { onContact }: { onContact: () => void } = $props();
</script>

<section id="about" class="mx-auto max-w-md px-5 py-14 md:max-w-5xl">
  <div class="grid items-start gap-8 md:grid-cols-2 md:gap-10">
    <div>
      <SectionHeading
        eyebrow="Why {INSTITUTE.shortName}"
        title="A calm place to learn"
        subtitle="We keep batches small and teaching practical — so every student gets real attention."
      />
      <ul class="space-y-3">
        {#each FEATURES as feature (feature)}
          <li class="flex items-center gap-3 text-fluid-sm text-slate-700">
            <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600">
              <Check class="h-4 w-4" />
            </span>
            {feature}
          </li>
        {/each}
      </ul>
    </div>

    <div class="space-y-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <h3 class="font-display text-fluid-base font-semibold text-slate-900">Visit us</h3>

      <div class="flex gap-3">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600"><MapPin class="h-5 w-5" /></span>
        <div class="min-w-0">
          <p class="text-fluid-xs font-bold text-slate-900">Address</p>
          <a
            href={mapsOpenUrl}
            target="_blank"
            rel="noreferrer"
            class="text-fluid-sm text-slate-700 underline decoration-stone-300 underline-offset-2 hover:text-blue-700"
            >{INSTITUTE.address}</a
          >
        </div>
      </div>

      <LocationMap />

      <div class="flex gap-3">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600"><Clock class="h-5 w-5" /></span>
        <div class="min-w-0 flex-1">
          <p class="text-fluid-xs font-bold text-slate-900">Timings</p>
          <ul class="mt-1 space-y-1">
            {#each INSTITUTE.hours as h (h.day)}
              <li class="flex justify-between gap-3 text-fluid-sm">
                <span class="text-stone-600">{h.day}</span>
                <span class="font-bold text-slate-900">{h.time}</span>
              </li>
            {/each}
          </ul>
        </div>
      </div>

      <a
        href={INSTITUTE.instagramUrl}
        target="_blank"
        rel="noreferrer"
        class="tap-target flex items-center gap-3 rounded-2xl transition hover:bg-stone-50"
      >
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white">
          <Instagram class="h-5 w-5" />
        </span>
        <span class="min-w-0">
          <span class="block text-fluid-xs font-bold text-slate-900">Instagram</span>
          <span class="block text-fluid-sm text-slate-700">{INSTITUTE.instagramHandle}</span>
        </span>
      </a>
    </div>
  </div>

  <div class="mt-10 rounded-3xl bg-gradient-to-br from-sky-50 via-blue-50 to-stone-50 p-6 text-center ring-1 ring-blue-100">
    <h3 class="font-display text-fluid-lg font-semibold text-slate-900">Not sure which course fits you?</h3>
    <p class="mt-1 text-fluid-sm text-stone-600">Take a free demo class — no pressure, just learning.</p>
    <button
      type="button"
      onclick={onContact}
      aria-haspopup="dialog"
      class="tap-target mx-auto mt-4 flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-6 text-fluid-sm font-bold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700 active:scale-[0.97]"
    >
      Book a free demo
    </button>
  </div>
</section>
