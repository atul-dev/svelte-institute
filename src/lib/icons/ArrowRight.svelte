<script lang="ts">
  let { class: klass = 'h-6 w-6' }: { class?: string } = $props();
</script>

<svg viewBox="0 0 24 24" class={klass} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
