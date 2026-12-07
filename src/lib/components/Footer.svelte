<script lang="ts">
  import { onMount } from 'svelte';
  import { COURSES, INSTITUTE, mapsOpenUrl, telHref, whatsappHref, type Course } from '$lib/data';
  import Instagram from '$lib/icons/Instagram.svelte';
  import WhatsApp from '$lib/icons/WhatsApp.svelte';

  let { onDetails }: { onDetails: (c: Course) => void } = $props();

  // Prerendered at build time, so refresh the year in the browser
  let year = $state(new Date().getFullYear());
  onMount(() => (year = new Date().getFullYear()));
</script>

<footer class="border-t border-stone-200 bg-white px-5 pb-32 pt-10 text-center md:pb-10 md:pt-14 md:text-left">
  <div class="mx-auto max-w-5xl md:grid md:grid-cols-[1.3fr_1fr_1fr] md:gap-10">
    <div>
      <p class="font-display text-fluid-lg font-semibold text-slate-900">{INSTITUTE.name}</p>
      <p class="mt-2 text-fluid-xs text-stone-500">
        Computer, digital marketing &amp; AI courses in {INSTITUTE.city} · Small batches, big confidence
      </p>
      <div class="mt-4 flex justify-center gap-3 md:justify-start">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          class="tap-target grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/10 text-[#1faa53] transition active:scale-95"
        >
          <WhatsApp class="h-5 w-5" />
        </a>
        <a
          href={INSTITUTE.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          class="tap-target grid h-11 w-11 place-items-center rounded-full bg-rose-50 text-rose-500 transition active:scale-95"
        >
          <Instagram class="h-5 w-5" />
        </a>
      </div>
    </div>

    <nav aria-label="Courses" class="hidden md:block">
      <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Courses</h2>
      <ul class="mt-3 space-y-1.5">
        {#each COURSES as course (course.id)}
          <li>
            <button type="button" onclick={() => onDetails(course)} class="text-left text-sm text-slate-600 hover:text-blue-700">
              {course.title}
            </button>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="hidden md:block">
      <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Visit or call</h2>
      <div class="mt-3 space-y-3 text-sm text-slate-600">
        <a href={mapsOpenUrl} target="_blank" rel="noreferrer" class="block hover:text-blue-700">{INSTITUTE.address}</a>
        <a href={telHref} class="block font-bold text-slate-900 hover:text-blue-700">{INSTITUTE.phoneDisplay}</a>
        <ul class="space-y-1">
          {#each INSTITUTE.hours as h (h.day)}
            <li>{h.day}: <strong class="text-slate-900">{h.time}</strong></li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
  <p class="mx-auto mt-8 max-w-5xl text-fluid-xs text-stone-500 md:mt-10 md:border-t md:border-stone-200 md:pt-6">
    © {year} {INSTITUTE.name} · All rights reserved
  </p>
</footer>
