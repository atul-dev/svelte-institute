<script lang="ts">
  import { INSTITUTE, telHref, whatsappHref } from '$lib/data';
  import Clock from '$lib/icons/Clock.svelte';
  import Close from '$lib/icons/Close.svelte';
  import Instagram from '$lib/icons/Instagram.svelte';
  import Phone from '$lib/icons/Phone.svelte';
  import WhatsApp from '$lib/icons/WhatsApp.svelte';
  import BottomSheet from './BottomSheet.svelte';

  let { open, course = '', onClose }: { open: boolean; course?: string; onClose: () => void } = $props();

  const waHref = $derived(whatsappHref(course));
  const rowClass = 'flex min-h-[56px] items-center gap-3 rounded-2xl bg-stone-50 px-3 py-2 ring-1 ring-stone-200/70 transition hover:bg-stone-100 active:scale-[0.98]';
</script>

<BottomSheet {open} {onClose} label="Contact options">
  <div class="flex items-start justify-between gap-4">
    <div>
      <h2 class="font-display text-fluid-lg font-semibold text-slate-900">Get in touch</h2>
      <p class="mt-1 text-fluid-sm text-stone-500">
        {#if course}
          Enquiring about <strong class="text-slate-900">{course}</strong>
        {:else}
          We reply within minutes during working hours.
        {/if}
      </p>
    </div>
    <button
      type="button"
      onclick={onClose}
      aria-label="Close contact sheet"
      class="tap-target grid h-11 w-11 shrink-0 place-items-center rounded-full bg-stone-100 text-slate-700 transition hover:bg-stone-200 active:scale-95"
    >
      <Close class="h-5 w-5" />
    </button>
  </div>

  <div class="mt-5 space-y-3">
    <a href={waHref} target="_blank" rel="noreferrer" class={rowClass}>
      <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"><WhatsApp class="h-6 w-6" /></span>
      <span>
        <span class="block text-fluid-sm font-bold text-slate-900">Chat on WhatsApp</span>
        <span class="block text-fluid-xs text-stone-600">Fastest reply · usually in minutes</span>
      </span>
    </a>
    <a href={telHref} class={rowClass}>
      <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white"><Phone class="h-5 w-5" /></span>
      <span>
        <span class="block text-fluid-sm font-bold text-slate-900">Call us</span>
        <span class="block text-fluid-xs text-stone-600">{INSTITUTE.phoneDisplay}</span>
      </span>
    </a>
    <a href={INSTITUTE.instagramUrl} target="_blank" rel="noreferrer" class={rowClass}>
      <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white">
        <Instagram class="h-5 w-5" />
      </span>
      <span>
        <span class="block text-fluid-sm font-bold text-slate-900">Instagram</span>
        <span class="block text-fluid-xs text-stone-600">{INSTITUTE.instagramHandle} · student work &amp; updates</span>
      </span>
    </a>
  </div>

  <p class="mt-5 flex items-center justify-center gap-2 text-fluid-xs text-stone-500">
    <Clock class="h-4 w-4" />
    {INSTITUTE.hours[0].day} · {INSTITUTE.hours[0].time}
  </p>
</BottomSheet>
