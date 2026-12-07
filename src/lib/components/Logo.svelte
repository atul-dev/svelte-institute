<script lang="ts">
  import { INSTITUTE } from '$lib/data';
  let { class: klass = '' }: { class?: string } = $props();
</script>

<!-- The monogram letter is drawn with CSS (data-initial) so the link's visible text,
     "Digitrum.", stays inside its accessible name (axe: label-content-name-mismatch). -->
<a href="#home" aria-label={INSTITUTE.name} class="flex h-12 items-center gap-2.5 rounded-full pl-1.5 pr-5 {klass}"
  ><span
    aria-hidden="true"
    data-initial={INSTITUTE.shortName.charAt(0)}
    class="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 font-display text-lg font-bold text-white shadow-md shadow-blue-600/30 before:content-[attr(data-initial)]"
  ></span><span aria-hidden="true" class="font-display text-[1.4rem] font-bold tracking-tight text-slate-900"
    >{INSTITUTE.shortName}<span class="text-blue-600">.</span></span
  ></a
>
