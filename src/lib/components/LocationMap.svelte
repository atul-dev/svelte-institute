<script lang="ts">
  import { LOCATION, mapsDirectionsUrl, mapsEmbedUrl, mapsOpenUrl } from '$lib/data';
  import ArrowRight from '$lib/icons/ArrowRight.svelte';
  import MapPin from '$lib/icons/MapPin.svelte';
</script>

<div class="space-y-3">
  {#if LOCATION.showMap}
    <div class="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
      <iframe
        title="Map showing {LOCATION.address}"
        src={mapsEmbedUrl}
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
        class="block h-48 w-full border-0"
      ></iframe>
    </div>
  {/if}
  <div class="grid grid-cols-2 gap-3">
    <a
      href={mapsDirectionsUrl}
      target="_blank"
      rel="noreferrer"
      class="tap-target flex h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-3 text-fluid-sm font-bold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700 active:scale-[0.97]"
    >
      <MapPin class="h-4 w-4" /> Get directions
    </a>
    <a
      href={mapsOpenUrl}
      target="_blank"
      rel="noreferrer"
      class="tap-target flex h-12 items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-3 text-fluid-sm font-bold text-slate-800 transition hover:border-blue-300 active:scale-[0.97]"
    >
      Open in Maps <ArrowRight class="h-4 w-4" />
    </a>
  </div>
</div>
