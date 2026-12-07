<script lang="ts">
  import { COURSES, INSTITUTE, telHref, type Course } from '$lib/data';
  import ChevronDown from '$lib/icons/ChevronDown.svelte';
  import Phone from '$lib/icons/Phone.svelte';
  import Logo from './Logo.svelte';

  let {
    activeId,
    onContact,
    onDetails,
  }: { activeId: string; onContact: () => void; onDetails: (c: Course) => void } = $props();

  let scrollY = $state(0);
  const scrolled = $derived(scrollY > 8);

  // Blur so the focus-within menu closes behind the details window
  const blur = () => (document.activeElement as HTMLElement | null)?.blur();
  const pick = (c: Course) => {
    blur();
    onDetails(c);
  };

  const linkClass = (id: string) =>
    `flex h-10 items-center gap-1 rounded-full px-4 text-sm font-bold transition ${
      activeId === id ? 'bg-white text-ink shadow-sm ring-1 ring-line' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
    }`;
</script>

<svelte:window bind:scrollY />

<header
  class="fixed inset-x-0 top-0 z-40 hidden border-b backdrop-blur-lg transition md:block {scrolled
    ? 'border-line bg-white/90 shadow-sm'
    : 'border-transparent bg-paper/70'}"
>
  <div class="mx-auto flex h-[72px] max-w-6xl items-center gap-8 px-5">
    <Logo />

    <nav aria-label="Main" class="flex items-center gap-1">
      <a href="#home" class={linkClass('home')} aria-current={activeId === 'home' ? 'page' : undefined}>Home</a>

      <div class="group relative">
        <a href="#courses" class={linkClass('courses')} aria-current={activeId === 'courses' ? 'page' : undefined}>
          Courses <ChevronDown />
        </a>
        <div
          class="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
        >
          <div class="rounded-[1.75rem] border border-line bg-white p-3 shadow-2xl shadow-indigo-950/10">
            <ul class="grid grid-cols-2 gap-1">
              {#each COURSES as course (course.id)}
                <li>
                  <button
                    type="button"
                    onclick={() => pick(course)}
                    class="flex w-full items-start gap-3 rounded-2xl p-2.5 text-left transition hover:bg-paper"
                  >
                    <span aria-hidden="true" class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper text-lg ring-1 ring-line">{course.emoji}</span>
                    <span class="min-w-0">
                      <span class="block text-sm font-bold text-ink">{course.title}</span>
                      <span class="block text-xs text-ink-muted">{course.category}</span>
                    </span>
                  </button>
                </li>
              {/each}
            </ul>
            <a
              href="#courses"
              onclick={blur}
              class="mt-2 flex h-10 items-center justify-center rounded-2xl bg-paper text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              See all courses →
            </a>
          </div>
        </div>
      </div>

      <a href="#about" class={linkClass('about')} aria-current={activeId === 'about' ? 'page' : undefined}>About</a>
    </nav>

    <div class="ml-auto flex items-center gap-4">
      <a href={telHref} class="hidden items-center gap-2 text-sm font-bold text-ink hover:text-indigo-700 lg:flex">
        <Phone class="h-4 w-4 text-indigo-600" />{INSTITUTE.phoneDisplay}
      </a>
      <button
        type="button"
        onclick={onContact}
        aria-haspopup="dialog"
        class="tap-target h-11 rounded-full bg-ink px-5 text-sm font-bold text-white shadow-md shadow-ink/20 transition hover:bg-indigo-700 active:scale-95"
      >
        Enquire
      </button>
    </div>
  </div>
</header>
