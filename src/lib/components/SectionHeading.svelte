<script lang="ts">
  let {
    eyebrow,
    title,
    subtitle,
    class: klass = 'mb-8',
  }: { eyebrow?: string; title: string; subtitle?: string; class?: string } = $props();
</script>

<div class="space-y-3 {klass}">
  {#if eyebrow}
    <p class="flex items-center gap-2 text-fluid-xs font-bold uppercase tracking-[0.18em] text-brand-700">
      <span class="h-2 w-2 rounded-[3px] bg-accent-400" aria-hidden="true"></span>{eyebrow}
    </p>
  {/if}
  <h2 class="font-display text-fluid-2xl font-bold tracking-tight text-ink">{title}</h2>
  {#if subtitle}
    <p class="max-w-xl text-fluid-sm text-ink-muted">{subtitle}</p>
  {/if}
</div>
