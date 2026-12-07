<script lang="ts">
  import { asset, assetSrcset } from '$lib/paths';
  let {
    src,
    srcset = undefined,
    sizes = undefined,
    alt = '',
    emoji = '🎓',
    class: klass = '',
    imgClass = '',
    eager = false,
  }: {
    src: string;
    srcset?: string;
    sizes?: string;
    alt?: string;
    emoji?: string;
    class?: string;
    imgClass?: string;
    eager?: boolean;
  } = $props();

  let loaded = $state(false);
  let failed = $state(false);
  let img: HTMLImageElement | undefined = $state();

  // Prerendered HTML starts loading images before JS hydrates, so the load event can
  // fire before Svelte attaches onload. Check `complete` on mount and when src changes.
  $effect(() => {
    void src;
    if (img?.complete) {
      if (img.naturalWidth > 0) loaded = true;
      else failed = true;
    }
  });
</script>

<div class="relative overflow-hidden bg-indigo-50 {klass}">
  {#if !loaded && !failed}
    <div class="absolute inset-0 overflow-hidden bg-indigo-50" aria-hidden="true">
      <div class="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent"></div>
      <span class="absolute inset-0 grid place-items-center text-fluid-lg opacity-60">{emoji}</span>
    </div>
  {/if}

  {#if failed}
    <div class="absolute inset-0 grid place-items-center bg-gradient-to-br from-indigo-50 to-amber-50 text-4xl">
      <span aria-hidden="true">{emoji}</span>
    </div>
  {:else}
    <img
      bind:this={img}
      src={asset(src)}
      srcset={srcset ? assetSrcset(srcset) : undefined}
      {sizes}
      {alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onload={() => (loaded = true)}
      onerror={() => (failed = true)}
      class="h-full w-full object-cover {eager
        ? 'opacity-100'
        : `transition-[opacity,transform] duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`} {imgClass}"
    />
  {/if}
</div>
