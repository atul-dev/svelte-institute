<script lang="ts">
  import { onMount } from 'svelte';
  import { COURSES, INSTITUTE, mapsOpenUrl, telHref, whatsappHref, type Course } from '$lib/data';
  import Instagram from '$lib/icons/Instagram.svelte';
  import WhatsApp from '$lib/icons/WhatsApp.svelte';
  import Logo from './Logo.svelte';

  let { onDetails }: { onDetails: (c: Course) => void } = $props();

  // Prerendered at build time, so refresh the year in the browser
  let year = $state(new Date().getFullYear());
  onMount(() => (year = new Date().getFullYear()));
</script>

<footer class="relative overflow-hidden bg-ink px-5 pb-32 pt-14 text-center text-slate-300 md:pb-10 md:pt-20 md:text-left">
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-dots-light [mask-image:linear-gradient(to_bottom,black,transparent)]"></div>
  <div class="relative mx-auto max-w-6xl md:grid md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
    <div class="flex flex-col items-center md:items-start">
      <Logo dark />
      <p class="mt-4 font-display text-fluid-base font-semibold text-white">{INSTITUTE.name}</p>
      <p class="mt-2 max-w-sm text-fluid-xs text-slate-400">
        Computer, digital marketing &amp; AI courses in {INSTITUTE.city} · Small batches, big confidence
      </p>
      <div class="mt-6 flex justify-center gap-3 md:justify-start">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          class="tap-target grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[#25D366] ring-1 ring-white/10 transition hover:bg-white/15 active:scale-95"
        >
          <WhatsApp class="h-5 w-5" />
        </a>
        <a
          href={INSTITUTE.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          class="tap-target grid h-11 w-11 place-items-center rounded-full bg-white/10 text-rose-300 ring-1 ring-white/10 transition hover:bg-white/15 active:scale-95"
        >
          <Instagram class="h-5 w-5" />
        </a>
      </div>
    </div>

    <nav aria-label="Courses" class="hidden md:block">
      <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">Courses</h2>
      <ul class="mt-4 space-y-2">
        {#each COURSES as course (course.id)}
          <li>
            <button type="button" onclick={() => onDetails(course)} class="text-left text-sm text-slate-300 transition hover:text-white">
              {course.title}
            </button>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="hidden md:block">
      <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">Visit or call</h2>
      <div class="mt-4 space-y-4 text-sm">
        <a href={mapsOpenUrl} target="_blank" rel="noreferrer" class="block transition hover:text-white">{INSTITUTE.address}</a>
        <a href={telHref} class="block font-display text-lg font-bold text-white hover:text-accent-300">{INSTITUTE.phoneDisplay}</a>
        <ul class="space-y-1">
          {#each INSTITUTE.hours as h (h.day)}
            <li>{h.day}: <strong class="text-white">{h.time}</strong></li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
  <p class="relative mx-auto mt-10 max-w-6xl text-fluid-xs text-slate-400 md:mt-14 md:border-t md:border-white/10 md:pt-6">
    © {year} {INSTITUTE.name} · All rights reserved
  </p>
</footer>
