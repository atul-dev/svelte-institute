<script lang="ts">
  let { class: klass = 'h-6 w-6' }: { class?: string } = $props();
</script>

<svg viewBox="0 0 24 24" class={klass} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="9" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
