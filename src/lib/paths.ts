import { base } from '$app/paths';

// Prefix site-relative paths with the deploy base path (e.g. /svelte-institute on GitHub Pages).
export const asset = (path: string) => (path.startsWith('/') ? base + path : path);
export const assetSrcset = (srcset: string) => srcset.replace(/(^|,\s*)\//g, `$1${base}/`);
