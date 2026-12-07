<script lang="ts">
  // The Digitrum mark: a "D" whose corner breaks into pixels.
  let { class: klass = 'h-10 w-10' }: { class?: string } = $props();
  const id = $props.id();
</script>

<svg viewBox="0 0 48 48" class={klass} aria-hidden="true">
  <defs>
    <linearGradient id="dg-{id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366F1" />
      <stop offset="1" stop-color="#3730A3" />
    </linearGradient>
  </defs>
  <rect width="48" height="48" rx="14" fill="url(#dg-{id})" />
  <path d="M20.5 13.5H15.5V34.5H23A10.5 10.5 0 0 0 30.4 16.6" fill="none" stroke="#fff" stroke-width="5.5" stroke-linejoin="round" />
  <rect x="22.25" y="10.75" width="5.5" height="5.5" rx="1.4" fill="#FBBF24" />
  <rect x="31" y="7" width="4.5" height="4.5" rx="1.2" fill="#FCD34D" />
</svg>
