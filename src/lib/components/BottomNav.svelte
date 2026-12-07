<script lang="ts">
  import BookOpen from '$lib/icons/BookOpen.svelte';
  import Home from '$lib/icons/Home.svelte';
  import Info from '$lib/icons/Info.svelte';
  import Message from '$lib/icons/Message.svelte';

  let {
    activeId,
    onNavigate,
    onContact,
  }: { activeId: string; onNavigate: (id: string) => void; onContact: () => void } = $props();

  const items = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'courses', label: 'Courses', Icon: BookOpen },
    { id: 'about', label: 'About', Icon: Info },
    { id: 'contact', label: 'Contact', Icon: Message },
  ];
</script>

<nav
  aria-label="Primary"
  class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 pb-safe backdrop-blur-lg md:hidden"
>
  <div class="mx-auto grid max-w-md grid-cols-4">
    {#each items as { id, label, Icon } (id)}
      {@const active = id === activeId}
      {@const isContact = id === 'contact'}
      <button
        type="button"
        aria-label={label}
        aria-current={active ? 'page' : undefined}
        aria-haspopup={isContact ? 'dialog' : undefined}
        onclick={() => (isContact ? onContact() : onNavigate(id))}
        class="relative flex min-h-[56px] flex-col items-center justify-center gap-1 transition active:scale-95"
      >
        <span class="absolute top-1.5 h-1 w-8 rounded-full {active ? 'bg-indigo-600' : 'bg-transparent'}" aria-hidden="true"></span>
        <Icon class="h-6 w-6 {active ? 'text-indigo-600' : 'text-slate-400'}" />
        <span class="text-[11px] font-bold {active ? 'text-indigo-600' : 'text-ink-muted'}">{label}</span>
      </button>
    {/each}
  </div>
</nav>
