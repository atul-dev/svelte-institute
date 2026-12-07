<script lang="ts">
  let { eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string } = $props();
</script>

<div class="mb-6 space-y-2">
  {#if eyebrow}
    <p class="text-fluid-xs font-bold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
  {/if}
  <h2 class="font-display text-fluid-xl font-semibold text-slate-900">{title}</h2>
  {#if subtitle}
    <p class="text-fluid-sm text-stone-500">{subtitle}</p>
  {/if}
</div>
