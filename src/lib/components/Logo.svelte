<script lang="ts">
  import { INSTITUTE } from '$lib/data';
  import LogoMark from './LogoMark.svelte';
  let { class: klass = '', dark = false }: { class?: string; dark?: boolean } = $props();
</script>

<a href="#home" aria-label={INSTITUTE.name} class="group flex h-12 items-center gap-2.5 rounded-full {klass}"
  ><LogoMark class="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-rotate-6" /><span
    aria-hidden="true"
    class="font-display text-[1.5rem] font-extrabold tracking-tight {dark ? 'text-white' : 'text-ink'}"
    >{INSTITUTE.shortName}<span class="text-amber-500">.</span></span
  ></a
>
