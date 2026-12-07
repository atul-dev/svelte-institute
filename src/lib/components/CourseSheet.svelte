<script lang="ts">
  import type { Course } from '$lib/data';
  import Check from '$lib/icons/Check.svelte';
  import Clock from '$lib/icons/Clock.svelte';
  import Close from '$lib/icons/Close.svelte';
  import { asset } from '$lib/paths';
  import BottomSheet from './BottomSheet.svelte';

  let {
    course,
    onClose,
    onEnquire,
  }: { course: Course | null; onClose: () => void; onEnquire: (title: string) => void } = $props();

  // Keep the last course so the content stays while the sheet slides out
  let last = $state<Course | null>(null);
  $effect(() => {
    if (course) last = course;
  });
  const c = $derived(course ?? last);
</script>

{#snippet list(title: string, items: string[], dots: boolean)}
  {#if items?.length}
    <section class="mt-6">
      <h3 class="font-display text-fluid-base font-bold text-ink">{title}</h3>
      <ul class="mt-3 space-y-2.5">
        {#each items as item (item)}
          <li class="flex gap-3 text-fluid-sm text-ink-soft">
            {#if dots}
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-[3px] bg-amber-400" aria-hidden="true"></span>
            {:else}
              <span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-50 text-indigo-600"><Check class="h-3 w-3" /></span>
            {/if}
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </section>
  {/if}
{/snippet}

{#if c}
  <BottomSheet open={course !== null} {onClose} label="{c.title} course details">
    {#snippet footer()}
      <div class="space-y-2">
        <button
          type="button"
          onclick={() => onEnquire(c.title)}
          class="tap-target flex h-12 w-full items-center justify-center rounded-2xl bg-indigo-600 text-fluid-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-[0.98]"
        >
          Enquire about this course
        </button>
        <p class="text-center text-fluid-xs text-ink-muted">Free demo class · Certificate on completion</p>
      </div>
    {/snippet}

    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-fluid-xs font-bold uppercase tracking-[0.18em] text-indigo-700">{c.category}</p>
        <h2 class="mt-1 font-display text-fluid-xl font-bold tracking-tight text-ink">{c.title}</h2>
      </div>
      <button
        type="button"
        onclick={onClose}
        aria-label="Close course details"
        class="tap-target grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink ring-1 ring-line transition hover:bg-white active:scale-95"
      >
        <Close class="h-5 w-5" />
      </button>
    </div>

    <img src={asset(c.img)} alt="{c.title} course" decoding="async" class="mt-4 aspect-[16/9] w-full rounded-2xl bg-indigo-50 object-cover" />

    <div class="mt-4 flex flex-wrap gap-2 text-fluid-xs">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 font-semibold text-ink-soft ring-1 ring-line"><Clock class="h-3.5 w-3.5 text-indigo-500" />{c.schedule}</span>
      {#if c.level}
        <span class="rounded-full bg-indigo-50 px-3 py-1.5 font-semibold text-indigo-700">{c.level}</span>
      {/if}
    </div>

    <p class="mt-4 text-fluid-sm text-ink-soft">{c.overview ?? c.desc}</p>

    {@render list("What you'll learn", c.syllabus, true)}
    {@render list("Who it's for", c.suitableFor, false)}
    {@render list('After this course', c.outcomes, false)}
  </BottomSheet>
{/if}
