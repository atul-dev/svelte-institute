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
      activeId === id ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'
    }`;
</script>

<svelte:window bind:scrollY />

<header
  class="fixed inset-x-0 top-0 z-40 hidden border-b backdrop-blur-lg transition md:block {scrolled
    ? 'border-stone-200 bg-white/90 shadow-sm'
    : 'border-transparent bg-white/70'}"
>
  <div class="mx-auto flex h-[72px] max-w-5xl items-center gap-6 px-5">
    <Logo class="-ml-1.5" />

    <nav aria-label="Main" class="flex items-center gap-1">
      <a href="#home" class={linkClass('home')} aria-current={activeId === 'home' ? 'page' : undefined}>Home</a>

      <div class="group relative">
        <a href="#courses" class={linkClass('courses')} aria-current={activeId === 'courses' ? 'page' : undefined}>
          Courses <ChevronDown />
        </a>
        <div
          class="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
        >
          <div class="rounded-3xl border border-stone-200 bg-white p-3 shadow-xl">
            <ul class="grid grid-cols-2 gap-1">
              {#each COURSES as course (course.id)}
                <li>
                  <button
                    type="button"
                    onclick={() => pick(course)}
                    class="flex w-full items-start gap-3 rounded-2xl p-2.5 text-left transition hover:bg-stone-50"
                  >
                    <span aria-hidden="true" class="text-xl leading-none">{course.emoji}</span>
                    <span class="min-w-0">
                      <span class="block text-sm font-bold text-slate-900">{course.title}</span>
                      <span class="block text-xs text-stone-500">{course.category} · {course.duration}</span>
                    </span>
                  </button>
                </li>
              {/each}
            </ul>
            <a
              href="#courses"
              onclick={blur}
              class="mt-2 flex h-10 items-center justify-center rounded-2xl bg-stone-50 text-sm font-bold text-blue-700 hover:bg-blue-50"
            >
              See all courses →
            </a>
          </div>
        </div>
      </div>

      <a href="#about" class={linkClass('about')} aria-current={activeId === 'about' ? 'page' : undefined}>About</a>
    </nav>

    <div class="ml-auto flex items-center gap-4">
      <a href={telHref} class="hidden items-center gap-2 text-sm font-bold text-slate-700 hover:text-blue-700 lg:flex">
        <Phone class="h-4 w-4 text-blue-600" />{INSTITUTE.phoneDisplay}
      </a>
      <button
        type="button"
        onclick={onContact}
        aria-haspopup="dialog"
        class="tap-target h-11 rounded-full bg-blue-600 px-5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-95"
      >
        Enquire
      </button>
    </div>
  </div>
</header>
