import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    // Set BASE_PATH=/repo-name when hosting under a sub-path (GitHub Pages project sites)
    paths: { base: process.env.BASE_PATH ?? '' },
  },
};
