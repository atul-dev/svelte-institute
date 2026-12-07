<script lang="ts">
  import { HERO, INSTITUTE } from '$lib/data';
  import { asset, assetSrcset } from '$lib/paths';
  import { DESCRIPTION, SHARE_IMG, SITE_URL, TITLE, structuredData } from '$lib/seo';

  const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c');
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <link rel="canonical" href={SITE_URL} />
  <link rel="preload" as="image" href={asset(HERO.HERO_IMG)} imagesrcset={assetSrcset(HERO.HERO_SRCSET)} imagesizes={HERO.HERO_SIZES} fetchpriority="high" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={INSTITUTE.name} />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:title" content={TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:image" content={SHARE_IMG} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
