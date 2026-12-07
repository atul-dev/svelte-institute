<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open,
    onClose,
    label,
    children,
    footer,
  }: {
    open: boolean;
    onClose: () => void;
    label: string;
    children: Snippet;
    footer?: Snippet;
  } = $props();

  // svelte-ignore state_referenced_locally
  let mounted = $state(open);
  let shown = $state(false);

  // mount → slide in (after 20ms) / slide out → unmount (after 300ms)
  $effect(() => {
    if (open) {
      mounted = true;
      const t = setTimeout(() => (shown = true), 20);
      return () => clearTimeout(t);
    }
    shown = false;
    const t = setTimeout(() => (mounted = false), 300);
    return () => clearTimeout(t);
  });

  // Escape to close + lock page scroll while open
  $effect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });
</script>

{#if mounted}
  <div class="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={label}>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
      onclick={onClose}
      class="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 {shown ? 'opacity-100' : 'opacity-0'}"
    ></div>
    <div class="pointer-events-none absolute inset-0 flex items-end justify-center md:items-center md:p-6">
      <div
        class="pointer-events-auto flex max-h-[90svh] w-full max-w-md flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] md:max-h-[85vh] md:max-w-xl md:rounded-3xl md:border {shown
          ? 'translate-y-0 md:opacity-100'
          : 'translate-y-full md:translate-y-6 md:opacity-0'}"
      >
        <div class="overflow-y-auto overscroll-contain p-5 md:p-7 {footer ? '' : 'pb-safe'}">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300 md:hidden" aria-hidden="true"></div>
          {@render children()}
        </div>
        {#if footer}
          <div class="border-t border-stone-200 bg-white px-5 pt-3 pb-safe md:rounded-b-3xl md:px-7 md:pb-5">
            {@render footer()}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
