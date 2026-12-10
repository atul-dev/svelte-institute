<script lang="ts">
  import { INSTITUTE } from '$lib/data';
  import LogoMark from './LogoMark.svelte';
  import LogoWordmark from './LogoWordmark.svelte';
  let { class: klass = '', dark = false }: { class?: string; dark?: boolean } = $props();
</script>

<a href="#home" aria-label={INSTITUTE.name} class="group flex h-12 items-center gap-2.5 rounded-lg {klass}">
  <LogoMark {dark} class="h-9 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" />
  <LogoWordmark {dark} class="h-[19px] w-auto" />
</a>
